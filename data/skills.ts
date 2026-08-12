import type { SkillGroup } from "@/lib/types";

/**
 * Named capabilities only. No percentages, no self-ratings, no logo wall —
 * the engineering-evidence section carries the proof instead.
 */
export const coreToolkit: SkillGroup = {
  label: "Core toolkit",
  items: [
    "Vue 3",
    "Nuxt.js",
    "React",
    "TypeScript",
    "Web performance",
    "AI interfaces",
  ],
};

export const skillGroups: SkillGroup[] = [
  {
    label: "Languages",
    items: ["JavaScript", "TypeScript", "Python", "C++"],
  },
  {
    label: "Frontend",
    items: [
      "React",
      "Next.js",
      "Vue.js",
      "Nuxt.js",
      "HTML5",
      "CSS3",
      "SCSS",
      "Tailwind CSS",
      "Material UI",
      "Webpack",
      "Vite",
    ],
  },
  {
    label: "State management",
    items: ["Pinia", "Redux Toolkit", "Zustand"],
  },
  {
    label: "Backend and data",
    items: ["Node.js", "Express.js", "MongoDB", "SQL", "REST APIs"],
  },
  {
    label: "Testing",
    items: ["Jest", "Playwright"],
  },
  {
    label: "Tools",
    items: [
      "Git",
      "GitLab",
      "GitHub",
      "Bitbucket",
      "Firebase",
      "Postman",
    ],
  },
  {
    label: "AI-assisted development",
    items: ["GitHub Copilot", "OpenAI Codex", "Claude Code"],
  },
];
