"use client";

import Image from "next/image";
import Section from "../ui/Section";
import Heading from "../ui/Heading";
import AppointmentForm from "../forms/AppointmentForm";

export default function ConsultationCTA() {
  return (
    <Section className="relative min-h-[82svh] flex items-center justify-center !pt-24 !pb-16 md:!py-24 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image 
          src="/images/12_treatment_room_mockup.png" 
          alt="Peaceful authentic Kerala Ayurveda interior" 
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
      </div>

      <div className="relative z-10 w-full max-w-[var(--content-max)] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
        
        <div className="flex flex-col justify-center text-warm">
          <Heading level={2} className="mb-4 max-w-[540px]">Begin Your Healing Journey.</Heading>
          <p className="type-body-large max-w-[460px] mb-7 text-warm/90">
            Speak with our care team to understand the right next step for you.
          </p>

          <div className="flex flex-wrap gap-3 mb-10">
            <a 
              href="tel:+919448039840" 
              className="inline-flex items-center justify-center rounded-full font-secondary text-[0.9375rem] font-medium px-6 h-11 bg-primary text-warm hover:bg-white hover:text-primary transition-colors"
            >
              Book a Consultation
            </a>
            <a 
              href="https://wa.me/919448039840?text=Hello%20Appunni%20Vaidyar%20Parvathy%2C%20I%20would%20like%20to%20book%20an%20Ayurvedic%20consultation." 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full font-secondary text-[0.9375rem] font-medium px-6 h-11 border border-warm text-warm hover:bg-warm hover:text-black transition-colors"
            >
              Chat on WhatsApp
            </a>
          </div>

          <div className="space-y-6 pt-8 border-t border-warm/20">
            <div>
              <h4 className="type-label mb-2.5 text-warm/70">Telephone Directory</h4>
              <div className="flex flex-col gap-1.5 font-secondary text-[0.975rem] md:text-[1.05rem] leading-relaxed">
                <a href="tel:+919448039840" className="hover:opacity-70 transition-opacity block">+91 94480 39840 (Primary & WhatsApp)</a>
                <a href="tel:+919341310462" className="hover:opacity-70 transition-opacity block">+91 93413 10462</a>
                <a href="tel:+917094417500" className="hover:opacity-70 transition-opacity block">+91 70944 17500</a>
              </div>
            </div>
            
            <div>
              <h4 className="type-label mb-2.5 text-warm/70">Clinic Address</h4>
              <a 
                href="https://maps.app.goo.gl/nhqMWwuahcfDHihF9?g_st=iw"
                target="_blank"
                rel="noopener noreferrer"
                className="block font-secondary text-[0.975rem] md:text-[1.05rem] leading-relaxed max-w-sm hover:text-warm/80 transition-colors"
              >
                No. 251, Sri Sai Nivas, Ground Floor, 1st Main Road, Vidyanagara, T. Dasarahalli, Bangalore, Karnataka 560057, India
              </a>
            </div>
          </div>
        </div>

        <div className="bg-warm rounded-2xl p-6 md:p-8 shadow-xl">
          <Heading level={4} className="mb-1.5">Request an Appointment</Heading>
          <p className="type-body text-black/65 mb-6">
            Please provide your details below and our team will contact you to confirm a suitable time.
          </p>
          <AppointmentForm />
        </div>

      </div>
    </Section>
  );
}
