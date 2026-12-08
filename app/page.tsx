import TreatmentCategoryStrip from "@/components/sections/TreatmentCategoryStrip";
import Hero from "@/components/sections/Hero";
import StoryWrapper from "@/components/sections/StoryWrapper";
import BestTreatments from "@/components/sections/BestTreatments";
import Approach from "@/components/sections/Approach";

import Gallery from "@/components/sections/Gallery";
import GoogleTestimonials from "@/components/sections/GoogleTestimonials";
import PatientTestimonials from "@/components/sections/PatientTestimonials";

import JournalPreview from "@/components/sections/JournalPreview";
import FaqPreview from "@/components/sections/FaqPreview";

export default function Home() {
  return (
    <>
      <StoryWrapper>
        <Hero />
        <TreatmentCategoryStrip />
        <BestTreatments />
        <Approach />
      </StoryWrapper>

      <Gallery />
      <GoogleTestimonials />
      <PatientTestimonials />
      <JournalPreview />
      <FaqPreview />
    </>
  );
}
