import Link from "next/link";
import { pageContainer } from "@/lib/layout";

type SiteFooterProps = {
  variant?: "home" | "case-study";
};

export function SiteFooter({ variant = "home" }: SiteFooterProps) {
  void variant;

  return (
    <footer className="bg-light-surface border-t border-light-outline-variant px-page-margin lg:px-0 py-gutter-lg lg:py-gutter-xl">
      <div
        className={`${pageContainer} flex flex-col gap-gutter-sm lg:flex-row lg:items-center lg:justify-between`}
      >
        <span className="font-label text-label-sm lg:font-body lg:text-body-md text-light-on-surface-variant order-2 lg:order-1">
          <span className="lg:hidden">© 2026 Kuzma Studio · Đorđe Kuzmanović</span>
          <span className="hidden lg:inline">
            © 2026 Kuzma Studio · Led by Đorđe Kuzmanović, Independent Full-Stack Developer.
          </span>
        </span>
        <div className="flex flex-wrap items-center gap-gutter-lg order-1 lg:order-2">
          <Link
            href="/#work"
            className="font-label text-label-sm text-light-on-surface-variant hover:text-light-on-surface"
          >
            Work
          </Link>
          <Link
            href="/#services"
            className="font-label text-label-sm text-light-on-surface-variant hover:text-light-on-surface"
          >
            Services
          </Link>
          <Link
            href="/#testimonials"
            className="font-label text-label-sm text-light-on-surface-variant hover:text-light-on-surface"
          >
            Testimonials
          </Link>
          <Link
            href="/#about"
            className="font-label text-label-sm text-light-on-surface-variant hover:text-light-on-surface"
          >
            About
          </Link>
          <Link
            href="/#contact"
            className="font-label text-label-sm text-light-on-surface-variant hover:text-light-on-surface"
          >
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}