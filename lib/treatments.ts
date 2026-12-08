export interface TreatmentItem {
  slug: string;
  title: string;
  shortDescription: string;
  overview: string;
  detailedDescription: string;
  highlights: readonly string[];
  image: string;
  imageAlt: string;
  imagePosition?: string;
  href?: string;
  ctaLabel?: string;
  hasDetailPage?: boolean;
}

export const CLINIC_WHATSAPP_NUMBER = "919448039840";

export const TREATMENTS: readonly TreatmentItem[] = [
  {
    slug: "panchakarma",
    title: "Panchakarma Treatments",
    shortDescription:
      "Authentic detoxification and purification therapies to restore balance.",
    overview:
      "Traditional Panchakarma therapies grounded in authentic Kerala Ayurvedic knowledge and practice, personalized around your individual constitution and way of life.",
    detailedDescription:
      "Authentic Ayurvedic care begins by understanding the individual as a whole—body, mind, and daily life. Our traditional Panchakarma therapies focus on authentic detoxification and purification practices guided by wisdom passed down through generations, helping restore natural rhythm and support lasting wellness.",
    highlights: [
      "Authentic detoxification and purification therapies to restore balance",
      "Grounded in traditional Ayurvedic knowledge and practice",
      "Personalized following an attentive consultation with our Parambara Vaidyar",
      "Compassionate follow-up guidance to support balance beyond the treatment room",
    ],
    image: "/images/panchakarma-treatment.png",
    imageAlt: "Traditional Kerala Ayurvedic Panchakarma wooden dhara table with brass oil vessel overlooking palm-lined backwaters",
    imagePosition: "55% 50%",
    href: "/treatments",
    ctaLabel: "View Treatments",
  },
  {
    slug: "herbal-medicines",
    title: "Herbal Medicines",
    shortDescription:
      "Natural preparations tailored to support your unique constitution.",
    overview:
      "Herbs, medicated oils, and traditional methods selected with care to support your unique Ayurvedic constitution (Prakriti).",
    detailedDescription:
      "Our herbal preparations draw from time-tested Ayurvedic practices using carefully selected herbs, oils, and natural methods. Every preparation is tailored after understanding your individual constitution and health concerns so care works in harmony with your body and daily routine.",
    highlights: [
      "Natural preparations tailored to support your unique constitution",
      "Herbs, oils, and traditional methods selected with care",
      "Guided by generations of traditional Kerala Ayurvedic wisdom",
      "Aligned with practical guidance suited to your daily well-being",
    ],
    image: "/images/herbal-medicines.jpg",
    imageAlt: "Ayurvedic practitioner grinding fresh herbs in a traditional stone mortar surrounded by roots, seeds, turmeric, and medicated oil bottles",
    imagePosition: "50% 45%",
    href: "/treatments",
    ctaLabel: "View Treatments",
    hasDetailPage: false,
  },
  {
    slug: "consultations",
    title: "Ayurvedic Consultations",
    shortDescription:
      "In-depth health assessment by our experienced Parambara Vaidyar.",
    overview:
      "Every healing journey begins with attentive listening and understanding the individual as a whole—body, mind, and daily life.",
    detailedDescription:
      "Rather than looking at isolated symptoms alone, an Ayurvedic consultation at Appunni Vaidyar Parvathy seeks the root of imbalance. Conducted by Parambara Vaidyar Prem Kumar P V, the assessment considers your constitution, digestion, sleep, stress, and daily routine to shape a personalized care plan.",
    highlights: [
      "In-depth health assessment by Parambara Vaidyar Prem Kumar P V",
      "Holistic evaluation of body, mind, and daily habits",
      "Individualized care plan combining therapies, herbs, and lifestyle guidance",
      "Compassionate ongoing follow-up to support sustainable balance",
    ],
    image: "/images/Treatments/swasthya-chikitsa.jpg",
    imageAlt: "Experienced Ayurvedic practitioner conducting a personal pulse consultation",
    imagePosition: "50% 35%",
    href: "/treatments",
    ctaLabel: "View Treatments",
  },
  {
    slug: "rejuvenation",
    title: "Wellness & Rejuvenation",
    shortDescription:
      "Therapies to renew vitality, relieve stress and promote longevity.",
    overview:
      "Natural healing practices designed to renew vitality, ease everyday stress, and support lasting well-being in a calm environment.",
    detailedDescription:
      "Designed for rest, restoration, and gentle renewal, our wellness and rejuvenation therapies bring together traditional Ayurvedic practices and peaceful care spaces. Each session supports natural balance, eases physical and mental fatigue, and nurtures long-term vitality.",
    highlights: [
      "Therapies to renew vitality, relieve stress, and promote longevity",
      "Calm, restorative Kerala Ayurvedic treatment environment",
      "Personalized guidance suited to your condition and way of life",
      "Rooted in authentic traditions passed down through generations",
    ],
    image: "/images/wellness-rejuvenation.png",
    imageAlt: "Serene sage-green Ayurvedic wellness and rejuvenation treatment space with warm wooden tray and botanical accents",
    imagePosition: "55% 50%",
    href: "/treatments",
    ctaLabel: "View Treatments",
  },
] as const;

export function getTreatmentBySlug(slug: string): TreatmentItem | undefined {
  return TREATMENTS.find(
    (item) => item.slug === slug && item.hasDetailPage !== false
  );
}

export function getTreatmentWhatsAppUrl(treatmentTitle: string): string {
  const message = `Hello Appunni Vaidyar Parvathy, I would like to know more about ${treatmentTitle} and book a consultation.`;
  return `https://wa.me/${CLINIC_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
