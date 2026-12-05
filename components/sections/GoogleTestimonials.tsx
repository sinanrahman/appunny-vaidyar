"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Section from "../ui/Section";
import Heading from "../ui/Heading";
import Button from "../ui/Button";
import { Star, MapPin, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface GoogleReview {
  name: string;
  originalText: { text: string; languageCode: string };
  rating: number;
  authorAttribution: {
    displayName: string;
    uri: string;
    photoUri: string;
  };
  relativePublishTimeDescription: string;
}

interface GooglePlaceDetails {
  displayName: { text: string };
  rating: number;
  userRatingCount: number;
  googleMapsUri: string;
  reviews: GoogleReview[];
}

export default function GoogleReviews() {
  const [data, setData] = useState<GooglePlaceDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(1);

  useEffect(() => {
    const handleResize = () => {
      setItemsPerPage(window.innerWidth >= 768 ? 3 : 1);
    };
    handleResize(); // Set initial
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    async function fetchReviews() {
      try {
        const res = await fetch("/api/google-reviews");
        const json = await res.json();

        if (!res.ok || json.error) {
          setError(true);
        } else {
          setData(json);
        }
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    }
    fetchReviews();
  }, []);

  const nextSlide = () => {
    if (data?.reviews && currentIndex < data.reviews.length - itemsPerPage) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  // Verified Appunni Vaidyar Parvathy clinic Google Maps link & embed configuration
  const clinicMapsLink = "https://maps.app.goo.gl/nhqMWwuahcfDHihF9?g_st=iw";
  const businessQuery =
    "Appunni Vaidyar Parvathy, Sri Sai Nivas #251, Vidya Nagar, T. Dasarahalli, Bengaluru, Karnataka";
  const embedApiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "";
  const configuredPlaceId = process.env.NEXT_PUBLIC_GOOGLE_PLACE_ID || "";

  const mapEmbedUrl = embedApiKey
    ? `https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(embedApiKey)}&q=${encodeURIComponent(
        configuredPlaceId ? `place_id:${configuredPlaceId}` : businessQuery
      )}&zoom=16`
    : `https://www.google.com/maps?q=${encodeURIComponent(businessQuery)}&ll=13.0431729,77.5092728&z=16&output=embed`;

  const mapBackground = (
    <>
      <iframe
        title="Appunni Vaidyar Parvathy Clinic Location Map"
        src={mapEmbedUrl}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        tabIndex={-1}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full border-0 grayscale-[20%] saturate-[80%] opacity-75 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#F5F3E8]/68 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,243,232,0.92)_0%,rgba(245,243,232,0.72)_54%,rgba(245,243,232,0.52)_100%)] pointer-events-none"
      />
    </>
  );

  if (loading) {
    return (
      <Section className="relative overflow-hidden bg-[#F5F3E8] min-h-[340px] md:min-h-[380px] flex items-center justify-center">
        {mapBackground}
        <div className="relative z-10 flex flex-col items-center gap-3 opacity-60">
          <div className="w-7 h-7 border-2 border-[#056839]/25 border-t-[#056839] rounded-full animate-spin" />
          <p className="font-secondary text-xs tracking-widest uppercase text-[#056839]">
            Loading Reviews...
          </p>
        </div>
      </Section>
    );
  }

  if (error || !data || !data.reviews || data.reviews.length === 0) {
    return (
      <Section className="relative overflow-hidden bg-[#F5F3E8] border-t border-[#056839]/10 min-h-[340px] md:min-h-[400px] flex items-center justify-center py-16 md:py-24">
        {mapBackground}

        <div className="relative z-10 max-w-[var(--content-max)] mx-auto flex flex-col items-center text-center px-2">
          <div className="flex items-center gap-2 mb-2.5">
            <span className="w-5 h-[1.5px] bg-[#8F692D]" aria-hidden="true" />
            <span className="font-secondary text-[11px] uppercase tracking-[0.12em] font-semibold text-[#8F692D]">
              Verified Location
            </span>
            <span className="w-5 h-[1.5px] bg-[#8F692D]" aria-hidden="true" />
          </div>

          <Heading
            level={3}
            as="h2"
            className="text-[#056839] mb-3 md:mb-3.5 max-w-[540px]"
          >
            Patient Experiences
          </Heading>

          <p className="type-body text-[#24362B]/85 mb-6 max-w-[460px]">
            Read authentic experiences and reviews from our patients directly on Google Maps.
          </p>

          <Button
            href={clinicMapsLink}
            external
            variant="outline"
            size="md"
            className="border-[#056839] bg-white/85 text-[#056839] hover:bg-[#056839] hover:text-white shadow-sm"
          >
            View on Google Maps
          </Button>
        </div>
      </Section>
    );
  }

  return (
    <Section className="bg-[#F5F3E8] relative overflow-hidden">
      {mapBackground}
      <div className="relative z-10 max-w-[var(--content-max)] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 md:mb-10 gap-4">
          <Heading level={3} as="h2">What Our Patients Share</Heading>

          <div className="flex gap-3 items-center">
            <button
              onClick={prevSlide}
              disabled={currentIndex === 0}
              className="w-10 h-10 rounded-full border border-black/15 flex items-center justify-center disabled:opacity-30 hover:bg-black/5 transition-colors"
              aria-label="Previous reviews"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={nextSlide}
              disabled={currentIndex >= Math.max(0, data.reviews.length - itemsPerPage)}
              className="w-10 h-10 rounded-full border border-black/15 flex items-center justify-center disabled:opacity-30 hover:bg-black/5 transition-colors"
              aria-label="Next reviews"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="overflow-hidden mb-8">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{
              transform: `translateX(calc(-${currentIndex * 100}% - ${currentIndex * (itemsPerPage === 3 ? 2 : 1)}rem))`
            }}
          >
            {data.reviews.map((review, i) => (
              <div
                key={i}
                className="w-full md:w-[calc(33.333%-1.33rem)] shrink-0 bg-white p-6 rounded-xl shadow-sm border border-black/5 flex flex-col justify-between"
                style={{ marginRight: '2rem' }}
              >
                <div>
                  <div className="flex items-center gap-3.5 mb-4">
                    <div className="relative w-10 h-10 rounded-full overflow-hidden bg-warm">
                      {review.authorAttribution.photoUri ? (
                        <Image src={review.authorAttribution.photoUri} alt={review.authorAttribution.displayName} fill sizes="40px" className="object-cover" unoptimized />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center font-primary text-base bg-primary text-warm">
                          {review.authorAttribution.displayName.charAt(0)}
                        </div>
                      )}
                    </div>
                    <div>
                      <a href={review.authorAttribution.uri} target="_blank" rel="noopener noreferrer" className="font-primary text-[0.95rem] font-medium hover:underline block">
                        {review.authorAttribution.displayName}
                      </a>
                      <span className="font-secondary text-xs text-black/50">
                        {review.relativePublishTimeDescription}
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={cn("w-3.5 h-3.5", i < review.rating ? "fill-yellow-400 text-yellow-400" : "fill-gray-200 text-gray-200")} />
                    ))}
                  </div>

                  <p className="type-body text-black/80 mb-5 whitespace-pre-wrap">
                    {review.originalText?.text}
                  </p>
                </div>

                <div className="pt-3.5 border-t border-black/5 flex items-center justify-between mt-auto">
                  <div className="flex items-center gap-2">
                    <Image src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" alt="Google" width={15} height={15} />
                    <span className="font-secondary text-xs text-black/50 font-medium">Google Reviews</span>
                  </div>
                  <a href={clinicMapsLink} target="_blank" rel="noopener noreferrer" className="font-secondary text-xs text-primary hover:underline flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    View on map
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-t border-black/10 pt-6">
          <p className="font-secondary text-xs md:text-sm text-black/50 max-w-2xl">
            Reviews are provided by Google Maps and are ordered by relevance. Google checks for and removes fake content when identified, but reviews are not individually verified.
          </p>
          <Button href={clinicMapsLink} external variant="primary" size="md" className="shrink-0">
            Read all reviews on Google Maps
          </Button>
        </div>
      </div>
    </Section>
  );
}
