import type { PerformanceEvidence, Project } from "@/lib/types";

const migrationPerformanceEvidence: PerformanceEvidence[] = [
  {
    page: "Homepage",
    route: "/mumbai",
    src: "/work/vue-platform-migration/lighthouse-homepage.png",
    width: 3826,
    height: 1979,
    score: 92,
    metrics: [
      { label: "FCP", value: "0.6s" },
      { label: "LCP", value: "1.8s" },
      { label: "TBT", value: "0ms" },
      { label: "CLS", value: "0.001" },
    ],
    alt: "Rentomojo homepage beside a Lighthouse report showing a performance score of 92.",
  },
  {
    page: "Product listing page",
    route: "/mumbai/furniture/beds-on-rent",
    src: "/work/vue-platform-migration/lighthouse-plp.png",
    width: 3840,
    height: 1994,
    score: 99,
    metrics: [
      { label: "FCP", value: "0.6s" },
      { label: "LCP", value: "0.8s" },
      { label: "TBT", value: "0ms" },
      { label: "CLS", value: "0.006" },
    ],
    alt: "Rentomojo beds listing page beside a Lighthouse report showing a performance score of 99.",
  },
  {
    page: "Product detail page",
    route: "/mumbai/furniture/rent-boho-queen-bed-solid-wood/153582",
    src: "/work/vue-platform-migration/lighthouse-pdp.png",
    width: 3836,
    height: 1979,
    score: 96,
    metrics: [
      { label: "FCP", value: "0.5s" },
      { label: "LCP", value: "1.2s" },
      { label: "TBT", value: "10ms" },
      { label: "CLS", value: "0.025" },
    ],
    alt: "Rentomojo product detail page beside a Lighthouse report showing a performance score of 96.",
  },
];

/**
 * Two cards for Phase 1. Copy is intentionally about scope and intent — no
 * invented responsibilities, no unverified outcomes. The Rentomojo card stays
 * a placeholder story until privacy-safe, confirmed content is supplied.
 */
export const projects: Project[] = [
  {
    slug: "ai-developer-assistant",
    status: "in-progress",
    kicker: "Personal product · In-progress flagship",
    title: "AI Developer Assistant",
    description:
      "An in-progress developer workspace exploring contextual code generation, explanation, debugging, and refactoring with a public interactive prototype.",
    tags: ["React", "TypeScript", "Node.js", "Express", "OpenAI API"],
    visual: "code-window",
    href: "https://my-dev-pilot-7vy3.vercel.app/",
    caseStudy: {
      problem:
        "Give developers a focused workspace where they can inspect project files and ask an AI to generate, explain, debug, or refactor code with the active file as visible context.",
      ownership: [
        "Built the AI-powered developer assistant experience.",
        "Created the project explorer, code-editor, and assistant workspace.",
        "Implemented authentication and persistent conversation history.",
        "Integrated OpenAI APIs and real-time streaming responses.",
        "Added Markdown rendering, syntax highlighting, and project file uploads.",
      ],
      constraints: [
        "Code answers need enough project or file context to be useful.",
        "Streaming output needs clear loading and in-progress interaction states.",
        "Generated code and explanations need readable Markdown and syntax highlighting.",
        "Imported project files need a navigable structure and explicit active-file context.",
      ],
      decisions: [
        "Use a three-pane workspace separating project exploration, code inspection, and AI interaction.",
        "Expose explicit Explain and Generate modes to clarify the assistant's current intent.",
        "Use streaming responses to provide immediate feedback.",
        "Persist conversation history for a ChatGPT-like experience.",
        "Render Markdown with syntax highlighting for code-focused answers.",
      ],
      userFlow: [
        "Import a local project folder or use the sample project.",
        "Browse the file tree and open a file in the editor.",
        "Choose Explain or Generate mode and select an available model.",
        "Ask a question using the active file as visible context.",
        "Read the streamed answer and continue the conversation.",
      ],
      architecture: [
        "React and TypeScript power the explorer, editor, resizable workspace, and assistant interface.",
        "Node.js and Express provide the backend integration layer.",
        "OpenAI APIs provide code generation, explanation, debugging, and refactoring responses.",
        "Authentication and persistent conversation history support returning sessions.",
        "The precise streaming transport, database, authentication provider, and context-selection algorithm still need confirmation.",
      ],
      outcomes: [
        "Built a public, in-progress prototype demonstrating an integrated project explorer, editor, and contextual assistant workspace.",
      ],
      measurement: null,
      artifacts: ["Live demo: https://my-dev-pilot-7vy3.vercel.app/"],
      privateNotes: [],
      verified: true,
    },
  },
  {
    slug: "ai-package-builder",
    status: "shipped",
    kicker: "Rentomojo · Product impact",
    title: "AI-Powered Package Builder",
    description:
      "A guided, catalog-aware furnishing experience that recommends in-stock products, supports AI-assisted swaps, and increased package conversion by 5%.",
    tags: ["AI personalization", "Commerce UI", "Batch operations", "+5% conversion"],
    visual: "feature-map",
    href: "/work/ai-package-builder",
    caseStudy: {
      problem:
        "Static furnishing packages offered limited customization and could become unavailable when a single included product variant went out of stock. Customers needed more choice without losing the convenience of a ready-made package.",
      ownership: [
        "Built the package-builder frontend using Vue and Nuxt.js.",
        "Implemented the guided personalization questionnaire and recommendation-result experience.",
        "Implemented product swapping with AI-recommended alternatives.",
        "Implemented partial-success handling for batch add-to-cart operations.",
        "Added device-based generation limits and product analytics events.",
      ],
      constraints: [
        "Static packages could be blocked by an out-of-stock product variant.",
        "Recommendations needed to use currently in-stock catalog variants.",
        "Customers needed meaningful customization without manually building an entire package.",
        "AI requests consumed tokens and needed protection from repeated abuse and bot traffic.",
        "Adding a multi-product package required independent add-to-cart requests that could partially fail.",
      ],
      decisions: [
        "Replace limited static-package editing with a guided AI personalization flow.",
        "Provide AI-recommended alternatives so each item can be swapped without restarting the package.",
        "Handle partial success explicitly when only part of a batch add-to-cart operation succeeds.",
        "Apply generation limits to control token usage and reduce repeated abuse.",
        "Track user interactions with analytics events to evaluate the funnel and package conversion.",
      ],
      userFlow: [
        "Choose the home size: 1, 2, or 3 BHK.",
        "Choose which spaces to furnish, including bedrooms, living space, and kitchen.",
        "Choose whether bedrooms should share the same setup or be personalized individually.",
        "Choose the rental tenure and furnishing budget.",
        "Generate a package from in-stock catalog categories, subcategories, and product variants.",
        "Review the recommended package and swap individual products with AI-recommended alternatives.",
        "Add the accepted package to the cart.",
      ],
      architecture: [
        "Vue and Nuxt.js power the guided questionnaire, recommendation results, product swaps, and cart transition.",
        "The selected home, room, tenure, and budget preferences are sent to the AI recommendation flow.",
        "Recommendations are constrained to in-stock catalog categories, subcategories, and product variants.",
        "Each recommended item can be replaced with AI-recommended alternatives through the swap flow.",
        "Each product in the package triggers an independent add-to-cart request.",
        "If some requests succeed, the customer continues to the cart with successfully added items; if all requests fail, the customer remains in the package builder.",
      ],
      outcomes: ["Increased package conversion by 5%."],
      measurement:
        "Measured through product analytics events as a 5% increase in completed orders attributed to the package-builder funnel.",
      artifacts: [
        "Guided furnishing questionnaire walkthrough",
        "Generated package and cart-review walkthrough",
        "AI-recommended product swap walkthrough",
      ],
      demoVideos: [
        {
          title: "01 · Guided personalization",
          description:
            "The customer selects home size, rooms, bedroom setup, tenure, and budget through an eight-step guided flow.",
          src: "/work/ai-package-builder/package-builder-questionnaire.mp4",
          poster: "/work/ai-package-builder/questionnaire-poster.png",
          duration: "1:59",
        },
        {
          title: "02 · Package review",
          description:
            "The generated package groups recommended products by room, supports quantity changes, and maintains a running monthly total before cart review.",
          src: "/work/ai-package-builder/package-builder-package-review.mp4",
          poster: "/work/ai-package-builder/package-review-poster.png",
          duration: "0:54",
        },
        {
          title: "03 · AI-assisted swap",
          description:
            "A customer can replace an individual recommendation with an alternative model without rebuilding the complete package.",
          src: "/work/ai-package-builder/package-builder-swap.mp4",
          poster: "/work/ai-package-builder/swap-poster.png",
          duration: "0:41",
        },
      ],
      privateNotes: [],
      verified: true,
    },
  },
  {
    slug: "vue-platform-migration",
    status: "shipped",
    kicker: "Rentomojo · Platform modernization",
    title: "Vue 2 to Vue 3 Migration",
    description:
      "Sole frontend ownership of a complete ecommerce migration to Vue 3 and Nuxt 4, improving maintainability, user experience, and Lighthouse scores from 45 to 85+.",
    tags: ["Vue 3", "Nuxt 4", "SSR + CSR", "Lighthouse 85+"],
    visual: "migration-flow",
    href: "/work/vue-platform-migration",
    caseStudy: {
      problem:
        "Rentomojo's desktop ecommerce experience had used Vue 2 since 2016. The aging codebase made feature development slower and more error-prone, while the desktop experience had lower traffic and retention than mobile. The platform needed a maintainable foundation for a faster, more modern web experience.",
      ownership: [
        "Held sole frontend responsibility for migrating the complete ecommerce application from Vue 2 to Vue 3 and Nuxt 4.",
        "Migrated the journey from homepage, PLP, and PDP through cart, address, payment, and supporting experiences.",
        "Architected reusable UI components with broad use cases and scalable design patterns.",
        "Optimized bundle size, rendering behaviour, images, loading strategy, and Core Web Vitals.",
        "Handled high-risk cart, payment, reviews, carousel, and map interactions during the migration.",
      ],
      constraints: [
        "A production ecommerce codebase dating from 2016.",
        "The cart and payment journeys directly affected business transactions and required careful edge-case handling.",
        "The application combined server-side rendering with client-side interactions.",
        "The reviews experience needed to support more than 13,000 product and service reviews.",
        "Third-party carousel and mapping behaviour introduced layout and interaction issues.",
        "The migration needed to preserve existing ecommerce behaviour while modernizing the implementation.",
      ],
      decisions: [
        "Move to Vue 3 and Nuxt 4 for an actively supported framework foundation and modern SSR capabilities.",
        "Design shared components around broad product use cases instead of page-specific implementations.",
        "Virtualize the reviews list so more than 13,000 reviews can be browsed without rendering the full dataset at once.",
        "Reserve stable UI space and use skeleton states to reduce layout shifts during client-side initialization.",
        "Split bundles and lazy-load pages, components, and images that are not required initially or are below the fold.",
        "Use preload and prefetch selectively for resources and navigation paths likely to be needed next.",
        "Create custom mouse and two-finger map interaction handling so zoom gestures do not change the selected address location.",
      ],
      userFlow: [],
      architecture: [
        "Nuxt 4 provides the application foundation for hybrid server-side and client-side rendering.",
        "Shared UI components and scalable design patterns support homepage, listing, detail, cart, payment, and supporting journeys.",
        "Route- and component-level loading strategies reduce initial work and bundle cost.",
        "Virtualized rendering keeps the large reviews experience responsive.",
        "Stable skeleton layouts reduce CLS while interactive client-side components initialize.",
        "Custom map gesture handling separates zoom interaction from address-selection state.",
      ],
      outcomes: [
        "Improved Lighthouse scores from 45 to 85+.",
        "Reduced CLS, LCP, FCP, TBT, and INP through bundle, loading, image, and rendering optimizations.",
        "Created a more maintainable foundation intended to improve feature-development speed.",
      ],
      measurement:
        "Performance was measured with Lighthouse before and after the migration. Development-speed and retention improvements do not yet have supplied metrics.",
      artifacts: [],
      performanceEvidence: migrationPerformanceEvidence,
      privateNotes: [],
      verified: true,
    },
  },
];
