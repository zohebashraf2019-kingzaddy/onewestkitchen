"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { restaurant } from "@/lib/data";
import story from "@/data/story.json";
import Reveal from "./Reveal";
import AutoVideo from "./AutoVideo";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function ChefStory({ full = false }: { full?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.fromTo(".chef-photo", { yPercent: -8 }, { yPercent: 8, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo(".chef-video", { yPercent: 18 }, { yPercent: -12, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo(".chef-big", { xPercent: 10 }, { xPercent: -25, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} id="story" className="relative overflow-hidden bg-offwhite py-28 text-char md:py-40">
      <div className="chef-big display pointer-events-none absolute left-0 top-10 whitespace-nowrap text-[20vw] text-char/[0.05]" aria-hidden="true">
        THE HEART BEHIND THE HEAT
      </div>
      <div className="container-x relative grid items-center gap-16 lg:grid-cols-2">
        <div className="relative mx-auto w-full max-w-xl">
          <div className="rv-img relative aspect-[3/4] overflow-hidden rounded-[2rem] shadow-[0_60px_80px_-30px_rgba(0,0,0,0.5)]">
            <Image
              src="/gallery/chef-walter.webp"
              alt={`${restaurant.owner}, chef and owner of One West Kitchen, in the kitchen`}
              fill
              sizes="(max-width: 1024px) 90vw, 45vw"
              className="chef-photo scale-[1.18] object-cover"
            />
          </div>
          <div className="chef-video absolute -bottom-10 -right-4 w-[42%] overflow-hidden rounded-[1.5rem] border-[6px] border-offwhite shadow-2xl md:-right-10">
            <AutoVideo src="/videos/saltado-wok.mp4" poster="/videos/saltado-wok-poster.jpg" label="Beef saltado being cooked in the One West Kitchen" className="aspect-[9/16]" />
          </div>
          <div className="absolute -left-4 top-8 rotate-[-8deg] rounded-full bg-burgundy px-5 py-3 text-offwhite shadow-xl md:-left-8">
            <span className="display text-xl">Est. {restaurant.established}</span>
          </div>
        </div>

        <Reveal>
          <p className="rv eyebrow text-burnt">Meet the Chef</p>
          <h2 className="display mt-5 text-6xl sm:text-7xl lg:text-8xl">
            {story.headline.map((l, i) => (
              <span key={l} className="block overflow-hidden pb-1">
                <span className={`rv-line block ${i === 1 ? "text-burnt" : ""}`}>{l}</span>
              </span>
            ))}
          </h2>
          <p className="rv mt-8 font-serif text-2xl italic leading-snug text-burgundy">
            {restaurant.owner}, {restaurant.ownerTitle.toLowerCase()}
          </p>
          <div className="rv mt-6 space-y-5 text-lg leading-relaxed text-char/75">
            <p>{story.intro}</p>
            {full && story.paragraphs.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
          </div>
          <div className="rv mt-10 flex flex-wrap gap-3">
            {!full && (
              <Link href="/about" className="btn btn-dark">
                Read our story
              </Link>
            )}
            <a href={restaurant.links.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              Follow {restaurant.links.instagramHandle}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
