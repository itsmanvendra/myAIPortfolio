import { Container } from "@/components/container";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { projects } from "@/data/projects";

export function SelectedWork() {
  return (
    <Container as="section" id="work" className="py-[82px] desktop:py-[116px]">
      <Reveal>
        <SectionHeading
          index="01 / SELECTED WORK"
          title="Products explained through decisions, not screenshots."
          lede="One personal AI product and selected Rentomojo feature stories, focused on ownership, constraints, technical choices, and outcomes."
        />
      </Reveal>

      {/* One reveal for the grid, so cards are not individually animated. */}
      <Reveal
        delay={0.08}
        className="grid gap-3.5 tablet:grid-cols-2 desktop:grid-cols-3 desktop:gap-[18px]"
      >
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </Reveal>
    </Container>
  );
}
