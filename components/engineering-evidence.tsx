import Link from "next/link";

import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { evidenceAreas } from "@/data/evidence";

/**
 * Stands in for skill bars: four areas of proof that Phase 2 will link to real
 * examples and diagrams.
 */
export function EngineeringEvidence() {
  return (
    <section id="evidence" className="border-y border-line bg-ink-soft">
      <Container className="grid items-start gap-[42px] py-[82px] desktop:grid-cols-[0.8fr_1.2fr] desktop:gap-[72px] desktop:py-[104px]">
        <Reveal>
          <span className="font-mono text-meta-lg text-signal">
            03 / ENGINEERING EVIDENCE
          </span>
          <h2 className="mt-3 mb-[18px] text-section">
            Show the thinking behind the interface.
          </h2>
          <p className="text-muted">
            Skills are supported by real decisions and artifacts instead of
            percentage bars or a logo wall.
          </p>
        </Reveal>

        <Reveal delay={0.08} className="border-t border-line">
          <ul>
            {evidenceAreas.map((area, index) => (
              <li
                key={area.id}
                className="grid grid-cols-[34px_1fr] items-start gap-4 border-b border-line py-6 tablet:grid-cols-[44px_1fr_auto]"
              >
                <span className="font-mono text-meta-lg tracking-normal text-faint">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  {area.href ? (
                    <Link
                      href={area.href}
                      className="group no-underline"
                    >
                      <h3 className="mb-[5px] text-[17px] font-semibold transition-colors group-hover:text-signal">
                        {area.title}
                      </h3>
                      <p className="text-sm text-muted">{area.description}</p>
                    </Link>
                  ) : (
                    <>
                      <h3 className="mb-[5px] text-[17px] font-semibold">
                        {area.title}
                      </h3>
                      <p className="text-sm text-muted">{area.description}</p>
                    </>
                  )}
                </div>
                <span
                  aria-hidden="true"
                  className="hidden text-signal tablet:inline"
                >
                  →
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
