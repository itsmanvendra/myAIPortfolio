import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";

import { cn } from "@/lib/cn";

type ContainerProps = {
  children: ReactNode;
  className?: string;
  /** Defaults to a plain div so the caller keeps control of semantics. */
  as?: ElementType;
} & Omit<ComponentPropsWithoutRef<"div">, "className" | "children">;

/**
 * The shared content column. `page-shell` (app/globals.css) handles the
 * max-width and per-tier gutters.
 */
export function Container({
  children,
  className,
  as: Tag = "div",
  ...rest
}: ContainerProps) {
  return (
    <Tag className={cn("page-shell", className)} {...rest}>
      {children}
    </Tag>
  );
}
