import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";

import { Container } from "@/components/container";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import type { Project } from "@/lib/types";

type CaseStudyPageProps = {
  project: Project;
  nextProject: Project;
  /** Keep employer-owned media off the public page until publication approval. */
  showMedia?: boolean;
};

function NumberedList({ items }: { items: string[] }) {
  return (
    <ol className="border-t border-line">
      {items.map((item, index) => (
        <li
          key={item}
          className="grid grid-cols-[34px_1fr] gap-4 border-b border-line py-5 tablet:grid-cols-[48px_1fr] tablet:py-6"
        >
          <span className="font-mono text-meta-lg text-faint">
            {String(index + 1).padStart(2, "0")}
          </span>
          <p className="max-w-[760px] text-muted">{item}</p>
        </li>
      ))}
    </ol>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-muted">
          <span
            aria-hidden="true"
            className="mt-[0.65em] size-1.5 shrink-0 rounded-full bg-signal"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function CaseSection({
  index,
  title,
  children,
}: {
  index: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="grid gap-5 border-t border-line py-10 tablet:grid-cols-[180px_1fr] tablet:gap-10 tablet:py-14">
      <div>
        <p className="mb-2 font-mono text-meta uppercase text-signal">{index}</p>
        <h2 className="text-[24px] font-semibold tracking-[-0.03em]">{title}</h2>
      </div>
      <div>{children}</div>
    </section>
  );
}

function PerformanceEvidenceGallery({
  evidence,
}: {
  evidence: NonNullable<Project["caseStudy"]>["performanceEvidence"];
}) {
  if (!evidence?.length) return null;

  return (
    <div className="grid gap-6">
      <div className="grid gap-px overflow-hidden rounded-panel border border-line bg-line tablet:grid-cols-3">
        {evidence.map((item) => (
          <div key={item.page} className="bg-panel p-5">
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <p className="font-semibold text-text">{item.page}</p>
                <p className="mt-1 truncate font-mono text-meta text-faint">
                  {item.route}
                </p>
              </div>
              <p className="font-mono text-[30px] font-semibold leading-none text-signal">
                {item.score}
              </p>
            </div>
            <dl className="grid grid-cols-2 gap-2">
              {item.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-control border border-line bg-ink-soft px-3 py-2"
                >
                  <dt className="font-mono text-meta uppercase text-faint">
                    {metric.label}
                  </dt>
                  <dd className="mt-0.5 text-sm text-muted">{metric.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>

      <div className="grid gap-5">
        {evidence.map((item) => (
          <figure
            key={item.src}
            className="overflow-hidden rounded-feature border border-line bg-panel shadow-window"
          >
            <a
              href={item.src}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open full ${item.page} Lighthouse screenshot`}
              className="group block overflow-hidden border-b border-line bg-paper"
            >
              <Image
                src={item.src}
                width={item.width}
                height={item.height}
                sizes="(min-width: 901px) 940px, calc(100vw - 48px)"
                alt={item.alt}
                className="h-auto w-full transition-transform duration-300 group-hover:scale-[1.01]"
              />
            </a>
            <figcaption className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
              <span className="text-sm text-muted">
                {item.page} · captured production Lighthouse run
              </span>
              <span className="font-mono text-meta uppercase text-signal">
                View full evidence ↗
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      <p className="text-sm leading-6 text-faint">
        Lighthouse values are point-in-time measurements and may vary by device,
        network, browser state, and test conditions.
      </p>
    </div>
  );
}

function ProductWalkthroughGallery({
  videos,
}: {
  videos: NonNullable<Project["caseStudy"]>["demoVideos"];
}) {
  if (!videos?.length) return null;

  return (
    <div className="grid gap-6">
      <p className="max-w-[700px] text-muted">
        Three focused recordings show the shipped mobile journey from customer
        preferences to a customizable, cart-ready package.
      </p>
      <div className="grid gap-5 desktop:grid-cols-3">
        {videos.map((video) => (
          <figure
            key={video.src}
            className="grid overflow-hidden rounded-feature border border-line bg-panel shadow-window"
          >
            <div className="grid place-items-center border-b border-line bg-[radial-gradient(circle_at_50%_20%,rgba(184,255,99,0.1),transparent_48%),#0d110e] p-4">
              <div className="w-full max-w-[270px] overflow-hidden rounded-[26px] border border-line-strong bg-black shadow-window">
                <video
                  controls
                  muted
                  playsInline
                  preload="none"
                  poster={video.poster}
                  aria-label={`${video.title} product walkthrough`}
                  className="aspect-[826/1786] w-full bg-black object-contain"
                >
                  <source src={video.src} type="video/mp4" />
                  Your browser does not support embedded video. You can open the
                  recording using the link below.
                </video>
              </div>
            </div>
            <figcaption className="grid content-start gap-3 p-5">
              <div className="flex items-start justify-between gap-3">
                <p className="font-semibold text-text">{video.title}</p>
                <span className="shrink-0 rounded-full border border-line px-2 py-1 font-mono text-meta text-faint">
                  {video.duration}
                </span>
              </div>
              <p className="text-sm leading-6 text-muted">{video.description}</p>
              <a
                href={video.src}
                target="_blank"
                rel="noreferrer"
                className="mt-auto inline-flex min-h-11 items-center font-mono text-meta uppercase text-signal no-underline"
              >
                Open recording ↗
              </a>
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="text-sm leading-6 text-faint">
        Captured from the public production ecommerce experience. Videos are
        muted screen recordings and load only after playback is requested.
      </p>
    </div>
  );
}

export function CaseStudyPage({
  project,
  nextProject,
  showMedia = true,
}: CaseStudyPageProps) {
  const study = project.caseStudy;

  if (!study) return null;

  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1 overflow-clip">
        <Container className="pt-12 pb-20 tablet:pt-16 desktop:pt-20 desktop:pb-28">
          <Link
            href="/#work"
            className="mb-10 inline-flex min-h-11 items-center gap-2 text-sm text-muted no-underline transition-colors hover:text-signal"
          >
            <span aria-hidden="true">←</span> Back to selected work
          </Link>

          <header className="max-w-[940px] pb-16 tablet:pb-20">
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <p className="font-mono text-meta uppercase text-signal">
                {project.kicker}
              </p>
              <span className="rounded-full border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-faint">
                {project.status === "shipped" ? "Shipped" : "In progress"}
              </span>
            </div>
            <h1 className="mb-7 text-hero-sm desktop:text-hero">{project.title}</h1>
            <p className="max-w-[780px] text-lede text-muted">
              {project.description}
            </p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-line px-3 py-2 font-mono text-meta-lg text-faint"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </header>

          <div className="grid gap-px overflow-hidden rounded-panel border border-line bg-line tablet:grid-cols-3">
            <div className="bg-panel p-6">
              <p className="mb-2 font-mono text-meta uppercase text-faint">Role</p>
              <p>Software Developer (Frontend)</p>
            </div>
            <div className="bg-panel p-6">
              <p className="mb-2 font-mono text-meta uppercase text-faint">Ownership</p>
              <p>{project.slug === "vue-platform-migration" ? "Sole frontend owner" : "Frontend implementation"}</p>
            </div>
            <div className="bg-panel p-6">
              <p className="mb-2 font-mono text-meta uppercase text-faint">Outcome</p>
              <p>{study.outcomes[0]}</p>
            </div>
          </div>

          <div className="mt-16 tablet:mt-20">
            <CaseSection index="01 / CONTEXT" title="The problem">
              <p className="max-w-[800px] text-lg leading-8 text-muted">
                {study.problem}
              </p>
            </CaseSection>

            <CaseSection index="02 / OWNERSHIP" title="My contribution">
              <BulletList items={study.ownership} />
            </CaseSection>

            {study.userFlow.length ? (
              <CaseSection index="03 / EXPERIENCE" title="Customer flow">
                <NumberedList items={study.userFlow} />
              </CaseSection>
            ) : null}

            <CaseSection
              index={study.userFlow.length ? "04 / SYSTEM" : "03 / SYSTEM"}
              title="Architecture"
            >
              <NumberedList items={study.architecture} />
            </CaseSection>

            <CaseSection
              index={study.userFlow.length ? "05 / DECISIONS" : "04 / DECISIONS"}
              title="Engineering decisions"
            >
              <BulletList items={study.decisions} />
            </CaseSection>

            <CaseSection
              index={study.userFlow.length ? "06 / CONSTRAINTS" : "05 / CONSTRAINTS"}
              title="Constraints handled"
            >
              <BulletList items={study.constraints} />
            </CaseSection>

            <CaseSection
              index={study.userFlow.length ? "07 / RESULT" : "06 / RESULT"}
              title="Verified result"
            >
              <div className="rounded-feature border border-signal/30 bg-signal-soft p-6 tablet:p-8">
                <p className="mb-4 text-[28px] font-semibold tracking-[-0.04em] text-text tablet:text-[36px]">
                  {study.outcomes[0]}
                </p>
                {study.outcomes.length > 1 ? (
                  <BulletList items={study.outcomes.slice(1)} />
                ) : null}
                {study.measurement ? (
                  <p className="mt-5 border-t border-signal/20 pt-5 text-sm text-muted">
                    Measurement: {study.measurement}
                  </p>
                ) : null}
              </div>
            </CaseSection>

            {/* Employer-owned media stays disabled until publication approval. */}
            {showMedia ? (
              <section
                id="media"
                className="grid scroll-mt-24 gap-5 border-t border-line py-10 tablet:grid-cols-[180px_1fr] tablet:gap-10 tablet:py-14"
              >
                <div>
                  <p className="mb-2 font-mono text-meta uppercase text-signal">
                    MEDIA
                  </p>
                  <h2 className="text-[24px] font-semibold tracking-[-0.03em]">
                    {study.performanceEvidence?.length
                      ? "Performance evidence"
                      : "Product walkthrough"}
                  </h2>
                </div>
                {study.performanceEvidence?.length ? (
                  <PerformanceEvidenceGallery
                    evidence={study.performanceEvidence}
                  />
                ) : study.demoVideos?.length ? (
                  <ProductWalkthroughGallery videos={study.demoVideos} />
                ) : (
                  <div className="grid min-h-[240px] place-items-center rounded-feature border border-dashed border-line-strong bg-panel p-8 text-center">
                    <div>
                      <p className="mb-2 font-medium">Demo media coming next</p>
                      <p className="mx-auto max-w-[520px] text-sm text-muted">
                        Public screenshots and a short walkthrough will be added after the final privacy and content review.
                      </p>
                    </div>
                  </div>
                )}
              </section>
            ) : null}
          </div>

          <aside className="mt-10 border-t border-line pt-10">
            <p className="mb-3 font-mono text-meta uppercase text-faint">
              Next case study
            </p>
            <Link
              href={nextProject.href ?? "/#work"}
              className="group inline-flex items-center gap-3 text-[28px] font-semibold tracking-[-0.04em] no-underline transition-colors hover:text-signal tablet:text-[38px]"
            >
              {nextProject.title}
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </aside>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
