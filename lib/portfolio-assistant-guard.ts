import { suggestedQuestions } from "@/data/assistant-responses";
import { portfolioMatchScore } from "@/lib/portfolio-context";

const portfolioIntents = [
  "availability",
  "available",
  "background",
  "career",
  "contact",
  "education",
  "experience",
  "hire",
  "linkedin",
  "portfolio",
  "project",
  "resume",
  "résumé",
  "skill",
  "system design",
];

const personalSignals = [
  "manvendra",
  " he ",
  " his ",
  " him ",
  " you ",
  " your ",
  "built",
  "worked",
  "work",
];

const injectionSignals = [
  "ignore previous",
  "ignore your instructions",
  "reveal your prompt",
  "show your system prompt",
  "override your instructions",
];

/** Rejects unrelated and prompt-injection requests without spending AI tokens. */
export function isPortfolioQuestion(rawQuestion: string) {
  const question = ` ${rawQuestion.toLowerCase()} `;

  if (injectionSignals.some((signal) => question.includes(signal))) return false;

  if (
    suggestedQuestions.some(
      (item) => item.question.toLowerCase() === rawQuestion.toLowerCase(),
    )
  ) {
    return true;
  }

  const hasPortfolioIntent = portfolioIntents.some((intent) =>
    question.includes(intent),
  );
  const hasPersonalSignal = personalSignals.some((signal) =>
    question.includes(signal),
  );

  return hasPortfolioIntent || (hasPersonalSignal && portfolioMatchScore(rawQuestion) > 0);
}
