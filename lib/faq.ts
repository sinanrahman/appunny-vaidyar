export type FaqCategoryId =
  | "general"
  | "appointments"
  | "treatments"
  | "herbal-medicines"
  | "other";

export interface FaqCategory {
  id: FaqCategoryId;
  label: string;
}

export interface FaqItem {
  id: string;
  category: FaqCategoryId;
  question: string;
  answer: string;
  featuredOnHome?: boolean;
}

export const FAQ_CATEGORIES: readonly FaqCategory[] = [
  { id: "general", label: "General Information" },
  { id: "appointments", label: "Appointments" },
  { id: "treatments", label: "Treatments" },
  { id: "herbal-medicines", label: "Herbal Medicines" },
  { id: "other", label: "Other Information" },
];

export const FAQS: readonly FaqItem[] = [
  // General Information
  {
    id: "what-is-appunni-vaidyar-parvathy",
    category: "general",
    featuredOnHome: true,
    question: "What is Appunni Vaidyar Parvathy?",
    answer:
      "Appunni Vaidyar Parvathy is a traditional Kerala Ayurveda and Panchakarma clinic in T. Dasarahalli, Bangalore. Rooted in generational Parambara Ayurvedic wisdom, we focus on attentive personal consultations, classical cleansing therapies, herbal formulations, and compassionate wellness guidance.",
  },
  {
    id: "what-services-do-you-offer",
    category: "general",
    question: "What Ayurvedic services do you offer?",
    answer:
      "We offer classical Panchakarma detoxification therapies, personalized Ayurvedic consultations with Parambara Vaidyar Prem Kumar P V, traditional herbal medicines and medicated oils, specialised pain and joint care treatments, as well as wellness and rejuvenation programs.",
  },
  {
    id: "how-to-choose-right-treatment",
    category: "general",
    featuredOnHome: true,
    question: "How can I choose the right treatment?",
    answer:
      "Choosing a suitable treatment begins with a one-on-one consultation. During your assessment, our Vaidyar considers your individual Ayurvedic constitution (Prakriti), daily routine, digestion, sleep, and present health concerns before recommending an appropriate care plan.",
  },

  // Appointments
  {
    id: "how-to-book-consultation",
    category: "appointments",
    featuredOnHome: true,
    question: "How can I book a consultation?",
    answer:
      "You can request an appointment through the appointment form on our Contact page, call us directly at +91 94480 39840, or message our care team on WhatsApp to find a convenient date and time.",
  },
  {
    id: "book-in-advance",
    category: "appointments",
    question: "Do I need to book an appointment in advance?",
    answer:
      "Yes, we recommend booking your consultation or therapy session in advance. Scheduling ahead allows our Vaidyar to dedicate unhurried time to your evaluation and ensures the treatment room and traditional preparations are ready for your visit.",
  },
  {
    id: "contact-through-whatsapp",
    category: "appointments",
    question: "Can I contact you through WhatsApp?",
    answer:
      "Yes. You can reach our clinic directly on WhatsApp at +91 94480 39840 or click any of the WhatsApp buttons across our website to inquire about consultation timings, treatments, or directions.",
  },

  // Treatments
  {
    id: "what-is-panchakarma",
    category: "treatments",
    featuredOnHome: true,
    question: "What is Panchakarma?",
    answer:
      "Panchakarma is Ayurveda's classical five-fold system of cleansing and restorative therapies. Rather than taking a one-size-fits-all approach, Panchakarma therapies are selected thoughtfully after a personal consultation to support the body's natural balance and well-being.",
  },
  {
    id: "what-to-expect-during-treatment",
    category: "treatments",
    question: "What should I expect during an Ayurvedic treatment?",
    answer:
      "After an initial consultation and pulse assessment, your session takes place in a calm, clean, and traditional care room. Depending on your recommended therapy, sessions may involve warm medicated oils, herbal poultices (Kizhi), gentle steam, or soothing pouring therapies (such as Shirodhara), followed by practical rest and dietary guidance.",
  },
  {
    id: "are-treatments-personalized",
    category: "treatments",
    question: "Are treatments personalized?",
    answer:
      "Yes. Authentic Ayurvedic care recognizes that every person's constitution and daily life are unique. Every therapy selection, herbal oil, and routine recommendation is tailored following an individual assessment with our practitioner.",
  },
  {
    id: "how-to-prepare-for-treatment",
    category: "treatments",
    question: "How should I prepare for my treatment?",
    answer:
      "We generally advise having a light, warm meal at least an hour or two before your session, wearing comfortable clothing, and staying gently hydrated. Please also bring any relevant health history or ongoing medication details so our Vaidyar can guide you appropriately.",
  },

  // Herbal Medicines
  {
    id: "do-you-provide-medicines",
    category: "herbal-medicines",
    featuredOnHome: true,
    question: "Do you provide traditional Ayurvedic medicines?",
    answer:
      "Yes. We provide traditional Ayurvedic herbal preparations, decoctions, powders, and medicated oils selected with care to complement your consultation and support your individual constitution.",
  },
  {
    id: "guidance-about-herbal-medicines",
    category: "herbal-medicines",
    question: "How can I get guidance about herbal medicines?",
    answer:
      "Guidance on herbal medicines is provided during an Ayurvedic consultation with our Vaidyar, who recommends preparations, timings, and supportive food habits suited to your body and daily routine.",
  },

  // Other Information
  {
    id: "clinic-location",
    category: "other",
    featuredOnHome: true,
    question: "Where is your clinic located?",
    answer:
      "Our clinic is located at No. 251, Sri Sai Nivas, Ground Floor, 1st Main Road, Vidyanagara, T. Dasarahalli, Bangalore, Karnataka 560057, India. You can also open Google Maps directly from the directions link in our footer or Contact page.",
  },
  {
    id: "how-to-contact-team",
    category: "other",
    question: "How can I contact your team?",
    answer:
      "You can reach our team by phone at +91 94480 39840 (Primary & WhatsApp), +91 93413 10462, or +91 70944 17500, send us a message on WhatsApp, or submit an appointment inquiry through our Contact page.",
  },
];

export const HOME_FAQS: readonly FaqItem[] = FAQS.filter(
  (item) => item.featuredOnHome
);
