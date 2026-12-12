"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { formatPrice, menuById, restaurant, signature } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function SignatureDishes() {
  const ref = useRef<HTMLDivElement>(null);
  const dishes = signature.flatMap((entry) => {
    const item = menuById(entry.menuId);
    return item && item.image ? [{ ...entry, item, image: item.image }] : [];
  });

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.utils.toArray<HTMLElement>(".sig-row").forEach((row, i) => {
        const dir = i % 2 === 0 ? -1 : 1;
        const plate = row.querySelector(".sig-plate");
        const num = row.querySelector(".sig-num");
        gsap.fromTo(
          plate,
          { xPercent: 45 * dir, rotate: 28 * dir, scale: 0.78 },
          { xPercent: 0, rotate: 0, scale: 1, ease: "none", scrollTrigger: { trigger: row, start: "top bottom", end: "center 55%", scrub: 1 } },
        );
        gsap.fromTo(num, { yPercent: 40 }, { yPercent: -40, ease: "none", scrollTrigger: { trigger: row, start: "top bottom", end: "bottom top", scrub: true } });
      });
    },
    { scope: ref },
  );

  return (
    <section id="signature" className="relative overflow-hidden bg-char py-28 md:py-40">
      <div className="pointer-events-none absolute -left-40 top-40 h-[40rem] w-[40rem] rounded-full bg-burnt/20 blur-[140px]" />
      <Reveal className="container-x relative">
        <div className="grid items-end gap-10 md:grid-cols-12">
          <SectionHeading eyebrow="Signature Dishes" lines={["Local Roots.", "Global Flavors."]} className="md:col-span-8" />
          <p className="rv max-w-md text-lg leading-relaxed text-offwhite/70 md:col-span-4">
            From classic American favorites to Peruvian-inspired specialties, One West Kitchen brings bold flavors and unforgettable comfort food to the heart of downtown Reno.
          </p>
        </div>
      </Reveal>

      <div ref={ref} className="container-x relative mt-20 space-y-24 md:mt-32 md:space-y-40">
        {dishes.map((d, i) => {
          const price = formatPrice(d.item.price);
          const flip = i % 2 === 1;
          return (
            <Reveal key={d.menuId} className="sig-row relative grid items-center gap-10 md:grid-cols-12 md:gap-16">
              <div className={`relative md:col-span-6 ${flip ? "md:order-2" : ""}`}>
                <span
                  className={`sig-num display pointer-events-none absolute -top-16 z-0 text-[11rem] text-offwhite/[0.06] md:text-[16rem] ${flip ? "right-0" : "left-0"}`}
                  aria-hidden="true"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="sig-plate relative z-10 mx-auto aspect-square w-full max-w-[34rem]">
                  <div className="absolute inset-[8%] rounded-full bg-gradient-to-br from-flame/40 via-burnt/30 to-burgundy/40 blur-3xl" />
                  <div className="relative h-full w-full overflow-hidden rounded-full border-[10px] border-offwhite/10 shadow-[0_50px_80px_-20px_rgba(0,0,0,0.8)]">
                    <Image
                      src={d.image}
                      alt={d.item.imageAlt ?? d.item.name}
                      fill
                      sizes="(max-width: 768px) 90vw, 40vw"
                      className="object-cover transition-transform duration-[1.2s] ease-out hover:scale-110"
                    />
                  </div>
                  {price && (
                    <div className="absolute -bottom-2 right-6 grid h-24 w-24 rotate-12 place-items-center rounded-full bg-gold text-center text-char shadow-xl md:h-28 md:w-28">
                      <span className="display text-2xl md:text-3xl">{price}</span>
                    </div>
                  )}
                </div>
              </div>
              <div className={`relative md:col-span-6 ${flip ? "md:order-1" : ""}`}>
                <p className="rv font-serif text-xl italic text-gold">{d.tagline}</p>
                <h3 className="display mt-3 overflow-hidden text-6xl md:text-8xl">
                  <span className="rv-line block">{d.item.name}</span>
                </h3>
                <p className="rv mt-6 max-w-lg text-lg leading-relaxed text-offwhite/75">{d.copy}</p>
                <div className="rv mt-8 flex flex-wrap gap-3">
                  <a href={restaurant.links.order} target="_blank" rel="noopener noreferrer" className="btn btn-flame">
                    Order Pickup <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <Link href={`/menu#${d.item.category}`} className="btn btn-ghost text-offwhite">
                    See on menu
                  </Link>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
