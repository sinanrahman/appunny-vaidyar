import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, Check, MessageCircle } from "lucide-react";
import {
  TREATMENTS,
  getTreatmentBySlug,
  getTreatmentWhatsAppUrl,
} from "@/lib/treatments";
import {
  ALL_CATALOGUE_TREATMENTS,
  getCatalogueTreatmentBySlug,
} from "@/lib/treatments-catalogue";

export function generateStaticParams() {
  const coreSlugs = TREATMENTS.filter(
    (treatment) => treatment.hasDetailPage !== false
  ).map((treatment) => ({ slug: treatment.slug }));
  const catalogueSlugs = ALL_CATALOGUE_TREATMENTS.map((treatment) => ({
    slug: treatment.slug,
  }));
  return [...coreSlugs, ...catalogueSlugs];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const coreTreatment = getTreatmentBySlug(slug);
  if (coreTreatment) {
    return {
      title: `${coreTreatment.title} | Appunni Vaidyar Parvathy`,
      description: coreTreatment.shortDescription,
    };
  }

  const catalogueTreatment = getCatalogueTreatmentBySlug(slug);
  if (catalogueTreatment) {
    return {
      title: `${catalogueTreatment.title} | Appunni Vaidyar Parvathy`,
      description:
        catalogueTreatment.description ??
        `${catalogueTreatment.title} at Appunni Vaidyar Parvathy.`,
    };
  }

  return {
    title: "Treatment Not Found | Appunni Vaidyar Parvathy",
  };
}

export default async function TreatmentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const matchedCore = TREATMENTS.find((item) => item.slug === slug);
  if (matchedCore && matchedCore.hasDetailPage === false) {
    redirect("/treatments");
  }

  const coreTreatment = getTreatmentBySlug(slug);

  if (coreTreatment) {
    const whatsappUrl = getTreatmentWhatsAppUrl(coreTreatment.title);

    return (
      <div className="bg-warm min-h-screen pt-[92px] md:pt-[108px] pb-14 md:pb-20 px-[var(--page-gutter)]">
        <div className="max-w-[var(--content-max)] mx-auto">
          <div className="mb-6 md:mb-8">
            <Link
              href="/treatments"
              className="inline-flex items-center gap-2 font-secondary text-sm font-medium text-[#056839] hover:text-[#8F692D] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to All Treatments</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Treatment Image */}
            <div className="lg:col-span-5">
              <div className="relative w-full aspect-[4/3] overflow-hidden rounded-2xl bg-[#EAE5D3] border border-[#056839]/12 shadow-[0_8px_24px_rgba(5,104,57,0.05)]">
                <Image
                  src={coreTreatment.image}
                  alt={coreTreatment.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1023px) 100vw, 42vw"
                  className="object-cover"
                  style={{
                    objectPosition: coreTreatment.imagePosition ?? "50% 50%",
                  }}
                />
              </div>
            </div>

            {/* Treatment Content */}
            <div className="lg:col-span-7 flex flex-col">
              <div className="flex items-center gap-2 mb-2.5">
                <span className="w-5 h-[1.5px] bg-[#8F692D]" aria-hidden="true" />
                <span className="font-secondary text-[11px] uppercase tracking-[0.12em] font-semibold text-[#8F692D]">
                  Appunni Vaidyar Parvathy
                </span>
              </div>

              <h1 className="font-primary text-[clamp(1.75rem,3.1vw,2.65rem)] leading-[1.08] tracking-[-0.025em] font-medium text-[#056839] mb-4 text-balance">
                {coreTreatment.title}
              </h1>

              {/* Treatment Overview */}
              <div className="mb-5 pb-5 border-b border-[#056839]/12">
                <h2 className="font-secondary text-[11px] uppercase tracking-[0.12em] font-semibold text-[#8F692D] mb-1.5">
                  Treatment Overview
                </h2>
                <p className="font-primary text-[clamp(1rem,1.2vw,1.15rem)] leading-[1.45] text-[#1C3A29]">
                  {coreTreatment.overview}
                </p>
              </div>

              {/* Detailed Description */}
              <div className="mb-6">
                <h2 className="font-secondary text-[11px] uppercase tracking-[0.12em] font-semibold text-[#8F692D] mb-2">
                  Detailed Description
                </h2>
                <p className="font-secondary text-[0.95rem] md:text-[1rem] leading-[1.65] text-[#24362B]/85 text-pretty">
                  {coreTreatment.detailedDescription}
                </p>
              </div>

              {/* Verified Relevant Information */}
              <div className="mb-7 rounded-xl bg-white/85 border border-[#056839]/12 p-5">
                <h2 className="font-secondary text-[11px] uppercase tracking-[0.12em] font-semibold text-[#056839] mb-3">
                  Key Care Highlights
                </h2>
                <ul className="space-y-2.5">
                  {coreTreatment.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 font-secondary text-[0.9rem] leading-[1.5] text-[#24362B]/85"
                    >
                      <span className="mt-0.5 w-4 h-4 rounded-full bg-[#669C45]/15 text-[#056839] flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3" aria-hidden="true" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Primary WhatsApp Booking & Secondary Consultation Link */}
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full font-secondary text-[0.9375rem] font-medium px-6 h-11 bg-[#056839] text-white hover:bg-[#04502C] transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#056839] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F3E8]"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Book via WhatsApp</span>
                </a>

                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full font-secondary text-[0.9375rem] font-medium px-6 h-11 border border-[#056839] text-[#056839] hover:bg-[#056839] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#056839] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F3E8]"
                >
                  Book a Consultation
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const treatment = getCatalogueTreatmentBySlug(slug);
  if (!treatment) {
    notFound();
  }

  const whatsappUrl = getTreatmentWhatsAppUrl(treatment.title);
  const sectionLabel =
    treatment.section === "programs"
      ? "Ayurvedic Treatment Program"
      : treatment.category ?? "Specialised Therapy";

  return (
    <div className="bg-[#F7F6ED] min-h-screen pt-[92px] md:pt-[108px] pb-14 md:pb-20 px-[var(--page-gutter)]">
      <div className="max-w-[820px] mx-auto">
        <div className="mb-6">
          <Link
            href="/treatments"
            className="inline-flex items-center gap-2 font-secondary text-sm font-medium text-[#056839] hover:text-[#8F692D] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to All Treatments</span>
          </Link>
        </div>

        <article className="rounded-xl bg-white border border-[#056839]/14 p-5 sm:p-7 md:p-8 shadow-[0_2px_10px_rgba(5,104,57,0.04)]">
          {treatment.image && (
            <div className="relative w-full aspect-[16/9] overflow-hidden rounded-lg bg-[#EAE5D3] mb-6">
              <Image
                src={treatment.image}
                alt={treatment.imageAlt ?? treatment.title}
                fill
                priority
                sizes="(max-width: 820px) 100vw, 760px"
                className="object-cover"
                style={{ objectPosition: treatment.imagePosition ?? "50% 50%" }}
              />
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 mb-2.5">
            <span className="font-secondary text-[11px] uppercase tracking-[0.12em] font-semibold text-[#8F692D]">
              {sectionLabel}
            </span>
            {treatment.duration && (
              <span className="inline-flex items-center rounded-full bg-[#F7F6ED] border border-[#8F692D]/25 px-3 py-0.5 font-secondary text-xs font-semibold text-[#8F692D]">
                Duration: {treatment.duration}
              </span>
            )}
          </div>

          <h1 className="font-primary text-[clamp(1.65rem,3vw,2.35rem)] leading-[1.12] tracking-[-0.02em] font-medium text-[#056839] mb-4">
            {treatment.title}
          </h1>

          {treatment.description && (
            <div className="mb-6 pb-5 border-b border-[#056839]/10">
              <h2 className="font-secondary text-[11px] uppercase tracking-[0.12em] font-semibold text-[#8F692D] mb-1.5">
                Description
              </h2>
              <p className="font-secondary text-[0.95rem] md:text-[1rem] leading-[1.62] text-[#24362B]/85">
                {treatment.description}
              </p>
            </div>
          )}

          {treatment.procedures && treatment.procedures.length > 0 && (
            <div className="mb-6">
              <h2 className="font-secondary text-[11px] uppercase tracking-[0.12em] font-semibold text-[#056839] mb-3">
                Associated Procedures
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {treatment.procedures.map((procedure) => (
                  <li
                    key={procedure}
                    className="rounded-lg bg-[#F7F6ED] border border-[#056839]/10 px-3.5 py-2 font-secondary text-[0.9rem] text-[#1C3A29]"
                  >
                    {procedure}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="pt-4 border-t border-[#056839]/10 flex flex-wrap items-center gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full font-secondary text-[0.9375rem] font-medium px-6 h-11 bg-[#056839] text-white hover:bg-[#04502C] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#056839] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Book via WhatsApp</span>
            </a>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full font-secondary text-[0.9375rem] font-medium px-5 h-11 border border-[#056839] text-[#056839] hover:bg-[#056839] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#056839] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
            >
              Book a Consultation
            </Link>
          </div>
        </article>
      </div>
    </div>
  );
}
