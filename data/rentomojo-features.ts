import type { FeatureCandidate } from "@/lib/types";

/**
 * Case-study candidates extracted from Manvendra's supplied resume. They are
 * verified as resume claims. The two selected candidates were confirmed by
 * Manvendra on 2026-08-12.
 */
export const rentomojoFeatureCandidates: FeatureCandidate[] = [
  {
    id: "vue-platform-migration",
    company: "Rentomojo",
    safePublicName: "Vue 2 to Vue 3 platform migration",
    summary:
      "Sole frontend ownership of a complete ecommerce migration from a Vue 2 codebase dating from 2016 to Vue 3 and Nuxt 4.",
    ownership: [
      "End-to-end frontend migration",
      "Homepage, PLP, PDP, cart, address, and payment journeys",
      "Reusable UI components and scalable design patterns",
      "Core Web Vitals optimization",
      "Business-critical cart and payment edge cases",
    ],
    technicalEvidence: [
      "Vue 2 to Vue 3",
      "Nuxt 4",
      "SSR and CSR",
      "Bundle splitting and lazy loading",
      "Resource preloading and prefetching",
      "Image optimization and stable skeletons",
      "Virtualized rendering for 13,000+ reviews",
      "Custom Google Maps gesture handling",
    ],
    verifiedOutcomes: [
      "Lighthouse score improved from 45 to 85+",
      "Reduced CLS, LCP, FCP, TBT, and INP",
    ],
    selectedForCaseStudy: true,
    verified: true,
  },
  {
    id: "ai-package-builder",
    company: "Rentomojo",
    safePublicName: "AI-powered furnishing package builder",
    summary:
      "Built a guided furnishing-package experience that recommends in-stock catalog variants and lets customers swap individual items with AI-recommended alternatives.",
    ownership: [
      "Vue and Nuxt.js package-builder frontend",
      "Guided personalization questionnaire",
      "AI recommendation and product-swap experience",
      "Batch add-to-cart partial-success handling",
      "Device-based usage limits",
      "Product analytics events",
    ],
    technicalEvidence: [
      "AI-powered personalization",
      "In-stock catalog filtering",
      "Top recommendation plus five swap alternatives",
      "Resilient batch operations",
      "Bounded package generation to control token usage and abuse",
      "Event-based funnel tracking",
    ],
    verifiedOutcomes: [
      "Completed-order conversion increased by 5%, measured through product analytics events",
    ],
    selectedForCaseStudy: true,
    verified: true,
  },
  {
    id: "contextual-upsell",
    company: "Rentomojo",
    safePublicName: "Contextual soft-furnishings upsell",
    summary:
      "Led an end-to-end contextual upsell experience supporting Rentomojo's soft-furnishings expansion.",
    ownership: ["End-to-end frontend experience"],
    technicalEvidence: ["Contextual product recommendations", "Commerce interaction design"],
    verifiedOutcomes: ["6-8% attach rate on eligible orders"],
    selectedForCaseStudy: false,
    verified: true,
  },
  {
    id: "limitless-pdp-cart",
    company: "Rentomojo",
    safePublicName: "Limitless subscription PDP and cart",
    summary:
      "Owned product-detail and cart experiences for the Limitless subscription platform.",
    ownership: ["Product Detail Page", "Cart Page"],
    technicalEvidence: ["Cross-browser compatibility", "WCAG accessibility"],
    verifiedOutcomes: ["Platform serves 5,000+ active subscribers"],
    selectedForCaseStudy: false,
    verified: true,
  },
  {
    id: "reviews-module",
    company: "Rentomojo",
    safePublicName: "Scalable product and service reviews",
    summary:
      "Engineered a reviews module with CRUD operations and virtualized rendering.",
    ownership: ["Reviews frontend module", "CRUD interactions", "Virtualized rendering"],
    technicalEvidence: ["Virtualization", "Large-list rendering", "CRUD workflows"],
    verifiedOutcomes: ["Supports browsing 13,000+ product and service reviews"],
    selectedForCaseStudy: false,
    verified: true,
  },
  {
    id: "maps-pin-anchoring",
    company: "Rentomojo",
    safePublicName: "Stable map location selection",
    summary:
      "Fixed a pin-anchoring issue that caused a captured Google Maps location to drift during zoom interactions.",
    ownership: ["Frontend debugging", "Map selection interaction fix"],
    technicalEvidence: ["Google Maps", "Coordinate anchoring", "Interaction debugging"],
    verifiedOutcomes: [
      "Removed the need for affected users to manually enter their full address as a fallback",
    ],
    selectedForCaseStudy: false,
    verified: true,
  },
  {
    id: "core-web-vitals",
    company: "Rentomojo",
    safePublicName: "Core Web Vitals improvements",
    summary:
      "Improved performance through code splitting, lazy loading, SSR optimizations, and rendering changes.",
    ownership: ["Frontend performance optimization"],
    technicalEvidence: ["Code splitting", "Lazy loading", "SSR", "Rendering optimization"],
    verifiedOutcomes: ["PageSpeed Insights scores increased by 5-10 points"],
    selectedForCaseStudy: false,
    verified: true,
  },
];
