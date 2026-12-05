"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  TREATMENT_PROGRAMS,
  SPECIALISED_THERAPIES,
  type CatalogueTreatment,
} from "@/lib/treatments-catalogue";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";
import styles from "./TreatmentCatalogue.module.css";

interface CatalogueCarouselSectionProps {
  sectionId: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  items: readonly CatalogueTreatment[];
}

function CatalogueCarouselSection({
  sectionId,
  eyebrow,
  title,
  subtitle,
  items,
}: CatalogueCarouselSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const updateScrollButtons = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const { scrollLeft, clientWidth, scrollWidth } = track;
    setCanScrollPrev(scrollLeft > 4);
    setCanScrollNext(scrollLeft + clientWidth < scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener("resize", updateScrollButtons);
    return () => window.removeEventListener("resize", updateScrollButtons);
  }, [updateScrollButtons]);

  const scrollByCard = (direction: "prev" | "next") => {
    const track = trackRef.current;
    if (!track) return;

    const firstCard = track.firstElementChild as HTMLElement | null;
    const computed = window.getComputedStyle(track);
    const gap = parseFloat(computed.columnGap || computed.gap || "18") || 18;
    const step = firstCard
      ? firstCard.getBoundingClientRect().width + gap
      : track.clientWidth * 0.5;

    track.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <section aria-labelledby={sectionId} className="w-full">
      {/* Section Header & Independent Arrow Controls */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5 md:mb-6">
        <div className="max-w-[600px]">
          <p className="font-secondary text-[11px] uppercase tracking-[0.12em] font-semibold text-[#8F692D] mb-1">
            {eyebrow}
          </p>
          <h2
            id={sectionId}
            className="font-primary text-[clamp(1.3rem,2vw,1.7rem)] leading-[1.18] tracking-[-0.02em] font-medium text-[#056839] mb-1"
          >
            {title}
          </h2>
          <p className="font-secondary text-[0.9rem] md:text-[0.95rem] leading-[1.5] text-[#24362B]/75">
            {subtitle}
          </p>
        </div>

        <div className="flex items-center gap-2 self-start md:self-end shrink-0">
          <button
            type="button"
            onClick={() => scrollByCard("prev")}
            disabled={!canScrollPrev}
            aria-label={`Previous ${title}`}
            className={cn(
              "w-9 h-9 rounded-full border flex items-center justify-center transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#056839] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F6ED]",
              canScrollPrev
                ? "border-[#056839]/30 bg-white text-[#056839] hover:bg-[#056839] hover:text-white hover:border-[#056839] cursor-pointer"
                : "border-[#056839]/12 bg-white/60 text-[#056839]/25 cursor-not-allowed"
            )}
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard("next")}
            disabled={!canScrollNext}
            aria-label={`Next ${title}`}
            className={cn(
              "w-9 h-9 rounded-full border flex items-center justify-center transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#056839] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F6ED]",
              canScrollNext
                ? "border-[#056839]/30 bg-white text-[#056839] hover:bg-[#056839] hover:text-white hover:border-[#056839] cursor-pointer"
                : "border-[#056839]/12 bg-white/60 text-[#056839]/25 cursor-not-allowed"
            )}
          >
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Horizontal Catalogue Track */}
      <div
        ref={trackRef}
        onScroll={updateScrollButtons}
        role="region"
        aria-roledescription="carousel"
        aria-label={title}
        className={styles.carouselTrack}
      >
        {items.map((item) => {
          const metaLabel = item.duration ?? item.category;
          return (
            <article key={item.id} className={styles.cardSlot}>
              <Link
                href={`/treatments/${item.slug}`}
                className="group h-full flex flex-col overflow-hidden rounded-xl bg-white border border-[#056839]/14 shadow-[0_1px_3px_rgba(5,104,57,0.03)] hover:border-[#056839]/40 hover:shadow-[0_6px_18px_rgba(5,104,57,0.06)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#056839] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F6ED]"
              >
                <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#EAE5D3] shrink-0">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 767px) 80vw, (max-width: 1023px) 46vw, (max-width: 1279px) 31vw, 24vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    style={{ objectPosition: item.imagePosition ?? "50% 50%" }}
                  />
                </div>

                <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between">
                  <div>
                    {metaLabel && (
                      <p className="font-secondary text-[10.5px] uppercase tracking-[0.08em] font-semibold text-[#8F692D] mb-1.5">
                        {metaLabel}
                      </p>
                    )}

                    <h3 className="font-primary text-[1.0625rem] md:text-[1.125rem] leading-[1.28] tracking-[-0.01em] font-medium text-[#056839] group-hover:text-[#04502C] transition-colors">
                      {item.title}
                    </h3>

                    {item.description && (
                      <p className="mt-1.5 font-secondary text-[0.84rem] leading-[1.52] text-[#24362B]/78 line-clamp-3">
                        {item.description}
                      </p>
                    )}
                  </div>

                  <div className="mt-4 pt-2.5 border-t border-[#056839]/10">
                    <span className="font-secondary text-[0.82rem] font-medium text-[#056839] group-hover:text-[#8F692D] group-hover:underline underline-offset-4 transition-colors">
                      View Details
                    </span>
                  </div>
                </div>
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default function TreatmentCatalogue() {
  return (
    <div className={styles.pageWrapper}>
      <div className="max-w-[var(--content-max)] mx-auto">
        {/* Minimal Catalogue Header */}
        <header className="pb-6 md:pb-8 mb-8 md:mb-10 border-b border-[#056839]/12">
          <p className="font-secondary text-[11px] uppercase tracking-[0.14em] font-semibold text-[#8F692D] mb-1.5">
            Appunni Vaidyar Parvathy
          </p>
          <h1 className="font-primary text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.1] tracking-[-0.025em] font-medium text-[#056839] mb-2">
            Treatments &amp; Therapies
          </h1>
          <p className="font-secondary text-[0.9375rem] md:text-[1rem] leading-[1.55] text-[#24362B]/78 max-w-[56ch]">
            Browse our traditional Ayurvedic treatment programs and specialised wellness services.
          </p>
        </header>

        <div className="space-y-10 md:space-y-12">
          <CatalogueCarouselSection
            sectionId="ayurvedic-treatment-programs"
            eyebrow="Section 01"
            title="AYURVEDIC TREATMENT PROGRAMS"
            subtitle="Explore our traditional Ayurvedic treatment programs and wellness therapies."
            items={TREATMENT_PROGRAMS}
          />

          <CatalogueCarouselSection
            sectionId="specialised-treatments-therapies"
            eyebrow="Section 02"
            title="SPECIALISED TREATMENTS & THERAPIES"
            subtitle="Discover specialised therapies and wellness services offered at Appunni Vaidyar Parvathy."
            items={SPECIALISED_THERAPIES}
          />
        </div>
      </div>
    </div>
  );
}
