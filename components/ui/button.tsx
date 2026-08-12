import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/cn";

type Variant = "primary" | "outline";

/** min-h-12 keeps every action at a 48px touch target. */
const base =
  "group inline-flex min-h-12 items-center justify-center gap-[9px] rounded-full border px-[19px] text-[15px] no-underline transition-[transform,border-color,background-color] duration-150 ease-out hover:-translate-y-0.5";

const variants: Record<Variant, string> = {
  primary:
    "border-signal bg-signal font-bold text-ink hover:border-signal hover:bg-signal-bright",
  outline: "border-line-strong bg-transparent text-text hover:border-line-hover",
};

/** Exposed for the one action that needs its own client-side click handler. */
export function buttonClasses(variant: Variant = "outline", className?: string) {
  return cn(base, variants[variant], className);
}

/** Nudges ~3px on hover of the parent action. */
export function ButtonArrow() {
  return (
    <span
      aria-hidden="true"
      className="transition-transform duration-150 ease-out group-hover:translate-x-[3px]"
    >
      →
    </span>
  );
}

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
};

export function ButtonLink({
  href,
  children,
  variant = "outline",
  className,
}: ButtonLinkProps) {
  const classes = cn(base, variants[variant], className);

  // In-page anchors and mailto: links skip the router.
  if (href.startsWith("#") || href.startsWith("mailto:")) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
};

export function Button({
  variant = "outline",
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(base, variants[variant], "cursor-pointer", className)}
      {...props}
    />
  );
}
