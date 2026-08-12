import { Container } from "@/components/container";
import { coreToolkit } from "@/data/skills";

/**
 * Named capabilities in a single line — no percentage bars, no logo wall.
 */
export function ToolkitStrip() {
  return (
    <section
      aria-label={coreToolkit.label}
      className="border-y border-line bg-ink-soft"
    >
      <Container className="grid items-center gap-3.5 py-[22px] desktop:min-h-[94px] desktop:grid-cols-[auto_1fr] desktop:gap-[42px] desktop:py-0">
        <h2 className="font-mono text-meta uppercase tracking-[0.08em] text-faint">
          {coreToolkit.label}
        </h2>
        <ul className="flex flex-wrap items-center gap-x-[26px] gap-y-2 text-muted desktop:flex-nowrap desktop:justify-between">
          {coreToolkit.items.map((item) => (
            <li key={item} className="whitespace-nowrap">
              {item}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
