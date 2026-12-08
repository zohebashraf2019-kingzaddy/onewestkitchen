"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { gallery, restaurant } from "@/lib/data";
import type { GalleryItem } from "@/lib/types";
import { InstagramIcon } from "./Icons";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import AutoVideo from "./AutoVideo";

export default function FoodGallery({ limit, showHeading = true }: { limit?: number; showHeading?: boolean }) {
  const items: GalleryItem[] = limit ? gallery.slice(0, limit) : gallery;
  const [open, setOpen] = useState<number | null>(null);

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    window.__lenis?.stop();
    return () => {
      window.removeEventListener("keydown", onKey);
      window.__lenis?.start();
    };
  }, [open, close, step]);

  const cur = open !== null ? items[open] : null;

  return (
    <section id="gallery" className="relative bg-char py-28 md:py-40">
      <Reveal className="container-x">
        {showHeading && (
          <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading eyebrow="Gallery" lines={["Straight from", "the kitchen."]} />
            <a href={restaurant.links.instagram} target="_blank" rel="noopener noreferrer" className="rv btn btn-flame self-start md:self-auto">
              <InstagramIcon className="h-4 w-4" /> Follow us {restaurant.links.instagramHandle}
            </a>
          </div>
        )}

        <ul className="columns-2 gap-3 md:columns-3 md:gap-5 xl:columns-4">
          {items.map((g, i) => (
            <li key={g.src} className="rv mb-3 break-inside-avoid md:mb-5">
              <button
                onClick={() => setOpen(i)}
                className="group relative block w-full overflow-hidden rounded-2xl bg-offwhite/5 text-left md:rounded-3xl"
                style={{ aspectRatio: `${g.w} / ${g.h}` }}
                aria-label={`Open ${g.type === "video" ? "video" : "photo"}: ${g.label}`}
              >
                {g.type === "video" ? (
                  <>
                    <AutoVideo src={g.src} poster={g.poster ?? ""} label={g.alt} className="transition-transform duration-700 group-hover:scale-105" />
                    <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-black/50 backdrop-blur">
                      <Play className="h-4 w-4 fill-current" />
                    </span>
                  </>
                ) : (
                  <Image
                    src={g.src}
                    alt={g.alt}
                    fill
                    sizes="(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                )}
                <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="absolute bottom-3 left-4 translate-y-3 display text-xl opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 md:text-2xl">
                  {g.label}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </Reveal>

      <AnimatePresence>
        {cur && (
          <motion.div
            className="fixed inset-0 z-[85] flex items-center justify-center bg-black/92 p-4 backdrop-blur"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label={cur.label}
          >
            <button onClick={close} className="absolute right-5 top-5 z-10 grid h-12 w-12 place-items-center rounded-full bg-offwhite/10 hover:bg-offwhite hover:text-char" aria-label="Close">
              <X className="h-5 w-5" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                step(-1);
              }}
              className="absolute left-3 top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-offwhite/10 hover:bg-offwhite hover:text-char md:left-8"
              aria-label="Previous"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                step(1);
              }}
              className="absolute right-3 top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-offwhite/10 hover:bg-offwhite hover:text-char md:right-8"
              aria-label="Next"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <motion.figure
              key={cur.src}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
              className="relative flex max-h-full flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              {cur.type === "video" ? (
                <video src={cur.src} poster={cur.poster} controls autoPlay playsInline className="max-h-[82vh] w-auto rounded-2xl" aria-label={cur.alt} />
              ) : (
                <Image src={cur.src} alt={cur.alt} width={cur.w} height={cur.h} sizes="90vw" className="max-h-[82vh] w-auto rounded-2xl object-contain" />
              )}
              <figcaption className="mt-4 display text-2xl">{cur.label}</figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
