import type { SuggestedQuestion } from "@/lib/types";

/**
 * Verified local answers used for suggestion chips and keyless fallback mode.
 * Free-form questions use the protected Phase 4 route.
 */

/** Shown before anyone asks anything. */
export const openingAnswer = {
  text: "Ask about my experience, technical decisions, projects, or the kind of frontend problems I enjoy solving.",
  source: "Sources appear with every verified answer.",
} as const;

export const suggestedQuestions: SuggestedQuestion[] = [
  {
    id: "why-hire",
    label: "Why hire Manvendra?",
    question: "Why hire Manvendra?",
    answer:
      "Manvendra brings 3 years of frontend experience across Vue, Nuxt, React, and TypeScript. His resume shows measurable work in platform migration, conversion-focused product features, web performance, accessible subscription flows, and an AI developer assistant.",
    source: "Sources: verified profile · experience · selected work",
    sourceHref: "/#experience",
  },
  {
    id: "react-experience",
    label: "React experience",
    question: "Tell me about his React experience.",
    answer:
      "Manvendra used React for enterprise dashboards and server-driven data tables at Advanced Structures India, and for a responsive CRM built with Redux and Material UI at BeanByte Softwares. His personal AI Developer Assistant also uses React and TypeScript.",
    source: "Sources: verified experience · AI Developer Assistant",
    sourceHref: "/#experience",
  },
  {
    id: "built-with-ai",
    label: "What did he build with AI?",
    question: "What did he build with AI?",
    answer:
      "He is building DevPilot, an in-progress AI Developer Assistant exploring file-aware code workflows, streaming responses, and a three-pane developer workspace. At Rentomojo, he also shipped an AI-powered furnishing package builder that increased completed-order conversion by 5%.",
    source: "Source: AI Developer Assistant case study",
    sourceHref: "https://my-dev-pilot-7vy3.vercel.app/",
  },
];

/** Copy for unavailable and provider-error states. */
export const fallbackCopy = {
  unavailable:
    "I don’t have verified information about that yet. Ask about React, TypeScript, UI architecture, or the AI Developer Assistant instead.",
  unavailableSource: "No matching source in verified portfolio data",
  error: "Something went wrong reaching the assistant. Please try again.",
  errorSource: "Request failed",
} as const;
