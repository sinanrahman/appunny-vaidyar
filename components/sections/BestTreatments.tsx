"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { TREATMENTS } from "@/lib/treatments";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";
import styles from "./BestTreatments.module.css";

export default function BestTreatments() {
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
    const gap = parseFloat(computed.columnGap || computed.gap || "24") || 24;
    const step = firstCard ? firstCard.getBoundingClientRect().width + gap : track.clientWidth * 0.5;

    track.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <section
      aria-labelledby="best-treatments-heading"
      className={styles.section}
    >
      <div className="max-w-[var(--content-max)] mx-auto">
        {/* Section Header & Manual Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 md:mb-8">
          <div className="max-w-[580px]">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-5 h-[1.5px] bg-[#8F692D]" aria-hidden="true" />
              <span className="font-secondary text-[11px] uppercase tracking-[0.12em] font-semibold text-[#8F692D]">
                Authentic Therapies
              </span>
            </div>
            <h2
              id="best-treatments-heading"
              className="font-primary text-[clamp(1.65rem,2.85vw,2.5rem)] leading-[1.08] tracking-[-0.025em] font-medium text-[#056839] mb-2 text-balance"
            >
              Our Best Treatments
            </h2>
            <p className="font-secondary text-[clamp(0.925rem,1vw,1rem)] leading-[1.55] text-[#24362B]/80 text-pretty">
              Discover authentic Ayurvedic therapies designed to restore balance and support your well-being.
            </p>
          </div>

          <div className="hidden md:flex items-center self-end shrink-0">
            <Link
              href="/treatments"
              className="group inline-flex items-center gap-1.5 h-10 px-4 rounded-lg border border-[#056839]/35 bg-white/70 text-[#056839] font-secondary text-[0.8125rem] font-medium tracking-[0.01em] hover:bg-[#056839] hover:text-white hover:border-[#056839] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#056839] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F3E8]"
            >
              <span>Explore All Treatments</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              >
                →
              </span>
            </Link>
          </div>
        </div>

        {/* Manual Horizontal Carousel with Side Arrows Outside Image Edges */}
        <div className={styles.carouselStage}>
          <button
            type="button"
            onClick={() => scrollByCard("prev")}
            disabled={!canScrollPrev}
            aria-label="Previous treatments"
            className={cn(
              styles.navArrow,
              styles.navArrowPrev,
              "border shadow-[0_2px_10px_rgba(5,104,57,0.06)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#056839] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F3E8]",
              canScrollPrev
                ? "border-[#056839]/30 bg-white/95 text-[#056839] hover:bg-[#056839] hover:text-white hover:border-[#056839] cursor-pointer"
                : "border-[#056839]/15 bg-[#FAF9F3]/90 text-[#056839]/30 cursor-not-allowed"
            )}
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => scrollByCard("next")}
            disabled={!canScrollNext}
            aria-label="Next treatments"
            className={cn(
              styles.navArrow,
              styles.navArrowNext,
              "border shadow-[0_2px_10px_rgba(5,104,57,0.06)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#056839] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F3E8]",
              canScrollNext
                ? "border-[#056839]/30 bg-white/95 text-[#056839] hover:bg-[#056839] hover:text-white hover:border-[#056839] cursor-pointer"
                : "border-[#056839]/15 bg-[#FAF9F3]/90 text-[#056839]/30 cursor-not-allowed"
            )}
          >
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>

          <div
            ref={trackRef}
            onScroll={updateScrollButtons}
            role="region"
            aria-roledescription="carousel"
            aria-label="Our Best Treatments"
            className={styles.carouselTrack}
          >
          {TREATMENTS.map((treatment) => (
            <article key={treatment.slug} className={styles.cardSlot}>
              <Link
                href={treatment.href ?? `/treatments/${treatment.slug}`}
                className="group h-full flex flex-col rounded-2xl overflow-hidden bg-white border border-[#056839]/12 shadow-[0_6px_22px_rgba(5,104,57,0.04)] hover:shadow-[0_12px_32px_rgba(5,104,57,0.09)] hover:border-[#056839]/30 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#056839] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F3E8]"
              >
                <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#EAE5D3]">
                  <Image
                    src={treatment.image}
                    alt={treatment.imageAlt}
                    fill
                    sizes="(max-width: 767px) 78vw, (max-width: 1160px) 46vw, 568px"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    style={{ objectPosition: treatment.imagePosition ?? "50% 50%" }}
                  />
                </div>

                <div className="p-5 sm:p-5 lg:p-6 flex flex-col flex-1">
                  <h3 className="font-primary text-[clamp(1.2rem,1.7vw,1.475rem)] leading-[1.2] tracking-[-0.015em] font-medium text-[#056839] mb-2 group-hover:text-[#04502C] transition-colors">
                    {treatment.title}
                  </h3>
                  <p className="font-secondary text-[0.9375rem] sm:text-[0.98rem] leading-[1.55] text-[#24362B]/78 mb-4 flex-1">
                    {treatment.shortDescription}
                  </p>

                  <div className="pt-3 border-t border-[#8F692D]/18 flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 font-secondary text-[0.9rem] font-medium text-[#056839] group-hover:text-[#8F692D] transition-colors">
                      <span>{treatment.ctaLabel ?? "View Details"}</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5 motion-reduce:transition-none"
                        aria-hidden="true"
                      />
                    </span>
                    <span
                      className="w-2 h-2 rounded-full bg-[#669C45]/70 group-hover:bg-[#8F692D] transition-colors"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </Link>
            </article>
          ))}
          </div>
        </div>

        {/* Mobile placement below the treatment carousel */}
        <div className="mt-5 flex md:hidden">
          <Link
            href="/treatments"
            className="group inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg border border-[#056839]/35 bg-white/70 text-[#056839] font-secondary text-[0.8125rem] font-medium tracking-[0.01em] hover:bg-[#056839] hover:text-white hover:border-[#056839] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#056839] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F3E8]"
          >
            <span>Explore All Treatments</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            >
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
