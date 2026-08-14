import { fallbackCopy, openingAnswer } from "@/data/assistant-responses";
import type { AssistantState } from "@/lib/types";

/**
 * Renders every assistant state. State is always named in text — the label
 * below reads "Thinking…", "No verified answer" or "Error" rather than relying
 * on color to carry the meaning.
 */
function present(state: AssistantState) {
  switch (state.kind) {
    case "idle":
      return {
        label: "Portfolio AI",
        body: openingAnswer.text,
        source: openingAnswer.source,
        sourceHref: undefined,
        tone: "neutral" as const,
      };
    case "loading":
      return {
        label: "Portfolio AI · Thinking…",
        body: "Checking verified portfolio data…",
        source: "Looking for a matching source",
        sourceHref: undefined,
        tone: "neutral" as const,
      };
    case "streaming":
      return {
        label: "Portfolio AI · Answering…",
        body: state.answer || "Reading verified portfolio data…",
        source: state.source,
        sourceHref: state.sourceHref,
        tone: "neutral" as const,
      };
    case "answered":
      return {
        label: "Portfolio AI",
        body: state.answer,
        source: state.source,
        sourceHref: state.sourceHref,
        tone: "neutral" as const,
      };
    case "unavailable":
      return {
        label: "Portfolio AI · Portfolio questions only",
        body: fallbackCopy.unavailable,
        source: fallbackCopy.unavailableSource,
        sourceHref: undefined,
        tone: "neutral" as const,
      };
    case "limited":
      return {
        label: "Portfolio AI · Daily limit reached",
        body: state.message,
        source: "Suggested questions remain available",
        sourceHref: undefined,
        tone: "neutral" as const,
      };
    case "error":
      return {
        label: "Portfolio AI · Error",
        body: state.message,
        source: fallbackCopy.errorSource,
        sourceHref: undefined,
        tone: "danger" as const,
      };
  }
}

export function AnswerPanel({ state }: { state: AssistantState }) {
  const { label, body, source, sourceHref, tone } = present(state);

  return (
    <div
      aria-live="polite"
      aria-busy={state.kind === "loading" || state.kind === "streaming"}
      className="mb-5 min-h-[180px] rounded-panel border border-line bg-white/[0.025] p-[18px] leading-[1.65] text-[#d6dfd8] tablet:min-h-[154px]"
    >
      <p
        className={`mb-2.5 font-mono text-meta uppercase ${
          tone === "danger" ? "text-danger" : "text-signal"
        }`}
      >
        {label}
      </p>
      <p
        className={
          state.kind === "loading" || state.kind === "streaming"
            ? "text-muted"
            : undefined
        }
      >
        {body}
      </p>
      {sourceHref ? (
        <a
          className="mt-3.5 inline-block text-meta-lg tracking-normal text-faint underline decoration-line underline-offset-4 transition hover:text-signal"
          href={sourceHref}
          {...(sourceHref.startsWith("http")
            ? { target: "_blank", rel: "noreferrer" }
            : {})}
        >
          {source}
        </a>
      ) : (
        <p className="mt-3.5 text-meta-lg tracking-normal text-faint">{source}</p>
      )}
    </div>
  );
}
