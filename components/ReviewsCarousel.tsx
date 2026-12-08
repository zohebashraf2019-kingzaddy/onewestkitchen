"use client";

import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import type { Review } from "@/lib/types";

export default function ReviewsCarousel({ reviews }: { reviews: Review[] }) {
  const [emblaRef, embla] = useEmblaCarousel({ align: "start", loop: reviews.length > 3 });
  const [selected, setSelected] = useState(0);

  const onSelect = useCallback(() => embla && setSelected(embla.selectedScrollSnap()), [embla]);
  useEffect(() => {
    if (!embla) return;
    onSelect();
    embla.on("select", onSelect);
    return () => {
      embla.off("select", onSelect);
    };
  }, [embla, onSelect]);

  return (
    <div>
      <div className="overflow-hidden" ref={emblaRef}>
        <ul className="-ml-5 flex">
          {reviews.map((r, i) => (
            <li key={`${r.author}-${i}`} className="min-w-0 shrink-0 grow-0 basis-[88%] pl-5 sm:basis-1/2 lg:basis-1/3">
              <figure className="flex h-full flex-col rounded-[2rem] bg-offwhite p-7 text-char shadow-xl">
                <div className="flex gap-0.5 text-flame" aria-label={`${r.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Star key={k} className={`h-5 w-5 ${k < r.rating ? "fill-current" : "opacity-25"}`} />
                  ))}
                </div>
                <blockquote className="mt-5 flex-1 font-serif text-lg leading-relaxed">
                  <p className="line-clamp-[8]">“{r.text}”</p>
                </blockquote>
                <figcaption className="mt-6 flex items-center justify-between border-t border-char/10 pt-4 text-sm">
                  <span className="font-bold">{r.author}</span>
                  <span className="text-char/55">
                    {r.source}
                    {r.date ? ` · ${new Date(r.date).toLocaleDateString("en-US", { month: "short", year: "numeric" })}` : ""}
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
      {reviews.length > 1 && (
        <div className="mt-8 flex items-center justify-center gap-3">
          <button onClick={() => embla?.scrollPrev()} className="grid h-12 w-12 place-items-center rounded-full border border-offwhite/30 hover:bg-offwhite hover:text-char" aria-label="Previous review">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <span className="tabular-nums text-sm text-offwhite/70">
            {selected + 1} / {reviews.length}
          </span>
          <button onClick={() => embla?.scrollNext()} className="grid h-12 w-12 place-items-center rounded-full border border-offwhite/30 hover:bg-offwhite hover:text-char" aria-label="Next review">
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </div>
  );
}
