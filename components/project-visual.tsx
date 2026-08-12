import type { ProjectVisual as ProjectVisualKind } from "@/lib/types";

/**
 * Purely decorative project mocks. Both are `aria-hidden` at the call site in
 * project-card.tsx — they carry no information a screen reader needs.
 */

const codeLines = [
  "w-[74%] bg-[rgba(184,255,99,0.46)]",
  "w-[62%] bg-[rgba(237,245,238,0.13)]",
  "w-full bg-[rgba(237,245,238,0.13)]",
  "w-[42%] bg-[rgba(237,245,238,0.13)]",
  "w-[62%] bg-[rgba(237,245,238,0.13)]",
];

function CodeWindow() {
  return (
    <div className="w-full max-w-[470px] overflow-hidden rounded-2xl border border-line-strong bg-panel-raised shadow-window">
      <div className="flex h-[34px] items-center gap-1.5 border-b border-line px-3">
        <span className="size-[7px] rounded-full bg-faint" />
        <span className="size-[7px] rounded-full bg-faint" />
        <span className="size-[7px] rounded-full bg-faint" />
      </div>
      <div className="p-[18px]">
        {codeLines.map((line, index) => (
          <div
            key={index}
            className={`mb-2.5 h-[7px] rounded-full ${line}`}
          />
        ))}
      </div>
    </div>
  );
}

function FeatureMap() {
  return (
    <div className="grid w-full max-w-[390px] grid-cols-[0.65fr_1fr] gap-3 tablet:grid-cols-[0.75fr_1fr]">
      <div className="min-h-[175px] rounded-[14px] border border-paper-line bg-white/55 p-[13px]">
        <div className="mb-[9px] h-[9px] rounded-full bg-[#45664f]" />
        <div className="mb-[9px] h-[9px] rounded-full bg-[rgba(23,32,25,0.12)]" />
        <div className="mb-[9px] h-[9px] rounded-full bg-[rgba(23,32,25,0.12)]" />
        <div className="mb-[9px] h-[9px] rounded-full bg-[rgba(23,32,25,0.12)]" />
      </div>
      <div className="min-h-[175px] rounded-[14px] border border-paper-line bg-white/55 p-[15px]">
        <div className="mb-2.5 h-[50px] rounded-[10px] bg-[rgba(23,32,25,0.08)]" />
        <div className="mb-2.5 h-[50px] rounded-[10px] bg-[rgba(23,32,25,0.08)]" />
        <div className="h-[9px] rounded-full bg-[rgba(23,32,25,0.12)]" />
      </div>
    </div>
  );
}

function MigrationFlow() {
  return (
    <div className="flex w-full max-w-[430px] items-center justify-center gap-3 text-center font-mono text-xs tablet:gap-5">
      <div className="grid min-h-[112px] flex-1 place-items-center rounded-2xl border border-line-strong bg-panel-raised px-3 text-muted">
        Vue 2
      </div>
      <div className="flex flex-col items-center gap-2 text-signal">
        <span className="h-px w-8 bg-signal/60 tablet:w-12" />
        <span className="text-[10px] uppercase tracking-[0.12em]">migrate</span>
        <span className="h-px w-8 bg-signal/60 tablet:w-12" />
      </div>
      <div className="grid min-h-[112px] flex-1 place-items-center rounded-2xl border border-signal/40 bg-signal/10 px-3 text-signal">
        Vue 3
      </div>
    </div>
  );
}

export function ProjectVisual({ kind }: { kind: ProjectVisualKind }) {
  const isPaper = kind === "feature-map";

  return (
    <div
      aria-hidden="true"
      className={`grid min-h-[215px] place-items-center border-b border-line p-[18px] tablet:min-h-[255px] tablet:p-[26px] ${
        isPaper ? "bg-paper text-paper-ink" : "grid-canvas"
      }`}
    >
      {kind === "feature-map" ? (
        <FeatureMap />
      ) : kind === "migration-flow" ? (
        <MigrationFlow />
      ) : (
        <CodeWindow />
      )}
    </div>
  );
}
