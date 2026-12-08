import { localReviews, restaurant } from "./data";
import type { Review } from "./types";

type PlacesReview = {
  rating?: number;
  text?: { text?: string };
  originalText?: { text?: string };
  publishTime?: string;
  authorAttribution?: { displayName?: string; uri?: string };
  googleMapsUri?: string;
};

export type ReviewsPayload = {
  rating: number | null;
  count: number | null;
  reviews: Review[];
  live: boolean;
};

/**
 * Live Google reviews through the official Places API (New) when configured.
 * Falls back to hand-verified reviews in data/reviews.json. Never invents reviews.
 */
export async function getReviews(): Promise<ReviewsPayload> {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;
  if (key && placeId) {
    try {
      const res = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`, {
        headers: { "X-Goog-Api-Key": key, "X-Goog-FieldMask": "rating,userRatingCount,reviews" },
        next: { revalidate: 60 * 60 * 6 },
      });
      if (res.ok) {
        const data = (await res.json()) as { rating?: number; userRatingCount?: number; reviews?: PlacesReview[] };
        const reviews: Review[] = (data.reviews ?? [])
          .filter((r) => (r.originalText?.text || r.text?.text) && r.rating)
          .map((r) => ({
            author: r.authorAttribution?.displayName ?? "Google user",
            rating: r.rating ?? 5,
            text: (r.originalText?.text || r.text?.text || "").trim(),
            date: r.publishTime ?? "",
            source: "Google",
            url: r.googleMapsUri ?? r.authorAttribution?.uri,
          }));
        return { rating: data.rating ?? null, count: data.userRatingCount ?? null, reviews, live: true };
      }
    } catch {
      /* fall through to local data */
    }
  }
  return {
    rating: restaurant.ratings.google.value,
    count: restaurant.ratings.google.count,
    reviews: localReviews,
    live: false,
  };
}
