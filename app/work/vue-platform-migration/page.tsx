import type { Metadata } from "next";

import { CaseStudyPage } from "@/components/case-study-page";
import { projects } from "@/data/projects";

const project = projects.find((item) => item.slug === "vue-platform-migration")!;
const nextProject = projects.find((item) => item.slug === "ai-package-builder")!;

export const metadata: Metadata = {
  title: `${project.title} — Manvendra Pratap Singh`,
  description: project.description,
  alternates: {
    canonical: "/work/vue-platform-migration",
  },
};

export default function VuePlatformMigrationPage() {
  return (
    <CaseStudyPage
      project={project}
      nextProject={nextProject}
      showMedia={false}
    />
  );
}
