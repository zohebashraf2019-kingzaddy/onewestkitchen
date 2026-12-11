"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { formatPrice, gallery, menu, menuById, restaurant } from "@/lib/data";
import type { GalleryCategory, GalleryItem } from "@/lib/types";
import { InstagramIcon } from "./Icons";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import AutoVideo from "./AutoVideo";

const CATEGORY_LABEL: Record<GalleryCategory, string> = {
  peruvian: "Peruvian",
  bowls: "Bowls",
  burgers: "Burgers",
  sandos: "Sandos",
  pasta: "Pasta",
  plates: "Plates & Salads",
  kitchen: "In the Kitchen",
  place: "The Spot",
};
const ORDER: GalleryCategory[] = ["peruvian", "bowls", "burgers", "sandos", "pasta", "plates", "kitchen", "place"];

const pad = (n: number) => String(n).padStart(2, "0");

/** Tile footprint in the editorial grid (grid-auto-flow: dense fills the gaps). */
function span(g: GalleryItem, wide = false) {
  if (wide) return "col-span-2 row-span-2";
  if (g.size === "hero") return "col-span-2 row-span-3 md:row-span-4";
  if (g.size === "wide" || g.w > g.h * 1.15) return "col-span-2 row-span-2";
  return "col-span-1 row-span-2";
}

export default function FoodGallery({
  limit,
  showHeading = true,
  showFilters = false,
  moreHref,
}: {
  limit?: number;
  showHeading?: boolean;
  showFilters?: boolean;
  /** Shows a "see the full gallery" button under the grid. */
  moreHref?: string;
}) {
  const all: GalleryItem[] = useMemo(() => (limit ? gallery.slice(0, limit) : gallery), [limit]);
  const [filter, setFilter] = useState<GalleryCategory | "all">("all");
  const items = useMemo(() => (filter === "all" ? all : all.filter((g) => g.category === filter)), [all, filter]);
  const counts = useMemo(() => {
    const c = new Map<GalleryCategory, number>();
    all.forEach((g) => g.category && c.set(g.category, (c.get(g.category) ?? 0) + 1));
    return ORDER.filter((k) => c.has(k)).map((k) => [k, c.get(k)!] as const);
  }, [all]);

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
    <section id="gallery" className="relative overflow-hidden bg-char py-28 md:py-40">
      {/* soft flame glow behind the grid */}
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-[36rem] w-[60rem] -translate-x-1/2 rounded-full bg-flame/10 blur-[120px]" />

      <Reveal className="container-x relative">
        {showHeading && (
          <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading eyebrow="Gallery" lines={["Straight from", "the kitchen."]} />
            <a href={restaurant.links.instagram} target="_blank" rel="noopener noreferrer" className="rv btn btn-flame self-start md:self-auto">
              <InstagramIcon className="h-4 w-4" /> Follow us {restaurant.links.instagramHandle}
            </a>
          </div>
        )}

        {showFilters && (
          <div className="rv no-scrollbar -mx-5 mb-10 flex gap-2 overflow-x-auto px-5 md:mx-0 md:mb-14 md:flex-wrap md:overflow-visible md:px-0" role="tablist" aria-label="Filter the gallery">
            {[["all", all.length] as const, ...counts].map(([key, n]) => {
              const active = filter === key;
              return (
                <button
                  key={key}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(key)}
                  className={`group relative shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold tracking-wide transition-colors ${
                    active ? "text-char" : "text-offwhite/75 hover:text-offwhite"
                  }`}
                >
                  {active && <motion.span layoutId="gal-pill" className="absolute inset-0 rounded-full bg-gold" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
                  {!active && <span className="absolute inset-0 rounded-full ring-1 ring-offwhite/15 transition group-hover:ring-offwhite/40" />}
                  <span className="relative">
                    {key === "all" ? "Everything" : CATEGORY_LABEL[key]} <span className={active ? "text-char/60" : "text-offwhite/40"}>{n}</span>
                  </span>
                </button>
              );
            })}
          </div>
        )}

        <motion.ul layout className="grid auto-rows-[140px] grid-cols-2 gap-3 [grid-auto-flow:dense] sm:auto-rows-[170px] md:auto-rows-[190px] md:grid-cols-3 md:gap-5 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {items.map((g, i) => (
              <motion.li
                key={g.src}
                layout
                initial={{ opacity: 0, y: 40, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                viewport={{ once: true, margin: "-8% 0px" }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: (i % 4) * 0.05 }}
                className={span(g, Boolean(limit) && !showFilters && i >= 5)}
              >
                <Tile g={g} index={all.indexOf(g) + 1} onOpen={() => setOpen(i)} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        {moreHref && gallery.length > all.length && (
          <div className="mt-14 flex flex-col items-center gap-4 text-center md:mt-20">
            <p className="font-serif text-xl italic text-cream md:text-2xl">There&apos;s plenty more where that came from.</p>
            <Link href={moreHref} className="btn btn-flame group">
              See the full gallery
              <span className="rounded-full bg-char/15 px-2.5 py-0.5 text-xs">+{gallery.length - all.length}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        )}
      </Reveal>

      <AnimatePresence>
        {cur && open !== null && (
          <Lightbox items={items} index={open} cur={cur} onClose={close} onStep={step} onJump={setOpen} />
        )}
      </AnimatePresence>
    </section>
  );
}

function Tile({ g, index, onOpen }: { g: GalleryItem; index: number; onOpen: () => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  const hero = g.size === "hero";
  const onMove = (e: React.PointerEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    ref.current!.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
    ref.current!.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
  };
  return (
    <button
      ref={ref}
      onClick={onOpen}
      onPointerMove={onMove}
      className="gal-tile group relative block h-full w-full overflow-hidden rounded-[1.25rem] bg-offwhite/5 text-left ring-1 ring-offwhite/10 transition-[box-shadow,transform] duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(233,149,38,0.55)] hover:ring-gold/50 md:rounded-[1.75rem]"
      aria-label={`Open ${g.type === "video" ? "video" : "photo"}: ${g.label}`}
    >
      {g.type === "video" ? (
        <AutoVideo src={g.src} poster={g.poster ?? ""} label={g.alt} className="transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]" />
      ) : (
        <Image
          src={g.src}
          alt={g.alt}
          fill
          sizes={hero ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 25vw"}
          className="object-cover transition-[transform,filter] duration-[1.2s] ease-out group-hover:scale-[1.08] group-hover:saturate-[1.15]"
        />
      )}

      {/* cursor spotlight + bottom fade */}
      <span aria-hidden className="gal-spot absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/20" />

      <span className="absolute left-3 top-3 font-mono text-[0.65rem] tracking-[0.25em] text-offwhite/70 md:left-4 md:top-4">No. {pad(index)}</span>
      {g.type === "video" ? (
        <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-black/45 ring-1 ring-offwhite/25 backdrop-blur md:right-4 md:top-4">
          <Play className="h-3.5 w-3.5 translate-x-px fill-current" />
        </span>
      ) : (
        g.category && (
          <span className="absolute right-3 top-3 hidden rounded-full bg-black/40 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-gold ring-1 ring-gold/30 backdrop-blur sm:block md:right-4 md:top-4">
            {CATEGORY_LABEL[g.category]}
          </span>
        )
      )}

      <span className="absolute inset-x-3 bottom-3 md:inset-x-5 md:bottom-5">
        <span className={`display block text-offwhite ${hero ? "text-4xl md:text-6xl" : "text-lg sm:text-xl md:text-2xl"}`}>{g.label}</span>
        {g.caption && (
          <span
            className={`mt-2 block max-w-md text-xs leading-relaxed text-offwhite/80 md:text-sm ${
              hero ? "" : "max-h-0 overflow-hidden opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100"
            }`}
          >
            {g.caption}
          </span>
        )}
      </span>
    </button>
  );
}

function Lightbox({
  items,
  index,
  cur,
  onClose,
  onStep,
  onJump,
}: {
  items: GalleryItem[];
  index: number;
  cur: GalleryItem;
  onClose: () => void;
  onStep: (d: number) => void;
  onJump: (i: number) => void;
}) {
  const dish = cur.menuId ? menuById(cur.menuId) : undefined;
  const price = dish ? formatPrice(dish.price) : null;
  const catName = dish ? menu.categories.find((c) => c.id === dish.category)?.name : undefined;
  const strip = useRef<HTMLDivElement>(null);

  useEffect(() => {
    strip.current?.querySelector<HTMLElement>(`[data-i="${index}"]`)?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  }, [index]);

  return (
    <motion.div
      className="fixed inset-0 z-[85] flex flex-col bg-black/95 backdrop-blur"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label={cur.label}
    >
      <div className="flex items-center justify-between px-5 pt-5 md:px-8">
        <span className="font-mono text-xs tracking-[0.3em] text-offwhite/60">
          {pad(index + 1)} / {pad(items.length)}
        </span>
        <button onClick={onClose} className="grid h-12 w-12 place-items-center rounded-full bg-offwhite/10 hover:bg-offwhite hover:text-char" aria-label="Close">
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 flex-col items-center gap-6 px-4 py-4 md:flex-row md:justify-center md:gap-12 md:px-24" onClick={onClose}>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onStep(-1);
          }}
          className="absolute left-3 top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-offwhite/10 hover:bg-offwhite hover:text-char md:left-8"
          aria-label="Previous"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onStep(1);
          }}
          className="absolute right-3 top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-offwhite/10 hover:bg-offwhite hover:text-char md:right-8"
          aria-label="Next"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        <motion.div
          key={cur.src}
          initial={{ opacity: 0, scale: 0.96, x: 30 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.25}
          onDragEnd={(_, info) => {
            if (info.offset.x < -70) onStep(1);
            else if (info.offset.x > 70) onStep(-1);
          }}
          className="relative flex min-h-0 max-w-full flex-1 items-center justify-center md:flex-none"
          onClick={(e) => e.stopPropagation()}
        >
          {cur.type === "video" ? (
            <video src={cur.src} poster={cur.poster} controls autoPlay muted loop playsInline className="max-h-[62vh] w-auto rounded-2xl ring-1 ring-offwhite/10 md:max-h-[74vh]" aria-label={cur.alt} />
          ) : (
            <Image
              src={cur.src}
              alt={cur.alt}
              width={cur.w}
              height={cur.h}
              sizes="(max-width: 768px) 92vw, 55vw"
              className="h-auto max-h-[62vh] w-auto rounded-2xl object-contain ring-1 ring-offwhite/10 md:max-h-[74vh]"
              draggable={false}
              priority
            />
          )}
        </motion.div>

        <motion.aside
          key={`${cur.src}-info`}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="w-full max-w-sm shrink-0 text-center md:text-left"
          onClick={(e) => e.stopPropagation()}
        >
          {cur.category && <p className="eyebrow mb-3 text-flame">{CATEGORY_LABEL[cur.category]}</p>}
          <h3 className="display text-4xl md:text-6xl">{cur.label}</h3>
          {cur.caption && <p className="mt-4 text-sm leading-relaxed text-offwhite/75 md:text-base">{cur.caption}</p>}
          {dish && (
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 md:justify-start">
              <Link href={`/menu#${dish.category}`} onClick={onClose} className="btn btn-ghost">
                {dish.name}
                {price ? ` · ${price}` : ""} <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a href={restaurant.links.order} target="_blank" rel="noopener noreferrer" className="btn btn-flame">
                Order pickup
              </a>
            </div>
          )}
          {dish && catName && <p className="mt-3 text-xs text-offwhite/45">On the menu under {catName}</p>}
        </motion.aside>
      </div>

      {/* filmstrip */}
      <div ref={strip} className="no-scrollbar shrink-0 overflow-x-auto px-5 pb-5 pt-2 md:px-8">
        <div className="mx-auto flex w-max gap-2">
        {items.map((g, i) => (
          <button
            key={g.src}
            data-i={i}
            onClick={() => onJump(i)}
            className={`relative h-14 w-14 shrink-0 overflow-hidden rounded-lg transition md:h-16 md:w-16 ${
              i === index ? "ring-2 ring-gold" : "opacity-45 ring-1 ring-offwhite/10 hover:opacity-90"
            }`}
            aria-label={`Show ${g.label}`}
            aria-current={i === index}
          >
            <Image src={g.type === "video" ? (g.poster ?? g.src) : g.src} alt="" fill sizes="64px" className="object-cover" />
            {g.type === "video" && <Play className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 fill-current" />}
          </button>
        ))}
        </div>
      </div>
    </motion.div>
  );
}
