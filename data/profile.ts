import type { Profile } from "@/lib/types";

/**
 * Verified against Manvendra's supplied resume and directly supplied profile
 * links on 2026-08-12. The phone number from the resume is intentionally not
 * stored in public site data.
 */
export const profile: Profile = {
  name: "Manvendra Pratap Singh",
  role: "Frontend Engineer",
  location: "Bengaluru, Karnataka",
  yearsExperience: 3,
  specialties: ["Vue 3", "Nuxt.js", "React", "TypeScript"],
  eyebrow: "Frontend engineer · Bengaluru",
  headline: {
    lead: "I build interfaces that make complex products feel",
    accent: "simple.",
  },
  summary:
    "I’m Manvendra, a frontend engineer with 3 years of experience building accessible, high-performance product interfaces with Vue, Nuxt, React, and TypeScript.",
  availability: {
    open: false,
    label: "Frontend Engineer · SDE",
  },
  email: {
    label: "Email",
    href: "mailto:imanvendra03@gmail.com",
    verified: true,
  },
  links: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/imanvendra03/",
      verified: true,
    },
    {
      label: "GitHub",
      href: "https://github.com/itsmanvendra",
      verified: true,
    },
    {
      label: "LeetCode",
      href: "https://leetcode.com/u/itsmanvendra/",
      verified: true,
    },
    {
      // TODO: replace this file after removing the phone number from the
      // public resume, as confirmed by Manvendra on 2026-08-12.
      label: "Résumé",
      href: "/manvendra-pratap-singh-resume.pdf",
      verified: true,
    },
  ],
};
