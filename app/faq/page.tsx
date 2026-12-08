import type { Metadata } from "next";
import FaqPageContent from "@/components/sections/FaqPageContent";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | Appunni Vaidyar Parvathy",
  description:
    "Find answers to common questions about Ayurvedic consultations, Panchakarma therapies, herbal medicines, appointments, and visiting Appunni Vaidyar Parvathy in Bangalore.",
};

export default function FaqPage() {
  return <FaqPageContent />;
}
