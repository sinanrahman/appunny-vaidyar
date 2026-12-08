import Link from "next/link";
import FaqAccordion from "@/components/ui/FaqAccordion";
import { HOME_FAQS } from "@/lib/faq";

export default function FaqPreview() {
  return (
    <section
      aria-labelledby="home-faq-heading"
      className="bg-[#F5F3E8] border-t border-[#056839]/10 py-14 sm:py-16 md:py-20 px-[var(--page-gutter)]"
    >
      <div className="max-w-[920px] mx-auto">
        <div className="text-center max-w-[600px] mx-auto mb-8 md:mb-10">
          <div className="inline-flex items-center gap-2 mb-2.5">
            <span className="w-5 h-[1.5px] bg-[#8F692D]" aria-hidden="true" />
            <span className="font-secondary text-[11px] uppercase tracking-[0.12em] font-semibold text-[#8F692D]">
              Patient Questions
            </span>
            <span className="w-5 h-[1.5px] bg-[#8F692D]" aria-hidden="true" />
          </div>

          <h2
            id="home-faq-heading"
            className="font-primary text-[clamp(1.65rem,2.85vw,2.5rem)] leading-[1.08] tracking-[-0.025em] font-medium text-[#056839] mb-2.5 text-balance"
          >
            Frequently Asked Questions
          </h2>

          <p className="font-secondary text-[clamp(0.925rem,1vw,1rem)] leading-[1.55] text-[#24362B]/80 text-pretty">
            Find answers to common questions about our Ayurvedic treatments and services.
          </p>
        </div>

        <FaqAccordion items={HOME_FAQS} defaultOpenId={HOME_FAQS[0]?.id ?? null} />

        <div className="mt-8 flex justify-center">
          <Link
            href="/faq"
            className="group inline-flex items-center gap-1.5 h-10 px-5 rounded-lg border border-[#056839]/35 bg-white/80 text-[#056839] font-secondary text-[0.84rem] font-medium tracking-[0.01em] hover:bg-[#056839] hover:text-white hover:border-[#056839] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#056839] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F3E8]"
          >
            <span>View All FAQs</span>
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
