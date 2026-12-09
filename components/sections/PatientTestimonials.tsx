"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type TouchEvent,
} from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, MapPin, Star } from "lucide-react";
import {
  GOOGLE_REVIEWS_PROFILE_URL,
  SAMPLE_PREVIEW_TESTIMONIALS,
  VERIFIED_TESTIMONIALS,
  mapGooglePlaceReviews,
  type GooglePlaceReviewPayload,
  type PatientTestimonial,
} from "@/lib/testimonials";
import { cn } from "@/lib/utils";
import styles from "./PatientTestimonials.module.css";

interface PatientTestimonialsProps {
  testimonials?: readonly PatientTestimonial[];
  /**
   * Optional raw Google Places API v1 reviews array for dynamic replacement
   * of the development preview cards.
   */
  googlePlaceReviews?: readonly GooglePlaceReviewPayload[];
}

function getVisibleCardsCount(): number {
  if (typeof window === "undefined") return 1;
  if (window.innerWidth >= 1024) return 3;
  if (window.innerWidth >= 768) return 2;
  return 1;
}

export default function PatientTestimonials({
  testimonials,
  googlePlaceReviews,
}: PatientTestimonialsProps) {
  const mappedPlaceReviews =
    googlePlaceReviews && googlePlaceReviews.length > 0
      ? mapGooglePlaceReviews(googlePlaceReviews)
      : [];

  const liveTestimonials =
    testimonials && testimonials.length > 0
      ? testimonials
      : mappedPlaceReviews.length > 0
      ? mappedPlaceReviews
      : VERIFIED_TESTIMONIALS;

  const isShowingSamplePreview = liveTestimonials.length === 0;
  const activeList = isShowingSamplePreview
    ? SAMPLE_PREVIEW_TESTIMONIALS
    : liveTestimonials;

  const [visibleCount, setVisibleCount] = useState(1);
  const [slideIndex, setSlideIndex] = useState(0);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const syncViewport = () => {
      setVisibleCount(getVisibleCardsCount());
    };
    syncViewport();
    window.addEventListener("resize", syncViewport);
    return () => window.removeEventListener("resize", syncViewport);
  }, []);

  const maxIndex = Math.max(0, activeList.length - visibleCount);
  const safeSlideIndex = Math.min(slideIndex, maxIndex);

  const navigateSlide = (direction: "prev" | "next") => {
    if (maxIndex <= 0) return;
    setSlideIndex((prev) => {
      const current = Math.min(prev, maxIndex);
      if (direction === "next") {
        return current >= maxIndex ? 0 : current + 1;
      }
      return current <= 0 ? maxIndex : current - 1;
    });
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

  const trackStyle = {
    "--slide-index": safeSlideIndex,
  } as CSSProperties;

  return (
    <section
      aria-labelledby="patient-testimonials-heading"
      className={styles.section}
    >
      <div className="max-w-[var(--content-max)] mx-auto">
        {/* Centered Compact Section Header */}
        <div className="max-w-[560px] mx-auto text-center mb-8 md:mb-10">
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

        {/* Multi-Card Responsive Carousel (3 Desktop / 2 Tablet / 1 Mobile) */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Patient Testimonials"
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
            disabled={maxIndex <= 0}
            aria-label="Previous testimonials"
            className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full border border-[#056839]/30 bg-[#FCFBF7] text-[#056839] hover:bg-[#056839] hover:text-white hover:border-[#056839] disabled:opacity-35 disabled:cursor-not-allowed flex items-center justify-center shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#056839] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F3E8]"
          >
            <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
          </button>

          <div className={styles.carouselViewport} aria-live="polite">
            <div className={styles.carouselTrack} style={trackStyle}>
              {activeList.map((review) => {
                const showVerifiedStars =
                  !review.isSamplePreview &&
                  typeof review.rating === "number" &&
                  review.rating > 0;

                return (
                  <article
                    key={review.id}
                    className={cn(
                      styles.cardSurface,
                      "rounded-xl bg-[#FCFBF7] border border-[#056839]/12 px-5 py-5 sm:px-6 sm:py-6 shadow-[0_2px_10px_rgba(5,104,57,0.03)] hover:border-[#056839]/25 hover:shadow-[0_6px_18px_rgba(5,104,57,0.05)] transition-all duration-200"
                    )}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span
                          aria-hidden="true"
                          className="font-primary text-3xl leading-none text-[#669C45]/55 select-none"
                        >
                          &ldquo;
                        </span>

                        {showVerifiedStars ? (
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
                        ) : review.isSamplePreview ? (
                          <span className="inline-flex items-center rounded-full bg-[#F5F3E8] border border-[#8F692D]/25 px-2.5 py-0.5 font-secondary text-[10px] uppercase tracking-[0.08em] font-medium text-[#8F692D]">
                            Sample Preview
                          </span>
                        ) : null}
                      </div>

                      <p className="font-secondary text-[0.9125rem] leading-[1.6] text-[#24362B]/85 mb-5 whitespace-pre-line">
                        {review.reviewText}
                      </p>
                    </div>

                    <div className="pt-3.5 border-t border-[#056839]/10 flex items-end justify-between gap-3">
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

                          {(review.location || review.reviewDate) && (
                            <p className="flex items-center gap-1 truncate font-secondary text-[11px] text-[#24362B]/65">
                              {review.location && (
                                <MapPin
                                  className="w-3 h-3 text-[#8F692D] shrink-0"
                                  aria-hidden="true"
                                />
                              )}
                              <span className="truncate">
                                {[review.location, review.reviewDate]
                                  .filter(Boolean)
                                  .join(" · ")}
                              </span>
                            </p>
                          )}
                        </div>
                      </div>

                      <span className="font-secondary text-[10px] uppercase tracking-[0.06em] font-semibold text-[#8F692D] shrink-0">
                        {review.source ?? "Google Reviews"}
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigateSlide("next")}
            disabled={maxIndex <= 0}
            aria-label="Next testimonials"
            className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full border border-[#056839]/30 bg-[#FCFBF7] text-[#056839] hover:bg-[#056839] hover:text-white hover:border-[#056839] disabled:opacity-35 disabled:cursor-not-allowed flex items-center justify-center shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#056839] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F3E8]"
          >
            <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Subtle Sample Preview Notice (only shown until live Google Reviews are supplied) */}
        {isShowingSamplePreview && (
          <p className="mt-4 text-center font-secondary text-[11.5px] text-[#24362B]/55 max-w-[540px] mx-auto">
            Sample content shown for layout preview. Authentic reviews and star ratings appear from our Google Business Profile once connected.
          </p>
        )}

        {/* Google Reviews CTA */}
        <div className="mt-6 md:mt-7 flex justify-center">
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
