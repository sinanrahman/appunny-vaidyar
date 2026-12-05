"use client";

import Image from "next/image";
import Section from "../ui/Section";
import Heading from "../ui/Heading";
import Button from "../ui/Button";

// Hidden stats until actual data is provided by the client
const stats = [
  { label: "YEARS OF TRADITION", value: "" },
  { label: "PATIENTS CARED FOR", value: "" },
  { label: "THERAPIES OFFERED", value: "" },
  { label: "COMMUNITIES / REGIONS SERVED", value: "" },
];

export default function Heritage() {
  const hasStats = stats.some(stat => stat.value.trim() !== "");

  return (
    <Section dark className="relative overflow-hidden">
      <div className="relative z-10 max-w-[var(--content-max)] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        
        {/* Signboard Visual */}
        <div className="lg:col-span-5 relative w-full max-w-[460px] mx-auto lg:mx-0 aspect-[4/3] lg:aspect-[5/4] overflow-hidden rounded-2xl opacity-95">
          <Image src="/images/09_signboard_mockup.png" alt="Heritage Concept" fill sizes="(max-width: 768px) 100vw, 460px" className="object-cover" />
        </div>

        <div className="lg:col-span-7">
          <Heading level={2} className="mb-6 text-warm">
            <span className="block">Wisdom Passed Down.</span>
            <span className="block">Care Made Personal.</span>
          </Heading>
          
          <div className="space-y-5 type-body text-warm/80 max-w-[540px] mb-10">
            <p>
              <strong>Our Vision:</strong> To become a trusted Ayurvedic wellness destination that preserves traditional healing wisdom while inspiring healthier, more balanced lives for generations to come.
            </p>
            <p>
              <strong>Our Mission:</strong> To provide authentic, personalized Ayurvedic care through traditional Panchakarma therapies, natural healing practices, and compassionate patient care - while staying true to the knowledge and values passed down through generations.
            </p>
          </div>
          
          <div className="pt-8 border-t border-warm/20 flex flex-col sm:flex-row gap-6 items-start sm:items-center">
            {/* Reserved Practitioner Portrait Placeholder */}
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden bg-warm/10 flex items-center justify-center flex-shrink-0">
              <span className="font-secondary text-warm/40 text-[10px] text-center px-3 uppercase tracking-widest leading-relaxed">
                Portrait Reserved
              </span>
            </div>
            <div>
              <h3 className="type-subtitle text-warm mb-1">Prem Kumar P V</h3>
              <p className="type-label text-warm/70 mb-4">Parambara Vaidyar</p>
              <Button href="/practitioner" variant="outline" size="md" className="border-warm text-warm hover:bg-warm hover:text-black">
                Read Practitioner Profile
              </Button>
            </div>
          </div>
        </div>
      </div>

      {hasStats && (
        <div className="relative z-10 max-w-[var(--content-max)] mx-auto mt-16 pt-10 border-t border-warm/20 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            stat.value && (
              <div key={i} className="flex flex-col gap-1.5">
                <span className="font-primary text-4xl md:text-5xl text-warm">{stat.value}</span>
                <span className="font-secondary text-xs md:text-sm uppercase tracking-widest text-warm/60">
                  {stat.label}
                </span>
              </div>
            )
          ))}
        </div>
      )}
    </Section>
  );
}
