"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { Container } from "@/components/container";
import { profile } from "@/data/profile";

const navLinks = [
  { href: "/#work", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#evidence", label: "Engineering" },
];

const resumeLink = profile.links.find(
  (link) => link.label === "Résumé" && link.verified,
);

export function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-30 border-b bg-ink/[0.78] backdrop-blur-[18px] transition-colors duration-200 ${
        isScrolled ? "border-line" : "border-transparent"
      }`}
    >
      <Container
        as="nav"
        className="flex h-16 items-center justify-between gap-6 tablet:h-[72px]"
        aria-label="Primary navigation"
      >
        <Link
          href="/"
          aria-label={`${profile.name}, back to top`}
          className="inline-flex min-h-11 items-center gap-2.5 font-bold tracking-[-0.02em] no-underline tablet:min-h-0"
        >
          <span
            aria-hidden="true"
            className="grid size-[30px] place-items-center rounded-[9px] bg-signal text-[13px] font-black text-ink"
          >
            {profile.name.charAt(0)}
          </span>
          <span className="tablet:hidden">Manvendra</span>
          <span className="hidden tablet:inline">{profile.name}</span>
        </Link>

        <div className="flex items-center gap-2.5 desktop:gap-5">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              // Secondary links collapse on mobile; the CTA always stays.
              className="hidden text-sm text-muted no-underline transition-colors duration-150 hover:text-text desktop:inline"
            >
              {link.label}
            </Link>
          ))}

          {resumeLink ? (
            <a
              href={resumeLink.href}
              download="Manvendra-Pratap-Singh-Resume.pdf"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-signal px-3.5 text-sm font-bold text-ink no-underline transition-colors hover:bg-signal-bright tablet:min-h-[38px]"
            >
              Résumé <span aria-hidden="true">↓</span>
            </a>
          ) : null}

          {/* The prototype pointed this at the footer; the about/contact
              section is what it actually promises. */}
          <Link
            href="/#about"
            className="hidden min-h-11 items-center gap-2 rounded-full border border-line-strong px-3.5 text-sm text-text no-underline tablet:inline-flex tablet:min-h-[38px]"
          >
            <span
              aria-hidden="true"
              className={`size-[7px] shrink-0 rounded-full ${
                profile.availability.open
                  ? "bg-signal shadow-[0_0_16px_var(--color-signal)]"
                  : "bg-faint"
              }`}
            />
            <span>{profile.availability.label}</span>
          </Link>
        </div>
      </Container>
    </header>
  );
}
