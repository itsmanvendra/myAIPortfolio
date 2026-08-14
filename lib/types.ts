/**
 * Shared content types.
 *
 * Everything the page renders is described here so the same verified objects
 * can later ground the real AI assistant (Phase 4) without reshaping the data.
 */

/** An outbound link that is not trusted until a real destination is supplied. */
export type VerifiedLink = {
  label: string;
  href: string;
  verified: boolean;
};

export type Profile = {
  name: string;
  role: string;
  location: string;
  yearsExperience: number;
  specialties: string[];
  /** Monospace eyebrow above the hero heading. */
  eyebrow: string;
  headline: {
    lead: string;
    /** Rendered in the signal color. */
    accent: string;
  };
  summary: string;
  availability: {
    open: boolean;
    /** Stated in words, never by color alone. */
    label: string;
  };
  email: VerifiedLink;
  links: VerifiedLink[];
};

/** Selects which decorative mock a project card renders. */
export type ProjectVisual = "code-window" | "feature-map" | "migration-flow";

export type ProjectCaseStudy = {
  /** Short explanation of the user or business problem. */
  problem: string | null;
  /** What Manvendra personally owned; never use the wider team's work here. */
  ownership: string[];
  /** Product, technical, legal, time, or platform constraints. */
  constraints: string[];
  /** Important choices and why they were made. */
  decisions: string[];
  /** Main steps a user follows through the experience. */
  userFlow: string[];
  /** Safe, high-level description of the implementation and data flow. */
  architecture: string[];
  /** Confirmed outcomes only; qualitative outcomes are acceptable. */
  outcomes: string[];
  /** How the reported outcome was observed; null until confirmed. */
  measurement: string | null;
  /** Safe-to-publish artifacts such as screenshots, diagrams, or demos. */
  artifacts: string[];
  /** Captured Lighthouse runs used as public performance evidence. */
  performanceEvidence?: PerformanceEvidence[];
  /** Public product walkthroughs, loaded only when a visitor plays them. */
  demoVideos?: DemoVideo[];
  /** Notes that must stay out of the public portfolio and AI context. */
  privateNotes: string[];
  /** False until every public statement has been reviewed by Manvendra. */
  verified: boolean;
};

export type PerformanceEvidence = {
  page: string;
  route: string;
  src: string;
  width: number;
  height: number;
  score: number;
  metrics: { label: string; value: string }[];
  alt: string;
};

export type DemoVideo = {
  title: string;
  description: string;
  src: string;
  poster: string;
  duration: string;
};

export type Project = {
  slug: string;
  status: "in-progress" | "shipped";
  /** Monospace kicker, e.g. "Personal product · Flagship case study". */
  kicker: string;
  title: string;
  description: string;
  tags: string[];
  visual: ProjectVisual;
  /** Phase 2: the case-study route, once one exists. */
  href: string | null;
  /** Phase 2 content. The card can render before this is complete. */
  caseStudy?: ProjectCaseStudy;
};

export type ExperienceEntry = {
  company: string;
  title: string;
  /** ISO-ish "YYYY-MM", or null for a current role's end. */
  start: string | null;
  end: string | null;
  summary: string | null;
  highlights: string[];
  /** Stays "TBD" until measured results are confirmed. */
  impact: string;
  /** false means: do not surface this in an answer. */
  verified: boolean;
};

export type EvidenceArea = {
  id: string;
  title: string;
  description: string;
  /** Phase 2: deep-dive page or diagram. */
  href: string | null;
};

export type SkillGroup = {
  label: string;
  items: string[];
};

export type EducationEntry = {
  institution: string;
  qualification: string;
  field: string | null;
  start: string | null;
  end: string | null;
  highlights: string[];
  verified: boolean;
};

export type EngineeringDecision = {
  id: string;
  title: string;
  projectSlug: string;
  problem: string;
  constraints: string[];
  decision: string;
  alternatives: string[];
  tradeoffs: string[];
  result: string | null;
  /** Public means it may be rendered and supplied to the future assistant. */
  visibility: "public" | "private";
  verified: boolean;
};

export type FeatureCandidate = {
  id: string;
  company: string;
  safePublicName: string;
  summary: string;
  ownership: string[];
  technicalEvidence: string[];
  verifiedOutcomes: string[];
  /** Selection happens after the portfolio narrative is discussed. */
  selectedForCaseStudy: boolean;
  verified: boolean;
};

export type SuggestedQuestion = {
  id: string;
  /** Short chip text, kept tight so chips stay on one line. */
  label: string;
  /** The full question the chip stands for. */
  question: string;
  answer: string;
  /** Which data files the answer came from. */
  source: string;
  /** Public page or artifact that supports the answer. */
  sourceHref: string;
};

/**
 * Every state the assistant can be in, including incremental Phase 4 answers.
 */
export type AssistantState =
  | { kind: "idle" }
  | { kind: "loading"; question: string }
  | {
      kind: "streaming";
      question: string;
      answer: string;
      source: string;
      sourceHref?: string;
    }
  | {
      kind: "answered";
      /** null for the opening/default answer, which nobody asked for. */
      question: string | null;
      answer: string;
      source: string;
      sourceHref?: string;
    }
  | { kind: "unavailable"; question: string }
  | { kind: "limited"; question: string; message: string }
  | { kind: "error"; message: string };
