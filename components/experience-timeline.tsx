import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { education } from "@/data/education";
import { verifiedExperience } from "@/data/experience";

function formatDate(value: string | null, isEnd = false) {
  if (!value) return isEnd ? "Present" : "";

  const [year, month] = value.split("-").map(Number);
  return new Intl.DateTimeFormat("en", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, 1)));
}

export function ExperienceTimeline() {
  const verifiedEducation = education.filter((entry) => entry.verified);

  return (
    <section id="experience" className="border-y border-line bg-ink-soft">
      <Container className="py-[82px] desktop:py-[110px]">
        <Reveal>
          <SectionHeading
            index="02 / EXPERIENCE"
            title="Three years building production frontend systems."
            lede="From React dashboards to a complete Vue and Nuxt ecommerce migration, each role adds evidence of ownership, performance work, and product delivery."
          />
        </Reveal>

        <Reveal delay={0.08}>
          <ol className="border-t border-line">
            {verifiedExperience.map((entry, index) => (
              <li
                key={`${entry.company}-${entry.start}`}
                className="grid gap-4 border-b border-line py-7 tablet:grid-cols-[44px_1fr_auto] tablet:gap-5 tablet:py-8"
              >
                <span className="font-mono text-meta-lg text-faint">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="mb-1 font-mono text-meta uppercase text-signal">
                    {entry.company}
                  </p>
                  <h3 className="mb-3 text-[22px] font-semibold tracking-[-0.025em]">
                    {entry.title}
                  </h3>
                  {entry.summary ? (
                    <p className="mb-4 max-w-[720px] text-muted">
                      {entry.summary}
                    </p>
                  ) : null}
                  <ul className="grid max-w-[760px] gap-2.5 text-sm text-muted">
                    {entry.highlights.slice(0, 3).map((highlight) => (
                      <li key={highlight} className="flex gap-3">
                        <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-signal" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="font-mono text-meta-lg text-faint tablet:text-right">
                  {formatDate(entry.start)} - {formatDate(entry.end, true)}
                </p>
              </li>
            ))}
          </ol>
        </Reveal>

        {verifiedEducation.map((entry) => (
          <Reveal key={entry.institution} delay={0.12}>
            <div className="mt-8 grid gap-3 rounded-panel border border-line bg-panel p-6 tablet:grid-cols-[1fr_auto] tablet:items-end">
              <div>
                <p className="mb-2 font-mono text-meta uppercase text-signal">
                  Education
                </p>
                <h3 className="mb-1 text-lg font-semibold">
                  {entry.qualification} · {entry.field}
                </h3>
                <p className="text-sm text-muted">{entry.institution}</p>
              </div>
              <p className="font-mono text-meta-lg text-faint tablet:text-right">
                {entry.highlights.join(" · ")} · {formatDate(entry.end)}
              </p>
            </div>
          </Reveal>
        ))}
      </Container>
    </section>
  );
}
