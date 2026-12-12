import Image from "next/image";
import { Armchair, Navigation, Package, ShoppingBag } from "lucide-react";
import { restaurant } from "@/lib/data";
import story from "@/data/story.json";
import { FlameIcon } from "./Icons";
import Reveal from "./Reveal";

const ICONS = [FlameIcon, Package, Armchair];

/** The motto band: restaurant-quality food, packed to go, with seats waiting inside. */
export default function PromiseBand() {
  const [first, second] = restaurant.slogan.split(". ").map((s, i, a) => (i < a.length - 1 ? `${s}.` : s));
  return (
    <section id="promise" className="relative overflow-hidden bg-char py-24 md:py-36">
      <div aria-hidden className="pointer-events-none absolute -right-40 top-10 h-[30rem] w-[30rem] rounded-full bg-burnt/20 blur-[120px]" />
      <Reveal className="container-x relative grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="rv eyebrow text-gold">Our promise</p>
          <h2 className="display mt-5 text-[15vw] leading-[0.88] sm:text-7xl lg:text-[7.5rem]">
            <span className="block overflow-hidden pb-1">
              <span className="rv-line block">{first}</span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span className="rv-line block text-flame">{second}</span>
            </span>
          </h2>
          <p className="rv mt-8 max-w-xl font-serif text-2xl italic leading-snug text-cream">{restaurant.sloganSub}</p>

          <ul className="mt-12 grid gap-6 sm:grid-cols-3">
            {story.values.map((v, i) => {
              const Icon = ICONS[i] ?? FlameIcon;
              return (
                <li key={v.title} className="rv border-t border-offwhite/15 pt-5">
                  <Icon className="h-6 w-6 text-flame" />
                  <h3 className="display mt-4 text-2xl">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-offwhite/65">{v.text}</p>
                </li>
              );
            })}
          </ul>

          <div className="rv mt-12 flex flex-wrap gap-3">
            <a href={restaurant.links.order} target="_blank" rel="noopener noreferrer" className="btn btn-flame">
              <ShoppingBag className="h-4 w-4" /> Order pickup
            </a>
            <a href={restaurant.links.directions} target="_blank" rel="noopener noreferrer" className="btn btn-ghost text-offwhite">
              <Navigation className="h-4 w-4" /> Come grab a seat
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:col-span-5">
          <div className="rv-img relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-[0_60px_80px_-30px_rgba(0,0,0,0.7)]">
            <Image src="/gallery/dining-seats.webp" alt="One West Kitchen dining area with black metal chairs and tables under the red staircase" fill sizes="(max-width: 1024px) 90vw, 35vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <p className="absolute inset-x-6 bottom-6 display text-3xl">Seats waiting inside</p>
          </div>
          <div className="absolute -left-4 -top-5 rotate-[-7deg] rounded-full bg-burgundy px-5 py-3 shadow-xl md:-left-8">
            <span className="display text-lg text-offwhite">Takeout · Dine-in</span>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
