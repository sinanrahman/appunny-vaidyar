export type CatalogueSectionKey = "programs" | "specialised";

export interface CatalogueTreatment {
  id: string;
  slug: string;
  title: string;
  stripLabel?: string;
  section: CatalogueSectionKey;
  category?: string;
  description?: string;
  procedures?: readonly string[];
  duration?: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
}

export const TREATMENT_PROGRAMS: readonly CatalogueTreatment[] = [
  {
    id: "program-01",
    slug: "santharpana-chikitsa",
    title: "Santharpana Chikitsa",
    section: "programs",
    description:
      "Strengthen Body Muscles, Helps in Weight Gain, increases Strength and vitality and Stamina.",
    procedures: [
      "Abhyangam",
      "Sarvanga Navarakizhi",
      "Yapana Basti",
      "Nasya",
    ],
    duration: "90 minutes",
    image: "/images/Treatments/Santharpana Chikitsa.jpg",
    imageAlt: "Nourishing Ayurvedic warm oil massage for muscle strength and stamina",
    imagePosition: "50% 50%",
  },
  {
    id: "program-02",
    slug: "apatharpana-chikitsa",
    title: "Apatharpana Chikitsa",
    section: "programs",
    description:
      "Helps in Fat loss, Weight Loss, useful in post Delivery obesity, General obesity and helps to increase fat metabolism.",
    procedures: [
      "Sarvanga Udvartana",
      "Dhanyamladhara",
      "Sthanik lepana",
      "Steambath",
    ],
    duration: "90 minutes",
    image: "/images/Treatments/Apatharpana Chikitsa.jpg",
    imageAlt: "Traditional Ayurvedic Udvartana herbal powder therapy",
    imagePosition: "50% 50%",
  },
  {
    id: "program-03",
    slug: "pada-raksha-chikitsa",
    title: "Pada Raksha Chikitsa",
    section: "programs",
    description:
      "Ayurvedic Foot Massage - helps to get pain free, crack free soft and smooth feet, induces sleep relaxes brain and all organs.",
    procedures: [
      "Padabhyanga",
      "Janu Basti",
      "Foot scrub",
      "Pada lepanam",
    ],
    duration: "60 minutes",
    image: "/images/Treatments/pada-raksha-chikitsa.jpg",
    imageAlt: "Traditional Ayurvedic floral foot bath and Padabhyanga care",
    imagePosition: "50% 55%",
  },
  {
    id: "program-04",
    slug: "rasayana-chikitsa",
    title: "Rasayana Chikitsa",
    section: "programs",
    description:
      "Anti-aging, immunity booster, increases vitality and skin rejuvenation.",
    procedures: [
      "Mukhalepa",
      "Sarvanga Abhyanga",
      "Sarvanga Navarakizhi",
      "Talam",
    ],
    duration: "90 minutes",
    image: "/images/Treatments/rasayana-chikitsa.jpg",
    imageAlt: "Ayurvedic Rasayana rejuvenation and natural herbal paste therapy",
    imagePosition: "50% 35%",
  },
  {
    id: "program-05",
    slug: "lekhana-chikitsa",
    title: "Lekhana Chikitsa",
    section: "programs",
    description:
      "Ayurvedic Scrub & Exfoliation - Body Polishing removes dead skins, tones skin and helps to remove wrinkles and pigmentations.",
    procedures: [
      "Sarvanga Udvartana",
      "Sarvanga dhanyamladhara",
      "Sarvanga Lepam",
      "Sarvanga swedanam",
    ],
    duration: "120 minutes",
    image: "/images/Treatments/lekhana-chikitsa.jpg",
    imageAlt: "Ayurvedic herbal exfoliation and Udvartana body polishing therapy",
    imagePosition: "45% 45%",
  },
  {
    id: "program-06",
    slug: "kesha-kanthi-chikitsa",
    title: "Kesha Kanthi Chikitsa",
    section: "programs",
    description:
      "Ayurvedic Hair Care for long hair, anti Dandruff useful in Greying of hair, helps in stress relieving and induces good sleep.",
    procedures: [
      "Thakradhara",
      "Shiro Abhyanga",
      "Shiralepam",
      "Dhoopan",
    ],
    duration: "90 minutes",
    image: "/images/Treatments/kesha-kanthi-chikitsa.jpg",
    imageAlt: "Ayurvedic herbal hair paste and scalp nourishment therapy",
    imagePosition: "50% 35%",
  },
  {
    id: "program-07",
    slug: "swasthya-chikitsa",
    title: "Swasthya Chikitsa",
    section: "programs",
    description:
      "Good for Mind Relaxation, sleep and Relieves anxiety, tension.",
    procedures: [
      "Sarvanga Abhyanga",
      "Shiro Abhyanga",
      "Face Abhyanga",
      "Shirodhara with medicated oil",
    ],
    duration: "90 minutes",
    image: "/images/Treatments/swasthya-chikitsa.jpg",
    imageAlt: "Calming Ayurvedic head relaxation therapy in warm candlelight",
    imagePosition: "50% 35%",
  },
  {
    id: "program-08",
    slug: "samshudhi-chikitsa",
    title: "Samshudhi Chikitsa",
    section: "programs",
    description:
      "Rejuvenates Body and Detox or Cleansing the tissues, Organs, increases circulation, removes toxins and cures body aches.",
    procedures: [
      "Sarvanga Abhyanga",
      "Sarvanga elaikizhi",
      "Nasya",
      "Matra Basti (Medicated oil Enema)",
    ],
    duration: "90 minutes",
    image: "/images/Treatments/samshudhi-chikitsa.jpg",
    imageAlt: "Traditional Kerala Elaikizhi herbal poultice detoxification therapy",
    imagePosition: "50% 35%",
  },
  {
    id: "program-09",
    slug: "saundharya-chikitsa",
    title: "Saundharya Chikitsa",
    section: "programs",
    description:
      "Increases Glow of Your Skin, Repairs Dull skin, increases lusture & rejuvenates face skin.",
    procedures: [
      "Face Abhyanga",
      "Ekanga Udvartana",
      "Mukha Lepam",
      "Navarakizhi face",
    ],
    duration: "60 minutes",
    image: "/images/Treatments/saundarya-chikitsa.jpg",
    imageAlt: "Ayurvedic Mukha Lepam herbal facial treatment and Navarakizhi",
    imagePosition: "50% 35%",
  },
  {
    id: "program-10",
    slug: "vishrama-chikitsa",
    title: "Vishrama Chikitsa",
    section: "programs",
    description:
      "Relaxation of muscles, Pain Relief, removes inflammation of joints and good for Rheumatic conditions.",
    procedures: [
      "Sarvanga dhara",
      "Sarvanga Podikizhi",
      "Sthanik lepanam",
      "Nadi swedam",
    ],
    duration: "90 minutes",
    image: "/images/Treatments/vishrama-chikitsa.jpg",
    imageAlt: "Ayurvedic therapeutic muscle relaxation and back pain relief",
    imagePosition: "50% 45%",
  },
  {
    id: "program-11",
    slug: "samshodhana-chikitsa",
    title: "Samshodhana Chikitsa",
    section: "programs",
    description:
      "Dosha Balancing - relaxes muscles, feels healthy and relaxed, free from body pain, balanced mind and body and clear sensory perceptions.",
    procedures: [
      "Nasya",
      "Thalam",
      "Mukha Swedan",
      "Abhyanga",
      "Steam bath",
      "Matravasti",
    ],
    duration: "75 minutes",
    image: "/images/Treatments/samshodhana-chikitsa.jpg",
    imageAlt: "Traditional Ayurvedic oil pouring therapy for dosha balancing",
    imagePosition: "50% 40%",
  },
  {
    id: "program-12",
    slug: "drishya-chikitsa",
    title: "Drishya Chikitsa",
    section: "programs",
    description:
      "Eye Nourishment, rejuvenates Eyes, Clarity increases in Your Vision, cures eye Disorders due to Diabetes, reduces eye strains due to prolonged gadget uses and cure head aches.",
    procedures: [
      "Netra Dhara",
      "Netra Tarpana",
      "Netra Lepam",
      "Netra bindhu",
    ],
    duration: "60 minutes",
    image: "/images/Treatments/drishya-chikitsa.jpg",
    imageAlt: "Traditional Netra Tarpana Ayurvedic eye nourishment therapy",
    imagePosition: "50% 45%",
  },
] as const;

export const SPECIALISED_THERAPIES: readonly CatalogueTreatment[] = [
  // Specialised Pain Treatments
  {
    id: "specialised-01",
    slug: "back-pain-treatment",
    title: "Back Pain Treatment",
    section: "specialised",
    category: "Specialised Pain Treatments",
    image: "/images/Treatments/back-pain.jpg",
    imageAlt: "Ayurvedic therapeutic back massage for back pain relief",
    imagePosition: "50% 50%",
  },
  {
    id: "specialised-02",
    slug: "neck-pain-treatment",
    title: "Neck Pain Treatment",
    section: "specialised",
    category: "Specialised Pain Treatments",
    image: "/images/Treatments/neck-pain.jpg",
    imageAlt: "Soothing Ayurvedic therapy for neck pain and stiffness",
    imagePosition: "50% 40%",
  },
  {
    id: "specialised-03",
    slug: "knee-pain-treatment",
    title: "Knee Pain Treatment",
    section: "specialised",
    category: "Specialised Pain Treatments",
    image: "/images/Treatments/knee-pain.jpg",
    imageAlt: "Traditional Ayurvedic herbal poultice therapy for knee pain",
    imagePosition: "50% 50%",
  },
  {
    id: "specialised-04",
    slug: "shoulder-pain-treatment",
    title: "Shoulder Pain Treatment",
    section: "specialised",
    category: "Specialised Pain Treatments",
    image: "/images/Treatments/shoulder-pain.jpg",
    imageAlt: "Therapeutic Ayurvedic upper-back and shoulder pain care",
    imagePosition: "50% 45%",
  },

  // Panchakarma Therapies
  {
    id: "specialised-05",
    slug: "abhyanga-herbal-oil-massage",
    title: "Abhyanga (Herbal Oil Massage)",
    stripLabel: "Abhyanga",
    section: "specialised",
    category: "Panchakarma Therapies",
    image: "/images/Treatments/Abhyangam.jpg",
    imageAlt: "Abhyangam traditional Ayurvedic warm herbal oil massage",
    imagePosition: "50% 50%",
  },
  {
    id: "specialised-06",
    slug: "swedana-herbal-steam-therapy",
    title: "Swedana (Herbal Steam Therapy)",
    stripLabel: "Swedana",
    section: "specialised",
    category: "Panchakarma Therapies",
    image: "/images/Treatments/Swedana.jpg",
    imageAlt: "Traditional Ayurvedic Swedana and warm herbal poultice therapy",
    imagePosition: "48% 35%",
  },
  {
    id: "specialised-07",
    slug: "shirodhara-medicinal-oil-pouring",
    title: "Shirodhara (Medicinal Oil Pouring)",
    stripLabel: "Shirodhara",
    section: "specialised",
    category: "Panchakarma Therapies",
    image: "/images/Treatments/Shirodhara.jpg",
    imageAlt: "Authentic Kerala Shirodhara medicinal oil pouring therapy",
    imagePosition: "50% 35%",
  },
  {
    id: "specialised-08",
    slug: "pizhichil-oil-bath-therapy",
    title: "Pizhichil (Oil Bath Therapy)",
    stripLabel: "Pizhichil",
    section: "specialised",
    category: "Panchakarma Therapies",
    image: "/images/Treatments/pizhichil.png",
    imageAlt: "Traditional Ayurvedic warm medicated oil pouring therapy",
    imagePosition: "50% 40%",
  },
  {
    id: "specialised-09",
    slug: "kati-basti-back-therapy",
    title: "Kati Basti (Back Therapy)",
    stripLabel: "Kati Basti",
    section: "specialised",
    category: "Panchakarma Therapies",
    image: "/images/Treatments/Kati Basti.jpg",
    imageAlt: "Kati Basti therapeutic lower-back Ayurvedic care",
    imagePosition: "50% 50%",
  },
  {
    id: "specialised-10",
    slug: "janu-basti-knee-therapy",
    title: "Janu Basti (Knee Therapy)",
    stripLabel: "Janu Basti",
    section: "specialised",
    category: "Panchakarma Therapies",
    image: "/images/Treatments/Janu Basti.png",
    imageAlt: "Traditional Ayurvedic Janu Basti knee joint therapy",
    imagePosition: "50% 50%",
  },
  {
    id: "specialised-11",
    slug: "greeva-basti-neck-therapy",
    title: "Greeva Basti (Neck Therapy)",
    stripLabel: "Greeva Basti",
    section: "specialised",
    category: "Panchakarma Therapies",
    image: "/images/Treatments/Greeva Basti.jpg",
    imageAlt: "Ayurvedic Greeva Basti cervical and neck soothing care",
    imagePosition: "50% 40%",
  },

  // Other Wellness Services
  {
    id: "specialised-12",
    slug: "full-body-massage",
    title: "Full Body Massage (Relaxation & Rejuvenation)",
    stripLabel: "Full Body Massage",
    section: "specialised",
    category: "Other Wellness Services",
    image: "/images/Treatments/Full Body Massage.jpg",
    imageAlt: "Full body Ayurvedic relaxation and restorative massage",
    imagePosition: "50% 45%",
  },
  {
    id: "specialised-13",
    slug: "stress-fatigue-relief",
    title: "Stress & Fatigue Relief",
    section: "specialised",
    category: "Other Wellness Services",
    image: "/images/Treatments/vishrama-chikitsa.jpg",
    imageAlt: "Calming Ayurvedic head massage for stress and fatigue relief",
    imagePosition: "50% 35%",
  },
  {
    id: "specialised-14",
    slug: "joint-muscle-care",
    title: "Joint & Muscle Care",
    section: "specialised",
    category: "Other Wellness Services",
    image: "/images/Treatments/joint&muscle.jpg",
    imageAlt: "Ayurvedic herbal kizhi therapy for joint and muscle care",
    imagePosition: "50% 50%",
  },
  {
    id: "specialised-15",
    slug: "detoxification-immunity-support",
    title: "Detoxification & Immunity Support",
    section: "specialised",
    category: "Other Wellness Services",
    image: "/images/Treatments/immunity.jpg",
    imageAlt: "Traditional Ayurvedic cleansing and detoxification oil therapy",
    imagePosition: "50% 40%",
  },
  {
    id: "specialised-16",
    slug: "overall-wellness-lifestyle-guidance",
    title: "Overall Wellness & Lifestyle Guidance",
    section: "specialised",
    category: "Other Wellness Services",
    image: "/images/Treatments/Wellness-Services.jpg",
    imageAlt: "Personal Ayurvedic pulse assessment and holistic wellness guidance",
    imagePosition: "50% 35%",
  },
] as const;

export const ALL_CATALOGUE_TREATMENTS: readonly CatalogueTreatment[] = [
  ...TREATMENT_PROGRAMS,
  ...SPECIALISED_THERAPIES,
];

export function getCatalogueTreatmentBySlug(
  slug: string
): CatalogueTreatment | undefined {
  return ALL_CATALOGUE_TREATMENTS.find((item) => item.slug === slug);
}

export interface TreatmentStripItem {
  id: string;
  name: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  href: string;
}

export const TREATMENT_CATEGORY_STRIP_ITEMS: readonly TreatmentStripItem[] =
  ALL_CATALOGUE_TREATMENTS.map((item) => ({
    id: item.id,
    name: item.stripLabel ?? item.title,
    image: item.image,
    imageAlt: item.imageAlt,
    imagePosition: item.imagePosition,
    href: `/treatments/${item.slug}`,
  }));
