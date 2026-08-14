import { suggestedQuestions } from "@/data/assistant-responses";
import {
  formatPortfolioContext,
  selectPortfolioSources,
  sourceHeader,
} from "@/lib/portfolio-context";
import { isPortfolioQuestion } from "@/lib/portfolio-assistant-guard";
import {
  applyQuotaHeaders,
  DAILY_AI_LIMIT,
  reserveAIQuota,
} from "@/lib/portfolio-assistant-quota";
import {
  localGroundedAnswer,
  portfolioInstructions,
} from "@/lib/portfolio-assistant-server";
import type { NextRequest } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const WINDOW_MS = 60_000;
const MAX_REQUESTS = 10;
const buckets = new Map<string, { count: number; resetAt: number }>();

function clientId(request: Request) {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "local"
  );
}

function isRateLimited(request: Request) {
  const id = clientId(request);
  const now = Date.now();
  const current = buckets.get(id);

  if (!current || current.resetAt <= now) {
    buckets.set(id, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }

  current.count += 1;
  return current.count > MAX_REQUESTS;
}

function streamText(text: string) {
  const encoder = new TextEncoder();
  const pieces = text.match(/\S+\s*/g) ?? [text];

  return new ReadableStream<Uint8Array>({
    start(controller) {
      for (const piece of pieces) controller.enqueue(encoder.encode(piece));
      controller.close();
    },
  });
}

function answerResponse(
  answer: string,
  source: string,
  sourceHref: string,
  kind: "answered" | "unavailable" | "limited",
  mode: "local" | "openai" | "fallback",
) {
  return new Response(streamText(answer), {
    headers: {
      "Cache-Control": "no-store",
      "Content-Type": "text/plain; charset=utf-8",
      "X-Assistant-Mode": mode,
      "X-Answer-Kind": kind,
      "X-Portfolio-Source": source,
      "X-Portfolio-Source-Href": sourceHref,
    },
  });
}

function openAITextStream(upstream: ReadableStream<Uint8Array>) {
  const reader = upstream.getReader();
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();

  return new ReadableStream<Uint8Array>({
    async start(controller) {
      let buffer = "";

      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true }).replaceAll("\r\n", "\n");

          let boundary = buffer.indexOf("\n\n");
          while (boundary >= 0) {
            const block = buffer.slice(0, boundary);
            buffer = buffer.slice(boundary + 2);

            const eventName =
              block
                .split("\n")
                .find((line) => line.startsWith("event:"))
                ?.slice(6)
                .trim() ?? "";
            const data = block
              .split("\n")
              .filter((line) => line.startsWith("data:"))
              .map((line) => line.slice(5).trim())
              .join("\n");

            if (data && data !== "[DONE]") {
              const parsed = JSON.parse(data) as {
                type?: string;
                delta?: string;
              };
              if (
                (eventName === "response.output_text.delta" ||
                  parsed.type === "response.output_text.delta") &&
                parsed.delta
              ) {
                controller.enqueue(encoder.encode(parsed.delta));
              }
            }

            boundary = buffer.indexOf("\n\n");
          }
        }
        controller.close();
      } catch (error) {
        controller.error(error);
      } finally {
        reader.releaseLock();
      }
    },
    cancel() {
      return reader.cancel();
    },
  });
}

export async function POST(request: NextRequest) {
  if (isRateLimited(request)) {
    return Response.json(
      { error: "Too many questions. Please try again in a minute." },
      { status: 429, headers: { "Cache-Control": "no-store" } },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const question =
    typeof body === "object" && body !== null && "question" in body
      ? String(body.question).trim()
      : "";

  if (!question || question.length > 500) {
    return Response.json(
      { error: "Question must contain between 1 and 500 characters." },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  if (!isPortfolioQuestion(question)) {
    return answerResponse(
      "I can only answer questions about Manvendra’s experience, projects, skills, and engineering work.",
      "No AI call was made",
      "/#work",
      "unavailable",
      "local",
    );
  }

  const sources = selectPortfolioSources(question);
  const primarySourceHref =
    sources.find((source) => source.id !== "profile" && source.href)?.href ||
    sources.find((source) => source.href)?.href ||
    "/#about";
  const localAnswer = localGroundedAnswer(question, sources);
  const apiKey = process.env.OPENAI_API_KEY;

  const exactSuggestion = suggestedQuestions.some(
    (item) => item.question.toLowerCase() === question.toLowerCase(),
  );

  if (!apiKey || exactSuggestion) {
    return answerResponse(
      localAnswer.answer,
      localAnswer.source,
      primarySourceHref,
      localAnswer.kind,
      "local",
    );
  }

  const quota = await reserveAIQuota(request);

  if (!quota.allowed) {
    return applyQuotaHeaders(
      answerResponse(
        `You’ve reached today’s limit of ${DAILY_AI_LIMIT} AI questions. You can still use the suggested questions or explore the case studies, and the AI allowance resets daily.`,
        "Daily AI question limit reached",
        "/#work",
        "limited",
        "local",
      ),
      request,
      quota,
      false,
    );
  }

  try {
    const upstream = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-5.6-terra",
        instructions: portfolioInstructions(formatPortfolioContext(sources)),
        input: question,
        max_output_tokens: 450,
        store: false,
        stream: true,
      }),
      cache: "no-store",
    });

    if (!upstream.ok || !upstream.body) {
      await quota.rollback();
      return applyQuotaHeaders(
        answerResponse(
          localAnswer.answer,
          `${localAnswer.source} (local fallback)`,
          primarySourceHref,
          localAnswer.kind,
          "fallback",
        ),
        request,
        quota,
        false,
      );
    }

    return applyQuotaHeaders(
      new Response(openAITextStream(upstream.body), {
        headers: {
          "Cache-Control": "no-store",
          "Content-Type": "text/plain; charset=utf-8",
          "X-Assistant-Mode": "openai",
          "X-Answer-Kind": "answered",
          "X-Portfolio-Source": sourceHeader(sources),
          "X-Portfolio-Source-Href": primarySourceHref,
        },
      }),
      request,
      quota,
      true,
    );
  } catch {
    await quota.rollback();
    return applyQuotaHeaders(
      answerResponse(
        localAnswer.answer,
        `${localAnswer.source} (local fallback)`,
        primarySourceHref,
        localAnswer.kind,
        "fallback",
      ),
      request,
      quota,
      false,
    );
  }
}
