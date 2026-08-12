import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

type SectionHeadingProps = {
  /** Monospace index, e.g. "01 / SELECTED WORK". */
  index: string;
  title: ReactNode;
  lede?: string;
  className?: string;
};

export function SectionHeading({
  index,
  title,
  lede,
  className,
}: SectionHeadingProps) {
  return (
    <header
      className={cn(
        "mb-12 grid items-start gap-[18px] tablet:grid-cols-[minmax(180px,0.36fr)_1fr] tablet:gap-10",
        className,
      )}
    >
      <span className="font-mono text-meta-lg text-signal">{index}</span>
      <div>
        <h2 className="mb-3 max-w-[760px] text-section">{title}</h2>
        {lede ? (
          <p className="max-w-[650px] text-[17px] leading-relaxed text-muted">
            {lede}
          </p>
        ) : null}
      </div>
    </header>
  );
}
