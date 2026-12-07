"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { TREATMENT_CATEGORY_STRIP_ITEMS } from "@/lib/treatments-catalogue";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import styles from "./TreatmentCategoryStrip.module.css";

const SCROLL_SPEED_PX_PER_SEC = 34;

export default function TreatmentCategoryStrip() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const isPausedRef = useRef(false);
  const floatPosRef = useRef(0);
  const resumeTimerRef = useRef<number | null>(null);

  const clearResumeTimer = () => {
    if (resumeTimerRef.current !== null) {
      window.clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = null;
    }
  };

  const pauseTemporarily = (delayMs: number) => {
    isPausedRef.current = true;
    clearResumeTimer();
    resumeTimerRef.current = window.setTimeout(() => {
      const scroller = scrollerRef.current;
      if (scroller) {
        const half = scroller.scrollWidth / 2;
        if (half > 0) {
          floatPosRef.current = scroller.scrollLeft % half;
        }
      }
      isPausedRef.current = false;
    }, delayMs);
  };

  useEffect(() => {
    if (reducedMotion) return;

    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const scroller = scrollerRef.current;
      if (scroller && !isPausedRef.current) {
        const halfWidth = scroller.scrollWidth / 2;
        if (halfWidth > 0) {
          floatPosRef.current += SCROLL_SPEED_PX_PER_SEC * dt;
          if (floatPosRef.current >= halfWidth) {
            floatPosRef.current -= halfWidth;
          }
          scroller.scrollLeft = floatPosRef.current;
        }
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);

    return () => {
      window.cancelAnimationFrame(rafId);
      clearResumeTimer();
    };
  }, [reducedMotion]);

  const handleManualStep = (direction: "prev" | "next") => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const halfWidth = scroller.scrollWidth / 2;
    const distance = 240;

    if (halfWidth > 0) {
      if (direction === "prev" && scroller.scrollLeft < distance) {
        scroller.scrollLeft = scroller.scrollLeft + halfWidth;
      } else if (direction === "next" && scroller.scrollLeft > halfWidth) {
        scroller.scrollLeft = scroller.scrollLeft - halfWidth;
      }
    }

    pauseTemporarily(1000);
    scroller.scrollBy({
      left: direction === "next" ? distance : -distance,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  const handlePointerEnter = () => {
    clearResumeTimer();
    isPausedRef.current = true;
  };

  const handlePointerLeave = () => {
    const scroller = scrollerRef.current;
    if (scroller) {
      const half = scroller.scrollWidth / 2;
      if (half > 0) {
        floatPosRef.current = scroller.scrollLeft % half;
      }
    }
    isPausedRef.current = false;
  };

  return (
    <section
      aria-label="Our Treatments"
      className={styles.stripSection}
    >
      <div className="max-w-[var(--content-max)] mx-auto">
        {/* Compact Strip Heading & Controls */}
        <div className="flex items-center justify-between gap-4 mb-3">
          <div className="flex items-baseline gap-3 flex-wrap">
            <Link
              href="/treatments"
              className="font-secondary text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#056839] hover:text-[#8F692D] transition-colors"
            >
              OUR TREATMENTS
            </Link>
            <Link
              href="/treatments"
              className="font-secondary text-[11.5px] sm:text-xs font-medium text-[#8F692D] hover:text-[#056839] transition-colors"
            >
              Explore All →
            </Link>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => handleManualStep("prev")}
              aria-label="Scroll treatments left"
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-[#056839]/25 bg-white/80 text-[#056839] hover:bg-[#056839] hover:text-white hover:border-[#056839] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#056839]"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => handleManualStep("next")}
              aria-label="Scroll treatments right"
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-[#056839]/25 bg-white/80 text-[#056839] hover:bg-[#056839] hover:text-white hover:border-[#056839] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#056839]"
            >
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Continuous Infinite Horizontal Strip */}
        <div
          ref={scrollerRef}
          onMouseEnter={handlePointerEnter}
          onMouseLeave={handlePointerLeave}
          onFocusCapture={handlePointerEnter}
          onBlurCapture={handlePointerLeave}
          onTouchStart={handlePointerEnter}
          onTouchEnd={() => pauseTemporarily(1100)}
          className={styles.scroller}
        >
          {/* Primary Accessible 28-Item Track */}
          <div className={styles.trackGroup}>
            {TREATMENT_CATEGORY_STRIP_ITEMS.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className={`group ${styles.itemCard} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#056839] rounded-lg`}
              >
                <div className={styles.avatarRing}>
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 767px) 72px, (max-width: 1023px) 86px, 96px"
                    className="object-cover"
                    style={{ objectPosition: item.imagePosition ?? "50% 50%" }}
                  />
                </div>
                <span className="mt-2 text-center font-secondary text-[11px] sm:text-[11.5px] md:text-[12px] leading-[1.3] font-medium text-[#1C3A29] group-hover:text-[#056839] transition-colors line-clamp-2">
                  {item.name}
                </span>
              </Link>
            ))}
          </div>

          {/* Visual Duplicate Track for Seamless Infinite Loop */}
          <div className={styles.trackGroup} aria-hidden="true">
            {TREATMENT_CATEGORY_STRIP_ITEMS.map((item) => (
              <Link
                key={`dup-${item.id}`}
                href={item.href}
                tabIndex={-1}
                className={`group ${styles.itemCard}`}
              >
                <div className={styles.avatarRing}>
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes="(max-width: 767px) 72px, (max-width: 1023px) 86px, 96px"
                    className="object-cover"
                    style={{ objectPosition: item.imagePosition ?? "50% 50%" }}
                  />
                </div>
                <span className="mt-2 text-center font-secondary text-[11px] sm:text-[11.5px] md:text-[12px] leading-[1.3] font-medium text-[#1C3A29] group-hover:text-[#056839] transition-colors line-clamp-2">
                  {item.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
