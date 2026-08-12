type PromptChipProps = {
  label: string;
  /** Full question the chip stands for — becomes the accessible name. */
  question: string;
  pressed: boolean;
  onSelect: () => void;
};

/**
 * A suggested-question chip. 44px tall on mobile for the touch target, tighter
 * from tablet up where pointer accuracy is not the constraint.
 */
export function PromptChip({
  label,
  question,
  pressed,
  onSelect,
}: PromptChipProps) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      aria-label={question}
      onClick={onSelect}
      className={`shrink-0 cursor-pointer rounded-full border px-[11px] text-meta-lg tracking-normal transition-[color,border-color,background-color] duration-150 ease-out min-h-11 tablet:min-h-9 ${
        pressed
          ? "border-signal-edge bg-signal-soft text-text"
          : "border-line bg-white/[0.025] text-muted hover:border-signal-edge hover:bg-signal-soft hover:text-text"
      }`}
    >
      {label}
    </button>
  );
}
