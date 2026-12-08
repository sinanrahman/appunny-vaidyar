"use client";

import { useState } from "react";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import FaqAccordion from "@/components/ui/FaqAccordion";
import { FAQ_CATEGORIES, FAQS, type FaqCategoryId } from "@/lib/faq";
import { CLINIC_WHATSAPP_NUMBER } from "@/lib/treatments";
import { cn } from "@/lib/utils";

type FilterValue = "all" | FaqCategoryId;

export default function FaqPageContent() {
  const [selectedCategory, setSelectedCategory] = useState<FilterValue>("all");

  const visibleCategories =
    selectedCategory === "all"
      ? FAQ_CATEGORIES
      : FAQ_CATEGORIES.filter((category) => category.id === selectedCategory);

  const whatsappUrl = `https://wa.me/${CLINIC_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hello Appunni Vaidyar Parvathy, I have a question regarding your Ayurvedic consultations and treatments."
  )}`;

  return (
    <div className="bg-[#F5F3E8] min-h-screen pt-[104px] md:pt-[122px] pb-16 md:pb-24 px-[var(--page-gutter)]">
      <div className="max-w-[960px] mx-auto">
        {/* FAQ Hero Section */}
        <header className="text-center max-w-[680px] mx-auto pb-8 md:pb-10 mb-8 md:mb-10 border-b border-[#056839]/12">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-5 h-[1.5px] bg-[#8F692D]" aria-hidden="true" />
            <span className="font-secondary text-[11px] uppercase tracking-[0.12em] font-semibold text-[#8F692D]">
              Patient Guide
            </span>
            <span className="w-5 h-[1.5px] bg-[#8F692D]" aria-hidden="true" />
          </div>

          <h1 className="font-primary text-[clamp(1.9rem,3.6vw,2.9rem)] leading-[1.06] tracking-[-0.025em] font-medium text-[#056839] mb-3 text-balance">
            Frequently Asked Questions
          </h1>

          <p className="font-secondary text-[clamp(0.95rem,1.1vw,1.0625rem)] leading-[1.6] text-[#24362B]/80 text-pretty">
            Everything you need to know about your Ayurvedic wellness journey.
          </p>
        </header>

        {/* Category Filter Tabs */}
        <div
          role="group"
          aria-label="Filter questions by topic"
          className="flex flex-wrap items-center justify-center gap-2 mb-10"
        >
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            aria-pressed={selectedCategory === "all"}
            className={cn(
              "h-9 px-4 rounded-full font-secondary text-[0.8125rem] font-medium border transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#056839] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F3E8]",
              selectedCategory === "all"
                ? "bg-[#056839] border-[#056839] text-white"
                : "bg-white/80 border-[#056839]/20 text-[#056839] hover:border-[#056839]/45 hover:bg-white"
            )}
          >
            All Questions
          </button>

          {FAQ_CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setSelectedCategory(category.id)}
                aria-pressed={isSelected}
                className={cn(
                  "h-9 px-4 rounded-full font-secondary text-[0.8125rem] font-medium border transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#056839] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F3E8]",
                  isSelected
                    ? "bg-[#056839] border-[#056839] text-white"
                    : "bg-white/80 border-[#056839]/20 text-[#056839] hover:border-[#056839]/45 hover:bg-white"
                )}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Grouped FAQ Accordion Sections */}
        <div className="space-y-10 md:space-y-12">
          {visibleCategories.map((category) => {
            const items = FAQS.filter((item) => item.category === category.id);
            return (
              <section
                key={category.id}
                aria-labelledby={`faq-cat-${category.id}`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <h2
                    id={`faq-cat-${category.id}`}
                    className="font-primary text-[clamp(1.25rem,2vw,1.6rem)] leading-[1.2] tracking-[-0.02em] font-medium text-[#056839]"
                  >
                    {category.label}
                  </h2>
                  <span
                    className="h-px flex-1 bg-[#8F692D]/20"
                    aria-hidden="true"
                  />
                </div>

                <FaqAccordion
                  items={items}
                  allowMultiple
                  defaultOpenId={
                    selectedCategory !== "all" || category.id === "general"
                      ? items[0]?.id ?? null
                      : null
                  }
                />
              </section>
            );
          })}
        </div>

        {/* Supportive Consultation Callout */}
        <aside className="mt-12 md:mt-16 rounded-2xl bg-white border border-[#056839]/14 p-6 sm:p-8 shadow-[0_6px_24px_rgba(5,104,57,0.04)] flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-[540px]">
            <p className="font-secondary text-[11px] uppercase tracking-[0.12em] font-semibold text-[#8F692D] mb-1.5">
              Personal Guidance
            </p>
            <h2 className="font-primary text-[clamp(1.25rem,2vw,1.6rem)] leading-[1.2] font-medium text-[#056839] mb-1.5">
              Still have questions about your care?
            </h2>
            <p className="font-secondary text-[0.9375rem] leading-[1.6] text-[#24362B]/80">
              Speak directly with our care team in Vidyanagara, T. Dasarahalli, or send us a message to schedule a personal consultation.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full font-secondary text-[0.9rem] font-medium px-5 h-11 bg-[#056839] text-white hover:bg-[#04502C] transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#056839] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full font-secondary text-[0.9rem] font-medium px-5 h-11 border border-[#056839] text-[#056839] hover:bg-[#056839] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#056839] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
            >
              Contact Us
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
