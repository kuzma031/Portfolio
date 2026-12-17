"use client";

import Link from "next/link";
import { useState } from "react";
import { MaterialSymbol } from "@/components/ui/MaterialSymbol";
import { pageContainer } from "@/lib/layout";

export type SiteHeaderVariant = "home" | "case-study";

type SiteHeaderProps = {
  variant?: SiteHeaderVariant;
};

const navItems = [
  { href: "/#work", id: "work", label: "Work" },
  { href: "/#services", id: "services", label: "Services" },
  { href: "/#testimonials", id: "testimonials", label: "Testimonials" },
  { href: "/#about", id: "about", label: "About" },
  { href: "/#contact", id: "contact", label: "Contact" },
] as const;

export function SiteHeader({ variant = "home" }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinkClass = (id: string) => {
    const activeOnCaseStudy = variant === "case-study" && id === "work";
    return `font-label text-label-lg py-1.5 lg:py-0 transition-colors duration-state-change ${
      activeOnCaseStudy
        ? "text-light-primary"
        : "text-light-on-surface lg:text-light-on-surface-variant hover:text-light-on-surface"
    }`;
  };

  return (
    <header className="sticky top-0 z-40 bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant">
      <div
        className={`${pageContainer} px-page-margin py-3 lg:py-4 flex items-center justify-between gap-gutter-sm lg:gap-gutter-xl`}
      >
        <Link
          href="/"
          aria-label="Kuzma Studio — led by Đorđe Kuzmanović"
          className="flex flex-col items-start text-light-on-surface hover:text-light-primary transition-colors duration-state-change"
        >
          <span className="font-title text-title-md text-light-on-surface leading-tight">
            Kuzma Studio
          </span>
          <span className="font-body text-label-sm font-normal text-light-on-surface-variant leading-tight">
            Đorđe Kuzmanović · Founder &amp; Lead Developer
          </span>
          <span className="inline-flex items-center gap-1.5 mt-1">
            <span
              className="w-1.5 h-1.5 rounded-full bg-light-primary shrink-0"
              aria-hidden
            />
            <span className="font-mono text-mono-sm text-light-primary leading-none">
              Available for projects
            </span>
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-gutter-xl"
        >
          {navItems.map((item) => (
            <Link key={item.id} href={item.href} className={navLinkClass(item.id)}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm lg:gap-0">
          <Link
            href="/#book-call"
            className="inline-flex items-center justify-center h-9 lg:h-auto px-3 lg:px-gutter-lg lg:py-2.5 bg-light-primary text-light-on-primary rounded hover:bg-light-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
          >
            <span className="font-label text-label-sm lg:text-label-lg text-center leading-tight">
              Book a call
            </span>
          </Link>

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label="Toggle navigation menu"
            onClick={() => setMenuOpen((open) => !open)}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface"
          >
            <MaterialSymbol name="menu" className="text-[20px]" />
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-light-outline-variant bg-light-surface-container-low px-page-margin py-gutter-md flex flex-col gap-gutter-sm"
        >
          {navItems.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className={navLinkClass(item.id)}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  );
}