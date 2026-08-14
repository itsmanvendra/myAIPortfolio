import { education } from "@/data/education";
import { verifiedExperience } from "@/data/experience";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { skillGroups } from "@/data/skills";

export type PortfolioSource = {
  id: string;
  label: string;
  href: string | null;
  content: string;
};

const profileSource: PortfolioSource = {
  id: "profile",
  label: "Profile",
  href: "/#about",
  content: JSON.stringify({
    name: profile.name,
    role: profile.role,
    location: profile.location,
    yearsExperience: profile.yearsExperience,
    specialties: profile.specialties,
    summary: profile.summary,
    availability: profile.availability,
    email: profile.email.verified ? profile.email.href : null,
    links: profile.links.filter((link) => link.verified),
  }),
};

const experienceSources: PortfolioSource[] = verifiedExperience.map((entry) => ({
  id: `experience-${entry.company.toLowerCase().replaceAll(" ", "-")}`,
  label: `${entry.company} experience`,
  href: "/#experience",
  content: JSON.stringify(entry),
}));

const projectSources: PortfolioSource[] = projects
  .filter((project) => project.caseStudy?.verified)
  .map((project) => ({
    id: `project-${project.slug}`,
    label: project.title,
    href: project.href,
    content: JSON.stringify({
      title: project.title,
      status: project.status,
      description: project.description,
      tags: project.tags,
      caseStudy: project.caseStudy
        ? {
            problem: project.caseStudy.problem,
            ownership: project.caseStudy.ownership,
            constraints: project.caseStudy.constraints,
            decisions: project.caseStudy.decisions,
            userFlow: project.caseStudy.userFlow,
            architecture: project.caseStudy.architecture,
            outcomes: project.caseStudy.outcomes,
            measurement: project.caseStudy.measurement,
            artifacts: project.caseStudy.artifacts,
          }
        : null,
    }),
  }));

const educationSources: PortfolioSource[] = education
  .filter((entry) => entry.verified)
  .map((entry) => ({
    id: `education-${entry.institution.toLowerCase().replaceAll(" ", "-")}`,
    label: "Education",
    href: "/#experience",
    content: JSON.stringify(entry),
  }));

const skillsSource: PortfolioSource = {
  id: "skills",
  label: "Technical skills",
  href: "/#evidence",
  content: JSON.stringify(skillGroups),
};

export const portfolioSources: PortfolioSource[] = [
  profileSource,
  ...experienceSources,
  ...projectSources,
  ...educationSources,
  skillsSource,
];

const stopWords = new Set([
  "about",
  "anything",
  "does",
  "give",
  "have",
  "know",
  "manvendra",
  "what",
  "when",
  "where",
  "which",
  "with",
]);

function tokens(value: string) {
  return value
    .toLowerCase()
    .replaceAll(/[^a-z0-9+#.]+/g, " ")
    .split(" ")
    .filter((token) => token.length > 2 && !stopWords.has(token));
}

function sourceScore(source: PortfolioSource, questionTokens: string[]) {
  const haystack = `${source.label} ${source.content}`.toLowerCase();
  return questionTokens.reduce(
    (score, token) => score + (haystack.includes(token) ? 1 : 0),
    0,
  );
}

export function portfolioMatchScore(question: string) {
  const questionTokens = tokens(question);
  return portfolioSources.reduce(
    (best, source) => Math.max(best, sourceScore(source, questionTokens)),
    0,
  );
}

/**
 * Lightweight retrieval is sufficient for this small, static portfolio. It
 * avoids a vector database while ensuring the model receives only relevant,
 * verified public data.
 */
export function selectPortfolioSources(question: string, limit = 5) {
  const questionTokens = tokens(question);
  const ranked = portfolioSources
    .map((source) => ({ source, score: sourceScore(source, questionTokens) }))
    .sort((a, b) => b.score - a.score);

  const matched = ranked.filter((item) => item.score > 0).slice(0, limit);
  const defaults = [
    profileSource,
    ...experienceSources.slice(0, 2),
    ...projectSources.slice(0, 2),
  ];
  const selected = matched.length ? matched.map((item) => item.source) : defaults;

  if (!selected.some((source) => source.id === profileSource.id)) {
    selected.unshift(profileSource);
  }

  return selected.slice(0, limit);
}

export function formatPortfolioContext(sources: PortfolioSource[]) {
  return sources
    .map(
      (source) =>
        `<source id="${source.id}" label="${source.label}" href="${source.href ?? ""}">\n${source.content}\n</source>`,
    )
    .join("\n\n");
}

export function sourceHeader(sources: PortfolioSource[]) {
  return `Sources: ${sources.map((source) => source.label).join(", ")}`;
}
