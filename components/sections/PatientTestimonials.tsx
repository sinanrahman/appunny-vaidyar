"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import {
  GOOGLE_REVIEWS_PROFILE_URL,
  TEMPORARY_TESTIMONIAL_NOTICES,
  VERIFIED_TESTIMONIALS,
  type PatientTestimonial,
  type TemporaryNoticeSlide,
} from "@/lib/testimonials";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";
import styles from "./PatientTestimonials.module.css";

interface PatientTestimonialsProps {
  testimonials?: readonly PatientTestimonial[];
}

const TRANSITION_DURATION_MS = 480;

type SlideDirection = "next" | "prev";

export default function PatientTestimonials({
  testimonials,
}: PatientTestimonialsProps) {
  const reducedMotion = useReducedMotion();

  const verifiedList =
    testimonials && testimonials.length > 0
      ? testimonials
      : VERIFIED_TESTIMONIALS;
  const hasVerifiedReviews = verifiedList.length > 0;
  const totalSlides = hasVerifiedReviews
    ? verifiedList.length
    : TEMPORARY_TESTIMONIAL_NOTICES.length;

  const [activeIndex, setActiveIndex] = useState(0);
  const [exitingIndex, setExitingIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState<SlideDirection>("next");
  const [isTransitioning, setIsTransitioning] = useState(false);

  const transitionTimerRef = useRef<number | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    return () => {
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
      }
    };
  }, []);

  const safeActiveIndex = totalSlides > 0 ? activeIndex % totalSlides : 0;

  const navigateSlide = (dir: SlideDirection) => {
    if (totalSlides <= 1 || isTransitioning) return;

    const nextIndex =
      dir === "next"
        ? (safeActiveIndex + 1) % totalSlides
        : (safeActiveIndex - 1 + totalSlides) % totalSlides;

    if (reducedMotion) {
      setActiveIndex(nextIndex);
      setExitingIndex(null);
      setDirection(dir);
      return;
    }

    setDirection(dir);
    setExitingIndex(safeActiveIndex);
    setActiveIndex(nextIndex);
    setIsTransitioning(true);

    if (transitionTimerRef.current !== null) {
      window.clearTimeout(transitionTimerRef.current);
    }

    transitionTimerRef.current = window.setTimeout(() => {
      setExitingIndex(null);
      setIsTransitioning(false);
    }, TRANSITION_DURATION_MS);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      navigateSlide("next");
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      navigateSlide("prev");
    }
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    const touch = e.changedTouches[0];
    if (!start || !touch) return;

    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;

    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      navigateSlide(dx < 0 ? "next" : "prev");
    }
  };

  const renderSlideCard = (index: number) => {
    if (hasVerifiedReviews) {
      const review: PatientTestimonial = verifiedList[index];
      return (
        <article
          className={cn(
            styles.cardSurface,
            "rounded-xl bg-[#FCFBF7] border border-[#056839]/12 px-5 py-6 sm:px-7 sm:py-7 shadow-[0_2px_10px_rgba(5,104,57,0.03)]"
          )}
        >
          <div className="flex items-center justify-between gap-3 mb-3">
            <span
              aria-hidden="true"
              className="font-primary text-3xl leading-none text-[#669C45]/55 select-none"
            >
              &ldquo;
            </span>

            {typeof review.rating === "number" && (
              <div
                className="flex items-center gap-0.5"
                aria-label={`${review.rating} out of 5 stars`}
              >
                {[...Array(5)].map((_, starIdx) => (
                  <Star
                    key={starIdx}
                    className={cn(
                      "w-3.5 h-3.5",
                      starIdx < (review.rating ?? 0)
                        ? "fill-[#8F692D] text-[#8F692D]"
                        : "fill-[#8F692D]/15 text-[#8F692D]/15"
                    )}
                    aria-hidden="true"
                  />
                ))}
              </div>
            )}
          </div>

          <p className="font-secondary text-[0.9375rem] leading-[1.6] text-[#24362B]/85 mb-5 whitespace-pre-line">
            {review.reviewText}
          </p>

          <div className="pt-3.5 border-t border-[#056839]/10 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="relative w-9 h-9 rounded-full overflow-hidden bg-[#EAE5D3] border border-[#056839]/15 flex items-center justify-center shrink-0">
                {review.authorPhotoUrl ? (
                  <Image
                    src={review.authorPhotoUrl}
                    alt={review.authorName}
                    fill
                    sizes="36px"
                    className="object-cover"
                    unoptimized
                  />
                ) : (
                  <span className="font-primary text-sm font-medium text-[#056839]">
                    {review.authorName.charAt(0).toUpperCase()}
                  </span>
                )}
              </div>
              <div className="min-w-0">
                {review.authorProfileUrl ? (
                  <a
                    href={review.authorProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block truncate font-primary text-[0.925rem] font-medium text-[#056839] hover:underline"
                  >
                    {review.authorName}
                  </a>
                ) : (
                  <p className="truncate font-primary text-[0.925rem] font-medium text-[#056839]">
                    {review.authorName}
                  </p>
                )}
                {review.reviewDate && (
                  <p className="font-secondary text-[11px] text-[#24362B]/55">
                    {review.reviewDate}
                  </p>
                )}
              </div>
            </div>

            <span className="font-secondary text-[10.5px] uppercase tracking-[0.06em] font-medium text-[#8F692D] shrink-0">
              {review.source ?? "Google Review"}
            </span>
          </div>
        </article>
      );
    }

    const notice: TemporaryNoticeSlide = TEMPORARY_TESTIMONIAL_NOTICES[index];
    return (
      <article
        className={cn(
          styles.cardSurface,
          "rounded-xl bg-[#FCFBF7] border border-[#056839]/12 px-6 py-7 text-center shadow-[0_2px_10px_rgba(5,104,57,0.03)]"
        )}
      >
        <span
          aria-hidden="true"
          className="block font-primary text-3xl leading-none text-[#669C45]/55 mb-2 select-none"
        >
          &ldquo;
        </span>
        <p className="font-secondary text-[0.9375rem] leading-[1.6] text-[#24362B]/80">
          {notice.text}
        </p>
        {notice.caption && (
          <p className="mt-3 font-secondary text-[11px] uppercase tracking-[0.08em] font-medium text-[#8F692D]">
            {notice.caption}
          </p>
        )}
      </article>
    );
  };

  const enterClass =
    exitingIndex !== null
      ? direction === "next"
        ? styles.enterFromRight
        : styles.enterFromLeft
      : "";

  const exitClass =
    direction === "next" ? styles.exitToLeft : styles.exitToRight;

  return (
    <section
      aria-labelledby="patient-testimonials-heading"
      className={styles.section}
    >
      <div className="max-w-[var(--content-max)] mx-auto">
        {/* Centered Compact Section Header */}
        <div className="max-w-[540px] mx-auto text-center mb-8 md:mb-10">
          <div className="inline-flex items-center justify-center gap-2 mb-2">
            <span className="w-5 h-[1.5px] bg-[#8F692D]" aria-hidden="true" />
            <span className="font-secondary text-[11px] uppercase tracking-[0.14em] font-semibold text-[#8F692D]">
              TESTIMONIALS
            </span>
            <span className="w-5 h-[1.5px] bg-[#8F692D]" aria-hidden="true" />
          </div>

          <h2
            id="patient-testimonials-heading"
            className="font-primary text-[clamp(1.65rem,2.85vw,2.5rem)] leading-[1.08] tracking-[-0.025em] font-medium text-[#056839] mb-2"
          >
            What Our Patients Say
          </h2>

          <p className="font-secondary text-[clamp(0.925rem,1vw,1rem)] leading-[1.55] text-[#24362B]/80">
            Real experiences. Genuine care. Personal journeys.
          </p>
        </div>

        {/* Centered Testimonial Card with Vertically Centered Left & Right Arrows */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Testimonials"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className={cn(
            styles.carouselFrame,
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#056839]/40 focus-visible:rounded-2xl"
          )}
        >
          <button
            type="button"
            onClick={() => navigateSlide("prev")}
            disabled={totalSlides <= 1}
            aria-label="Previous testimonial"
            className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full border border-[#056839]/30 bg-[#FCFBF7] text-[#056839] hover:bg-[#056839] hover:text-white hover:border-[#056839] disabled:opacity-35 disabled:cursor-not-allowed flex items-center justify-center shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#056839] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F3E8]"
          >
            <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
          </button>

          <div className={styles.cardViewport} aria-live="polite">
            {exitingIndex !== null && (
              <div
                key={`exit-${exitingIndex}`}
                className={cn(styles.slideLayer, exitClass)}
                aria-hidden="true"
              >
                {renderSlideCard(exitingIndex)}
              </div>
            )}

            <div
              key={`active-${safeActiveIndex}-${direction}`}
              className={cn(styles.slideLayer, enterClass)}
            >
              {renderSlideCard(safeActiveIndex)}
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigateSlide("next")}
            disabled={totalSlides <= 1}
            aria-label="Next testimonial"
            className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full border border-[#056839]/30 bg-[#FCFBF7] text-[#056839] hover:bg-[#056839] hover:text-white hover:border-[#056839] disabled:opacity-35 disabled:cursor-not-allowed flex items-center justify-center shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#056839] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F3E8]"
          >
            <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Google Reviews CTA */}
        <div className="mt-7 md:mt-8 flex justify-center">
          <a
            href={GOOGLE_REVIEWS_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 h-10 px-5 rounded-full border border-[#056839]/35 bg-white/85 text-[#056839] font-secondary text-[0.875rem] font-medium hover:bg-[#056839] hover:text-white hover:border-[#056839] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#056839] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F3E8]"
          >
            <span>Read More Google Reviews</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            >
              →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
