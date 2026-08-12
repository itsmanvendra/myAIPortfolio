"use client";

import { useRef, useState, type FormEvent } from "react";

import { AnswerPanel } from "@/components/portfolio-assistant/answer-panel";
import { PromptChip } from "@/components/portfolio-assistant/prompt-chip";
import { fallbackCopy, suggestedQuestions } from "@/data/assistant-responses";
import {
  ASSISTANT_INPUT_ID,
  answerForSuggestion,
  streamQuestion,
} from "@/lib/assistant";
import type { AssistantState } from "@/lib/types";

/**
 * Suggested questions resolve locally. Free-form questions stream through the
 * protected server route, which supports both OpenAI and keyless grounded mode.
 */
export function PortfolioAssistant() {
  const [state, setState] = useState<AssistantState>({ kind: "idle" });
  const [activeSuggestion, setActiveSuggestion] = useState<string | null>(null);
  const [question, setQuestion] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  /** Guards against a slow answer overwriting a newer one. */
  const requestRef = useRef(0);
  const abortRef = useRef<AbortController | null>(null);

  function handleSuggestion(suggestionId: string) {
    abortRef.current?.abort();
    requestRef.current += 1;
    setActiveSuggestion(suggestionId);
    setState(answerForSuggestion(suggestionId));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const asked = question.trim();
    if (!asked) {
      inputRef.current?.focus();
      return;
    }

    const requestId = (requestRef.current += 1);
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setActiveSuggestion(null);
    setState({ kind: "loading", question: asked });
    setQuestion("");

    try {
      const next = await streamQuestion(
        asked,
        (partial) => {
          if (requestRef.current === requestId) setState(partial);
        },
        controller.signal,
      );
      if (requestRef.current === requestId) setState(next);
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      if (requestRef.current === requestId) {
        setState({ kind: "error", message: fallbackCopy.error });
      }
    }
  }

  return (
    <section
      aria-label="Portfolio assistant"
      className="relative overflow-hidden rounded-feature border border-line-strong bg-[linear-gradient(145deg,rgba(23,29,24,0.98),rgba(12,16,13,0.98))] shadow-panel"
    >
      {/* Soft sheen across the top-left corner. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.04),transparent_34%)]"
      />

      <header className="relative z-1 flex items-center justify-between gap-4 border-b border-line py-[19px] px-4 tablet:px-[21px]">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="grid size-[38px] shrink-0 place-items-center rounded-control border border-signal-edge bg-signal-soft text-[17px] text-signal"
          >
            ✦
          </span>
          <div>
            <p className="text-sm font-bold">Ask Manvendra’s portfolio</p>
            <p className="mt-0.5 text-meta-lg tracking-normal text-faint">
              Grounded in verified experience
            </p>
          </div>
        </div>
        {/* Hidden on mobile for space; the answer panel names the state too. */}
        <p className="hidden shrink-0 items-center gap-[7px] text-meta-lg tracking-normal text-muted tablet:flex">
          <span
            aria-hidden="true"
            className={`size-[7px] rounded-full ${
              state.kind === "error" ? "bg-danger" : "bg-signal"
            }`}
          />
          {state.kind === "loading" || state.kind === "streaming"
            ? "Answering…"
            : "Ready"}
        </p>
      </header>

      <div className="relative z-1 py-[22px] px-4 tablet:px-[22px]">
        <AnswerPanel state={state} />

        <div
          role="group"
          aria-label="Suggested questions"
          className="no-scrollbar mb-3.5 flex gap-2 overflow-x-auto py-1 tablet:flex-wrap tablet:overflow-x-visible"
        >
          {suggestedQuestions.map((item) => (
            <PromptChip
              key={item.id}
              label={item.label}
              question={item.question}
              pressed={activeSuggestion === item.id}
              onSelect={() => handleSuggestion(item.id)}
            />
          ))}
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-[1fr_auto] gap-[9px]"
        >
          <label htmlFor={ASSISTANT_INPUT_ID} className="sr-only">
            Ask about Manvendra’s experience or projects
          </label>
          <input
            ref={inputRef}
            id={ASSISTANT_INPUT_ID}
            name="question"
            type="text"
            autoComplete="off"
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder="Ask about experience or projects…"
            className="h-[50px] min-w-0 rounded-field border border-line-strong bg-ink-soft px-[15px] text-text outline-none placeholder:text-faint focus:border-signal/65 focus:ring-3 focus:ring-signal-soft"
          />
          <button
            type="submit"
            aria-label="Send question"
            className="size-[50px] cursor-pointer rounded-field bg-signal text-[18px] font-black text-ink transition-colors duration-150 hover:bg-signal-bright"
          >
            <span aria-hidden="true">↑</span>
          </button>
        </form>
      </div>
    </section>
  );
}
