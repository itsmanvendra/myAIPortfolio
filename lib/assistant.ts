import { suggestedQuestions } from "@/data/assistant-responses";
import type { AssistantState } from "@/lib/types";

/**
 * The single seam between the assistant UI and its answers.
 *
 * Typed questions go through the protected Phase 4 route. The route streams
 * either an OpenAI answer or a keyless grounded fallback using the same public
 * portfolio sources.
 */
/** Shared so the hero's "Ask my portfolio" action can target the input. */
export const ASSISTANT_INPUT_ID = "assistant-question";

/** Suggested prompts stay local to reduce latency and API usage. */
export function answerForSuggestion(id: string): AssistantState {
  const match = suggestedQuestions.find((item) => item.id === id);

  if (!match) {
    return {
      kind: "error",
      message: "That suggestion is no longer available.",
    };
  }

  return {
    kind: "answered",
    question: match.question,
    answer: match.answer,
    source: match.source,
    sourceHref: match.sourceHref,
  };
}

export async function streamQuestion(
  question: string,
  onUpdate: (state: AssistantState) => void,
  signal?: AbortSignal,
): Promise<AssistantState> {
  const response = await fetch("/api/portfolio-assistant", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question }),
    cache: "no-store",
    signal,
  });

  if (!response.ok) {
    const payload = (await response.json().catch(() => null)) as {
      error?: string;
    } | null;
    throw new Error(payload?.error || "Assistant request failed.");
  }

  if (!response.body) throw new Error("Assistant returned an empty response.");

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  const source =
    response.headers.get("X-Portfolio-Source") || "Verified portfolio data";
  const sourceHref =
    response.headers.get("X-Portfolio-Source-Href") || undefined;
  const answerKind = response.headers.get("X-Answer-Kind");
  let answer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    answer += decoder.decode(value, { stream: true });
    onUpdate({ kind: "streaming", question, answer, source, sourceHref });
  }

  answer += decoder.decode();

  if (answerKind === "unavailable") {
    return { kind: "unavailable", question };
  }

  if (answerKind === "limited") {
    return { kind: "limited", question, message: answer };
  }

  return { kind: "answered", question, answer, source, sourceHref };
}
