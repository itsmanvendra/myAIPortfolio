import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { ButtonArrow, ButtonLink } from "@/components/ui/button";
import { profile } from "@/data/profile";

export function ContactCta() {
  return (
    <Container
      as="section"
      id="about"
      className="pt-[90px] pb-[54px] text-center desktop:pt-[120px]"
    >
      <Reveal>
        <span className="font-mono text-meta-lg text-signal">
          04 / ABOUT + CONTACT
        </span>
        <h2 className="mx-auto mt-4 mb-[22px] max-w-[850px] text-display">
          Building the web one thoughtful interaction at a time.
        </h2>
        <p className="mx-auto mb-[30px] max-w-[570px] text-[18px] text-muted">
          Frontend Engineer focused on thoughtful product experiences,
          maintainable UI architecture, and measurable performance. Explore my
          résumé, GitHub, LinkedIn, or get in touch directly.
        </p>
        <ButtonLink href={profile.email.href} variant="primary">
          Start a conversation <ButtonArrow />
        </ButtonLink>
      </Reveal>
    </Container>
  );
}
