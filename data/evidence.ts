import type { EvidenceArea } from "@/lib/types";

/**
 * The four categories that stand in for skill bars. `href` stays null until
 * Phase 2 supplies real examples and diagrams to link to.
 */
export const evidenceAreas: EvidenceArea[] = [
  {
    id: "component-architecture",
    title: "Component architecture",
    description: "How complex features become maintainable UI boundaries.",
    href: "/work/vue-platform-migration",
  },
  {
    id: "state-and-data-flow",
    title: "State and data flow",
    description: "Choosing the simplest state model that fits the product.",
    href: "/work/ai-package-builder",
  },
  {
    id: "performance-and-resilience",
    title: "Performance and resilience",
    description:
      "Loading, error, retry, responsiveness, and measurable improvements.",
    href: "/work/vue-platform-migration",
  },
  {
    id: "ai-interaction-design",
    title: "AI interaction design",
    description: "Streaming answers, context, citations, and honest fallback states.",
    href: "/work/ai-package-builder",
  },
];
