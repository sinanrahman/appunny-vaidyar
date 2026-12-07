export interface PatientTestimonial {
  id: string;
  authorName: string;
  reviewText: string;
  rating?: number;
  reviewDate?: string;
  authorPhotoUrl?: string;
  authorProfileUrl?: string;
  source?: string;
}

export interface TemporaryNoticeSlide {
  id: string;
  text: string;
  caption?: string;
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
 * Populate with verified reviews or pass mapped Google Places reviews via props.
 */
export const VERIFIED_TESTIMONIALS: readonly PatientTestimonial[] = [];

/**
 * Temporary non-fictional profile notices shown until verified Google Reviews
 * are connected via props or VERIFIED_TESTIMONIALS. Contains no invented
 * reviewer names, ratings, or dates.
 */
export const TEMPORARY_TESTIMONIAL_NOTICES: readonly TemporaryNoticeSlide[] = [
  {
    id: "profile-notice-1",
    text: "Verified patient stories are shared directly on our Google Business Profile. Visit Google Maps below to read authentic patient feedback.",
    caption: "Google Business Profile",
  },
  {
    id: "profile-notice-2",
    text: "Patients share their experiences with traditional Kerala Panchakarma therapies, personal consultations, and compassionate care at Appunni Vaidyar Parvathy.",
    caption: "Appunni Vaidyar Parvathy · Bangalore",
  },
  {
    id: "profile-notice-3",
    text: "Explore genuine visitor experiences and verified clinic feedback directly on our Google Maps profile.",
    caption: "Verified Google Maps Listing",
  },
];

/**
 * Helper ready for future Google Places API integration.
 */
export function mapGooglePlaceReviews(
  reviews: readonly GooglePlaceReviewPayload[]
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
        reviewText,
        rating: typeof rev.rating === "number" ? rev.rating : undefined,
        reviewDate: rev.relativePublishTimeDescription,
        authorPhotoUrl: rev.authorAttribution?.photoUri,
        authorProfileUrl: rev.authorAttribution?.uri,
        source: "Google Review",
      };
    })
    .filter((item): item is PatientTestimonial => item !== null);
}
