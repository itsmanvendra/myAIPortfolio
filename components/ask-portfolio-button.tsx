"use client";

import type { MouseEvent } from "react";

import { ButtonArrow, buttonClasses } from "@/components/ui/button";
import { ASSISTANT_INPUT_ID } from "@/lib/assistant";

/**
 * Renders as a real anchor so it still jumps to the assistant with JavaScript
 * disabled. When JS is available it focuses the input instead; the resulting
 * scroll follows CSS `scroll-behavior`, which reduced-motion users have set to
 * `auto` in app/globals.css.
 */
export function AskPortfolioButton() {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    const input = document.getElementById(ASSISTANT_INPUT_ID);
    if (!input) return;
    event.preventDefault();
    input.focus();
  }

  return (
    <a
      href={`#${ASSISTANT_INPUT_ID}`}
      onClick={handleClick}
      className={buttonClasses("primary")}
    >
      Ask my portfolio <ButtonArrow />
    </a>
  );
}
