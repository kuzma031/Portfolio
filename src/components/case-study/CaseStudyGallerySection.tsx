"use client";

import Image from "next/image";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { MaterialSymbol } from "@/components/ui/MaterialSymbol";
import type { CaseStudy } from "@/lib/case-studies";
import { pageContainer } from "@/lib/layout";

type CaseStudyGallerySectionProps = {
  items: CaseStudy["gallery"];
};

const controlButtonClass =
  "inline-flex items-center justify-center shrink-0 rounded-sm border border-dark-outline-variant bg-dark-surface-container text-dark-on-surface hover:border-dark-primary hover:text-dark-primary transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary";

export function CaseStudyGallerySection({ items }: CaseStudyGallerySectionProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const lightboxTitleId = useId();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const showPrevious = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null) return null;
      return (current - 1 + items.length) % items.length;
    });
  }, [items.length]);

  const showNext = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null) return null;
      return (current + 1) % items.length;
    });
  }, [items.length]);

  useEffect(() => {
    if (activeIndex === null) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeLightbox();
      } else if (event.key === "ArrowLeft") {
        showPrevious();
      } else if (event.key === "ArrowRight") {
        showNext();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, closeLightbox, showNext, showPrevious]);

  if (items.length === 0) {
    return null;
  }

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  return (
  <>
    <section className="bg-light-surface px-page-margin lg:px-0 py-section-sm lg:py-section-lg border-b border-light-outline-variant">
      <div className={`${pageContainer} flex flex-col gap-gutter-lg lg:gap-gutter-xl`}>
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-mono-sm text-light-on-surface-variant">
            PRODUCT GALLERY
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:font-display lg:text-display-md text-light-on-surface">
            <span className="lg:hidden">Key workflows &amp; screens</span>
            <span className="hidden lg:inline">Key workflows and interfaces.</span>
          </h2>
        </div>
        <div className="flex flex-col gap-gutter-lg lg:grid lg:grid-cols-2 lg:gap-gutter-xl">
          {items.map((item, index) => (
            <figure key={item.src} className="flex flex-col gap-gutter-xs lg:gap-gutter-md">
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                className="group relative overflow-hidden border border-light-outline-variant rounded-sm bg-light-surface-container-lowest aspect-[16/10] text-left cursor-pointer hover:border-light-primary transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                aria-label={`Open ${item.title} in full screen gallery`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="object-contain"
                />
                <span className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-1 py-2 bg-light-on-surface/70 text-light-surface font-label text-label-sm opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-state-change">
                  <MaterialSymbol name="zoom_out_map" className="text-[18px]" />
                  View full screen
                </span>
              </button>
              <figcaption className="font-body text-body-md text-light-on-surface-variant">
                <strong className="text-light-on-surface">{item.title}.</strong>{" "}
                {item.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>

    {activeItem && activeIndex !== null ? (
      <div
        className="fixed inset-0 z-50 flex flex-col bg-dark-surface/95 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        aria-labelledby={lightboxTitleId}
      >
        <button
          type="button"
          className="absolute inset-0 cursor-zoom-out"
          aria-label="Close gallery"
          onClick={closeLightbox}
        />

        <div className="relative z-10 flex items-center justify-between gap-gutter-sm px-page-margin lg:px-gutter-xl py-gutter-md border-b border-dark-outline-variant">
          <p id={lightboxTitleId} className="font-mono text-mono-sm text-dark-on-surface-variant">
            {activeIndex + 1} / {items.length}
          </p>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeLightbox}
            className={`${controlButtonClass} w-10 h-10`}
            aria-label="Close gallery"
          >
            <MaterialSymbol name="close" className="text-[22px]" />
          </button>
        </div>

        <div className="relative z-10 flex-1 flex items-center justify-center gap-gutter-sm lg:gap-gutter-md px-page-margin lg:px-gutter-xl py-gutter-md min-h-0">
          {items.length > 1 ? (
            <button
              type="button"
              onClick={showPrevious}
              className={`${controlButtonClass} hidden sm:inline-flex w-11 h-11`}
              aria-label="Previous screenshot"
            >
              <MaterialSymbol name="chevron_left" className="text-[28px]" />
            </button>
          ) : null}

          <div
            className="relative w-full max-w-5xl h-full max-h-[min(72vh,900px)] min-h-[240px] flex items-center justify-center"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={activeItem.src}
              alt={activeItem.alt}
              fill
              sizes="100vw"
              className="object-contain"
              priority
            />
          </div>

          {items.length > 1 ? (
            <button
              type="button"
              onClick={showNext}
              className={`${controlButtonClass} hidden sm:inline-flex w-11 h-11`}
              aria-label="Next screenshot"
            >
              <MaterialSymbol name="chevron_right" className="text-[28px]" />
            </button>
          ) : null}
        </div>

        <div
          className="relative z-10 px-page-margin lg:px-gutter-xl py-gutter-md lg:py-gutter-lg border-t border-dark-outline-variant flex flex-col gap-gutter-sm lg:flex-row lg:items-end lg:justify-between lg:gap-gutter-xl"
          onClick={(event) => event.stopPropagation()}
        >
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <strong className="font-title text-title-md text-dark-on-surface">
              {activeItem.title}
            </strong>
            <span className="font-body text-body-md text-dark-on-surface-variant">
              {activeItem.caption}
            </span>
          </div>

          {items.length > 1 ? (
            <div className="flex sm:hidden items-center gap-gutter-sm">
              <button
                type="button"
                onClick={showPrevious}
                className={`${controlButtonClass} flex-1 h-11`}
                aria-label="Previous screenshot"
              >
                <MaterialSymbol name="chevron_left" className="text-[24px]" />
              </button>
              <button
                type="button"
                onClick={showNext}
                className={`${controlButtonClass} flex-1 h-11`}
                aria-label="Next screenshot"
              >
                <MaterialSymbol name="chevron_right" className="text-[24px]" />
              </button>
            </div>
          ) : null}
        </div>
      </div>
    ) : null}
  </>
  );
}