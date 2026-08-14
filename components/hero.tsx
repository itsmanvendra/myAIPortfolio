import { AskPortfolioButton } from "@/components/ask-portfolio-button";
import { Container } from "@/components/container";
import { PortfolioAssistant } from "@/components/portfolio-assistant/portfolio-assistant";
import { Reveal } from "@/components/reveal";
import { buttonClasses } from "@/components/ui/button";
import { profile } from "@/data/profile";

const resumeLink = profile.links.find(
  (link) => link.label === "Résumé" && link.verified,
);

export function Hero() {
  return (
    <Container
      as="section"
      id="top"
      className="grid items-center gap-[clamp(44px,7vw,104px)] pt-[50px] pb-[68px] tablet:pt-[54px] desktop:min-h-[720px] desktop:grid-cols-[minmax(0,0.92fr)_minmax(410px,1.08fr)] desktop:pt-[76px] desktop:pb-[88px]"
    >
      <Reveal>
        <p className="mb-[26px] inline-flex items-center gap-[9px] font-mono text-meta-lg uppercase text-signal">
          <span aria-hidden="true" className="text-faint">
            {"//"}
          </span>
          {profile.eyebrow}
        </p>

        <h1 className="mb-6 max-w-[680px] text-hero-sm tablet:text-hero">
          {profile.headline.lead}{" "}
          <span className="text-signal">{profile.headline.accent}</span>
        </h1>

        <p className="mb-8 max-w-[570px] text-lede text-muted">
          {profile.summary}
        </p>

        <div className="flex flex-wrap gap-3">
          <AskPortfolioButton />
          {resumeLink ? (
            <a
              href={resumeLink.href}
              download="Manvendra-Pratap-Singh-Resume.pdf"
              className={buttonClasses()}
            >
              Download résumé <span aria-hidden="true">↓</span>
            </a>
          ) : null}
        </div>
      </Reveal>

      <Reveal className="relative isolate max-w-[680px] desktop:max-w-none">
        {/* Ambient glow behind the assistant panel. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-7 -z-10 bg-[radial-gradient(circle,rgba(184,255,99,0.13),transparent_64%)] blur-[18px]"
        />
        <PortfolioAssistant />
      </Reveal>
    </Container>
  );
}
