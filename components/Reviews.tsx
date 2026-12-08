import { getReviews } from "@/lib/reviews";
import { restaurant } from "@/lib/data";
import ReviewsCarousel from "./ReviewsCarousel";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { Star } from "lucide-react";

export default async function Reviews() {
  const { rating, count, reviews } = await getReviews();
  return (
    <section id="reviews" className="relative overflow-hidden bg-burgundy py-28 md:py-40">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(233,149,38,0.35),transparent_45%),radial-gradient(circle_at_85%_80%,rgba(20,20,20,0.6),transparent_50%)]" />
      <Reveal className="container-x relative">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <SectionHeading eyebrow="Reviews" lines={["The 775", "has spoken."]} className="lg:col-span-7" />
          {rating !== null && (
            <div className="rv flex items-center gap-6 lg:col-span-5 lg:justify-end">
              <div className="display text-[7rem] leading-none text-gold md:text-[9rem]">{rating.toFixed(1)}</div>
              <div>
                <div className="flex gap-1 text-gold" aria-label={`${rating.toFixed(1)} out of 5 stars`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={`h-6 w-6 ${i < Math.round(rating) ? "fill-current" : "opacity-30"}`} />
                  ))}
                </div>
                <p className="mt-2 font-semibold text-offwhite/85">on Google{count ? ` · ${count} reviews` : ""}</p>
                <p className="text-sm text-offwhite/60">Plus {restaurant.ratings.yelp.count} reviews on Yelp</p>
              </div>
            </div>
          )}
        </div>

        <div className="rv mt-16">
          {reviews.length > 0 ? (
            <ReviewsCarousel reviews={reviews} />
          ) : (
            <div className="rounded-[2rem] border border-offwhite/15 bg-black/20 p-8 text-center md:p-14">
              <p className="mx-auto max-w-2xl font-serif text-2xl italic leading-snug text-cream md:text-3xl">
                Downtown Reno has been talking. Read what neighbors are saying about the saltado, the smash fries and everything in between.
              </p>
            </div>
          )}
        </div>

        <div className="rv mt-10 flex flex-wrap justify-center gap-3">
          <a href={restaurant.links.googleReviews} target="_blank" rel="noopener noreferrer" className="btn btn-flame">
            Read more reviews
          </a>
          <a href={restaurant.links.yelp} target="_blank" rel="noopener noreferrer" className="btn btn-ghost text-offwhite">
            Reviews on Yelp
          </a>
          <a href={restaurant.links.googleWriteReview} target="_blank" rel="noopener noreferrer" className="btn btn-ghost text-offwhite">
            Leave us a review
          </a>
        </div>
      </Reveal>
    </section>
  );
}
