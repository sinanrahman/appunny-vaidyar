"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Button from "../ui/Button";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";
import styles from "./Hero.module.css";

interface HeroSlide {
  src: string;
  alt: string;
  objectPosition: string;
}

const HERO_SLIDES: readonly HeroSlide[] = [
  {
    src: "/images/hero/hero-ayurvedic-herbs.png",
    alt: "Traditional Ayurvedic herbs, roots, and herbal powder in wooden bowls",
    objectPosition: "50% 52%",
  },
  {
    src: "/images/hero/hero-ayurvedic-oil-therapy.png",
    alt: "Warm golden Ayurvedic medicated oil pouring into a brass vessel beside a kizhi poultice",
    objectPosition: "50% 50%",
  },
  {
    src: "/images/hero/hero-herbal-preparations.png",
    alt: "Stone mortar and pestle with fresh medicinal leaves and herbal preparation",
    objectPosition: "52% 50%",
  },
];

const CAROUSEL_INTERVAL_MS = 4500;

function BotanicalSprigTopLeft({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 140"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M16 122C28 84 48 52 84 22"
        stroke="#056839"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeOpacity="0.28"
      />
      <path
        d="M42 74C24 68 18 52 24 38C38 42 48 56 42 74Z"
        fill="#669C45"
        fillOpacity="0.22"
      />
      <path
        d="M54 58C70 60 84 52 88 38C74 34 60 44 54 58Z"
        fill="#056839"
        fillOpacity="0.16"
      />
      <path
        d="M72 34C64 20 68 10 82 8C86 20 82 30 72 34Z"
        fill="#669C45"
        fillOpacity="0.26"
      />
      <circle cx="96" cy="18" r="3" fill="#8F692D" fillOpacity="0.38" />
      <circle cx="106" cy="30" r="2" fill="#669C45" fillOpacity="0.45" />
    </svg>
  );
}

function BotanicalSprigOval({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 140 160"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M24 138C46 106 76 74 114 34"
        stroke="#056839"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeOpacity="0.35"
      />
      <path
        d="M58 96C38 92 26 76 32 60C48 64 60 78 58 96Z"
        fill="#669C45"
        fillOpacity="0.32"
      />
      <path
        d="M76 76C94 80 112 72 118 56C100 50 84 60 76 76Z"
        fill="#056839"
        fillOpacity="0.22"
      />
      <path
        d="M94 56C82 40 84 24 98 16C108 28 106 44 94 56Z"
        fill="#669C45"
        fillOpacity="0.38"
      />
      <path
        d="M42 118C56 122 70 116 74 104C60 100 48 106 42 118Z"
        fill="#8F692D"
        fillOpacity="0.24"
      />
      <circle cx="122" cy="24" r="3.5" fill="#669C45" fillOpacity="0.5" />
      <circle cx="110" cy="14" r="2" fill="#8F692D" fillOpacity="0.45" />
    </svg>
  );
}

function CenterBridgeMotif({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 110 210"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      {/* Gentle curved botanical bridge line connecting text and oval */}
      <path
        d="M14 166C24 114 52 72 96 42"
        stroke="#8F692D"
        strokeWidth="1"
        strokeLinecap="round"
        strokeDasharray="2 5"
        strokeOpacity="0.34"
      />
      <path
        d="M34 148C48 112 68 86 98 66"
        stroke="#056839"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeOpacity="0.24"
      />
      {/* Delicate medicinal leaves */}
      <path
        d="M52 104C38 98 32 84 40 72C52 78 58 90 52 104Z"
        fill="#669C45"
        fillOpacity="0.18"
        stroke="#056839"
        strokeWidth="0.85"
        strokeOpacity="0.24"
      />
      <path
        d="M72 86C84 90 96 84 100 72C88 68 76 74 72 86Z"
        fill="#056839"
        fillOpacity="0.12"
      />
      <path
        d="M66 64C60 52 64 40 76 38C82 48 76 58 66 64Z"
        fill="#669C45"
        fillOpacity="0.22"
      />
      {/* Organic ring and accent dots */}
      <circle
        cx="26"
        cy="178"
        r="7"
        stroke="#669C45"
        strokeWidth="0.9"
        strokeOpacity="0.28"
      />
      <circle cx="26" cy="178" r="2.2" fill="#8F692D" fillOpacity="0.38" />
      <circle cx="44" cy="48" r="2" fill="#669C45" fillOpacity="0.38" />
    </svg>
  );
}

function RightBrandMotif({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 220 380"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      {/* Subtle holistic healing circular arcs */}
      <path
        d="M12 58C88 52 152 108 160 188C168 264 114 328 38 338"
        stroke="#8F692D"
        strokeWidth="1"
        strokeLinecap="round"
        strokeDasharray="3 6"
        strokeOpacity="0.32"
      />
      <path
        d="M36 92C96 96 136 140 138 196C140 248 102 292 48 302"
        stroke="#056839"
        strokeWidth="0.9"
        strokeLinecap="round"
        strokeOpacity="0.2"
      />

      {/* Thin-line medicinal botanical stem & leaves along upper-right */}
      <path
        d="M58 170C84 128 118 98 164 74"
        stroke="#056839"
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeOpacity="0.28"
      />
      <path
        d="M106 116C92 98 96 78 114 70C122 88 120 106 106 116Z"
        fill="#669C45"
        fillOpacity="0.16"
        stroke="#056839"
        strokeWidth="0.9"
        strokeOpacity="0.24"
      />
      <path
        d="M124 102C144 104 162 94 168 78C150 72 132 84 124 102Z"
        fill="#056839"
        fillOpacity="0.11"
        stroke="#056839"
        strokeWidth="0.9"
        strokeOpacity="0.22"
      />
      <path
        d="M148 84C144 66 154 52 170 50C174 66 164 80 148 84Z"
        fill="#669C45"
        fillOpacity="0.2"
      />

      {/* Minimal lotus/balance petal symmetry motif */}
      <path
        d="M158 188C172 176 190 176 202 188C190 200 172 200 158 188Z"
        stroke="#8F692D"
        strokeWidth="1"
        strokeOpacity="0.28"
      />
      <path
        d="M162 174C168 158 180 148 194 148C192 164 180 174 162 174Z"
        stroke="#669C45"
        strokeWidth="1"
        strokeOpacity="0.28"
      />
      <path
        d="M162 202C180 202 192 212 194 228C180 228 168 218 162 202Z"
        stroke="#669C45"
        strokeWidth="1"
        strokeOpacity="0.26"
      />

      {/* Minimal pestle & herbal vessel line-art accent at lower-right */}
      <g opacity="0.34">
        <path
          d="M84 268C96 292 126 296 142 276"
          stroke="#8F692D"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M114 278L136 244"
          stroke="#8F692D"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        <circle cx="139" cy="240" r="3" stroke="#8F692D" strokeWidth="1.1" />
      </g>

      {/* Delicate botanical accent dots */}
      <circle cx="182" cy="112" r="2.5" fill="#669C45" fillOpacity="0.42" />
      <circle cx="192" cy="124" r="1.75" fill="#8F692D" fillOpacity="0.4" />
      <circle cx="152" cy="288" r="2.5" fill="#056839" fillOpacity="0.25" />
      <circle cx="96" cy="316" r="2" fill="#8F692D" fillOpacity="0.35" />
    </svg>
  );
}

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, CAROUSEL_INTERVAL_MS);

    return () => window.clearTimeout(timer);
  }, [activeIndex, reducedMotion]);

  return (
    <section
      aria-label="Appunni Vaidyar Parvathy Introduction"
      className={styles.heroSection}
    >
      {/* Subtle warm textured backdrop */}
      <div className={styles.texturedBackdrop} aria-hidden="true" />
      <div className={styles.paperGrain} aria-hidden="true" />

      {/* Secondary minimal botanical motif on outer top-left */}
      <BotanicalSprigTopLeft
        className="pointer-events-none absolute top-20 left-2 md:left-6 w-20 md:w-28 h-auto z-[2] opacity-80"
      />

      <div className="relative z-10 w-full max-w-[var(--content-max)] mx-auto">
        <div className={styles.heroGrid}>
          {/* Left Column (~45%): Editorial Typography & CTAs */}
          <div className="flex flex-col items-start min-w-0">
            <h1 className={cn(styles.heroHeading, "mb-4 md:mb-5 max-w-[14ch]")}>
              <span className="block">Traditional Wisdom.</span>
              <span className="block">Personal Care.</span>
            </h1>

            <h2 className={cn(styles.supportingHeading, "mb-3 md:mb-4 max-w-[36ch]")}>
              Rooted in Ayurveda. Guided by generations of healing wisdom.
            </h2>

            <p className="font-secondary text-[clamp(0.9375rem,1.02vw,1.025rem)] leading-[1.6] text-[#24362B]/80 max-w-[48ch] mb-6 md:mb-7 text-pretty">
              Experience authentic Panchakarma therapies and personalized Ayurvedic care designed around your individual wellness journey.
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-6 md:mb-7 w-full sm:w-auto">
              <Button
                href="/contact"
                variant="primary"
                size="md"
                className="bg-[#056839] text-white hover:bg-[#04502C] px-6 h-11 text-[0.9375rem] shadow-sm"
              >
                Book a Consultation
              </Button>
              <Button
                href="/treatments"
                variant="outline"
                size="md"
                className="border-[#056839] text-[#056839] hover:bg-[#056839] hover:text-white px-6 h-11 text-[0.9375rem]"
              >
                Explore Treatments
              </Button>
            </div>

            <div className="flex items-center gap-2.5 pt-0.5">
              <span className="inline-flex items-center gap-1.5" aria-hidden="true">
                <span className="w-4 h-[1.5px] bg-[#8F692D]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#669C45]" />
              </span>
              <p className="font-secondary text-[0.84rem] sm:text-[0.875rem] tracking-[0.015em] font-medium text-[#72521F]">
                Traditional wisdom. Personal care. Lasting wellness.
              </p>
            </div>
          </div>

          {/* Right Visual Area (~55%): Oval Image Positioned Near Center + Connecting Botanical Elements */}
          <div className="flex justify-center md:justify-start md:pl-2 lg:pl-10 xl:pl-14">
            <div className={styles.ovalStage}>
              {/* Subtle center botanical bridge connecting text and oval */}
              <CenterBridgeMotif
                className={cn(styles.centerDecorBridge, "hidden lg:block")}
              />

              {/* Subtle Ayurvedic brand-inspired vector composition filling right-side space */}
              <RightBrandMotif
                className={cn(styles.rightDecorCluster, "hidden md:block")}
              />

              <div className={styles.ovalFrame}>
                {/* Soft organic halo & subtle earthy ring */}
                <div className={styles.ovalHalo} aria-hidden="true" />
                <div className={styles.ovalOutlineRing} aria-hidden="true" />

                {/* Minimal top-left accent dots */}
                <div
                  className="pointer-events-none absolute -top-3 left-6 z-[3] flex items-center gap-2"
                  aria-hidden="true"
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-[#669C45]/55" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8F692D]/50" />
                </div>

                {/* Minimal botanical leaf sprig anchored near bottom-right of oval */}
                <BotanicalSprigOval
                  className="pointer-events-none absolute -bottom-6 -right-7 sm:-right-9 w-24 sm:w-28 h-auto z-[3]"
                />

                {/* Fixed Vertical Oval Container */}
                <div
                  className={styles.ovalMask}
                  role="region"
                  aria-roledescription="carousel"
                  aria-label="Ayurvedic herbs, oil therapy, and herbal preparations"
                >
                  {HERO_SLIDES.map((slide, index) => {
                    const isActive = index === activeIndex;
                    return (
                      <div
                        key={slide.src}
                        className={cn(
                          styles.carouselSlide,
                          isActive && styles.carouselSlideActive
                        )}
                        aria-hidden={!isActive}
                      >
                        <Image
                          src={slide.src}
                          alt={slide.alt}
                          fill
                          priority
                          sizes="(max-width: 767px) 260px, (max-width: 1023px) 305px, 380px"
                          className="object-cover"
                          style={{ objectPosition: slide.objectPosition }}
                        />
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Subtle minimal botanical slide indicators */}
              <div
                className="mt-4 flex items-center justify-center gap-1 z-[3]"
                aria-label="Hero image slides"
              >
                {HERO_SLIDES.map((slide, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <button
                      key={slide.src}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      aria-label={`Show slide ${index + 1}: ${slide.alt}`}
                      aria-pressed={isActive}
                      className="p-1.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#056839] focus-visible:ring-offset-1 focus-visible:ring-offset-[#F5F3E8]"
                    >
                      <span
                        className={cn(
                          "block h-1.5 rounded-full transition-all duration-300",
                          isActive
                            ? "w-6 bg-[#056839]"
                            : "w-1.5 bg-[#8F692D]/40 hover:bg-[#669C45]/75"
                        )}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
