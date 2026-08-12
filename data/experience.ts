import type { ExperienceEntry } from "@/lib/types";

/**
 * Verified against Manvendra's supplied resume on 2026-08-12. Wording stays
 * close to the resume so future portfolio copy cannot overstate ownership.
 */
export const experience: ExperienceEntry[] = [
  {
    company: "Rentomojo",
    title: "Software Developer (Frontend)",
    start: "2024-04",
    end: null,
    summary:
      "Builds and improves customer-facing product experiences across Rentomojo's Vue and subscription platforms.",
    highlights: [
      "Migrated a legacy desktop platform from Vue 2 to Vue 3, creating reusable UI components and scalable design patterns.",
      "Built an AI-powered furnishing package builder with partial-success handling for batch add-to-cart operations.",
      "Led an end-to-end contextual upsell experience for a soft-furnishings expansion.",
      "Owned the Product Detail Page and Cart Page for the Limitless subscription platform with a focus on cross-browser compatibility and WCAG accessibility.",
      "Engineered a review module with CRUD operations and virtualized rendering for more than 13,000 product and service reviews.",
      "Fixed a Google Maps pin-anchoring bug that caused selected locations to drift during zoom interactions.",
      "Improved Core Web Vitals through code splitting, lazy loading, SSR optimizations, and rendering improvements.",
    ],
    impact:
      "Resume-reported outcomes include Lighthouse improvement from 45 to 85+, 5% package-conversion lift, 6-8% attach rate, and 5-10 PageSpeed points gained.",
    verified: true,
  },
  {
    company: "Advanced Structures India",
    title: "Software Developer",
    start: "2023-10",
    end: "2024-04",
    summary:
      "Worked on React-based enterprise dashboards and data-intensive interfaces.",
    highlights: [
      "Refactored data tables to use server-side pagination, filtering, and sorting with asynchronous requests.",
      "Delivered dashboard features, production fixes, and workflow improvements in collaboration with backend developers.",
    ],
    impact:
      "Resume-reported outcomes include 2-3 seconds faster loading, 80% smaller API payloads, and more than 100 production issues resolved.",
    verified: true,
  },
  {
    company: "BeanByte Softwares",
    title: "Software Developer Intern",
    start: "2023-05",
    end: "2023-08",
    summary: "Built a responsive CRM platform using React, Redux, and Material UI.",
    highlights: [
      "Used reusable component architecture, lazy loading, and code splitting to improve maintainability and performance.",
    ],
    impact: "Qualitative maintainability and performance improvements; no metric supplied.",
    verified: true,
  },
];

export const verifiedExperience = experience.filter((entry) => entry.verified);
