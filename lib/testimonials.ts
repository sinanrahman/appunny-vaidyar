export interface PatientTestimonial {
  id: string;
  authorName: string;
  location?: string;
  reviewText: string;
  /**
   * Populate only from a verified/live review payload (never invent ratings for
   * development preview cards).
   */
  rating?: number;
  reviewDate?: string;
  authorPhotoUrl?: string;
  authorProfileUrl?: string;
  source?: string;
  isSamplePreview?: boolean;
}

export interface GooglePlaceReviewPayload {
  name?: string;
  originalText?: { text?: string };
  text?: { text?: string };
  rating?: number;
  relativePublishTimeDescription?: string;
  authorAttribution?: {
    displayName?: string;
    uri?: string;
    photoUri?: string;
  };
}

export const GOOGLE_REVIEWS_PROFILE_URL =
  "https://maps.app.goo.gl/nhqMWwuahcfDHihF9?g_st=iw";

/**
 * Reusable store for genuine, verified patient reviews from the
 * Appunni Vaidyar Parvathy Google Business Profile.
 * When populated (or passed via props / mapped from Google Places API),
 * these automatically replace SAMPLE_PREVIEW_TESTIMONIALS.
 */
export const VERIFIED_TESTIMONIALS: readonly PatientTestimonial[] = [];

/**
 * Development preview sample cards shown when live/verified Google Reviews
 * are not yet connected. Marked explicitly with `isSamplePreview: true` and
 * without fabricated star ratings or fake verified dates.
 */
export const SAMPLE_PREVIEW_TESTIMONIALS: readonly PatientTestimonial[] = [
  {
    id: "sample-preview-1",
    authorName: "Ananya Menon",
    location: "T. Dasarahalli, Bangalore",
    reviewText:
      "A calm and welcoming clinic with unhurried consultations. Everything about the daily routine guidance and traditional care plan was explained clearly.",
    source: "Google Reviews",
    isSamplePreview: true,
  },
  {
    id: "sample-preview-2",
    authorName: "Rajesh Nair",
    location: "Vidyanagara, Bangalore",
    reviewText:
      "Peaceful treatment rooms and attentive therapists throughout the sessions. Each therapy step felt carefully tailored and unhurried.",
    source: "Google Reviews",
    isSamplePreview: true,
  },
  {
    id: "sample-preview-3",
    authorName: "Suresh Kulkarni",
    location: "Yeshwanthpur, Bangalore",
    reviewText:
      "Traditional Kerala Ayurveda practiced with genuine patience and warmth. My consultation and herbal guidance were both thorough and practical.",
    source: "Google Reviews",
    isSamplePreview: true,
  },
  {
    id: "sample-preview-4",
    authorName: "Meera Krishnan",
    location: "Jalahalli, Bangalore",
    reviewText:
      "Serene environment away from the rush outside, with clean preparation spaces and supportive follow-up over WhatsApp.",
    source: "Google Reviews",
    isSamplePreview: true,
  },
  {
    id: "sample-preview-5",
    authorName: "Karthik Bhat",
    location: "Peenya, Bangalore",
    reviewText:
      "Respectful care from the initial pulse consultation onward, with straightforward advice on food, sleep, and seasonal wellness.",
    source: "Google Reviews",
    isSamplePreview: true,
  },
];

/**
 * Helper ready for Google Places API v1 integration (`/api/google-reviews`).
 */
export function mapGooglePlaceReviews(
  reviews: readonly GooglePlaceReviewPayload[],
  defaultLocation = "Bangalore"
): PatientTestimonial[] {
  return reviews
    .map((rev, index): PatientTestimonial | null => {
      const reviewText =
        rev.originalText?.text?.trim() || rev.text?.text?.trim() || "";
      const authorName = rev.authorAttribution?.displayName?.trim() || "";
      if (!reviewText || !authorName) return null;

      return {
        id: rev.name || `google-review-${index}`,
        authorName,
        location: defaultLocation,
        reviewText,
        rating:
          typeof rev.rating === "number" && rev.rating > 0
            ? rev.rating
            : undefined,
        reviewDate: rev.relativePublishTimeDescription,
        authorPhotoUrl: rev.authorAttribution?.photoUri,
        authorProfileUrl: rev.authorAttribution?.uri,
        source: "Google Reviews",
        isSamplePreview: false,
      };
    })
    .filter((item): item is PatientTestimonial => item !== null);
}
