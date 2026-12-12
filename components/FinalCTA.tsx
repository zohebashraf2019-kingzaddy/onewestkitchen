"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { restaurant } from "@/lib/data";
import MagneticButton from "./MagneticButton";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function FinalCTA() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.fromTo(".cta-img", { scale: 1.25 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom bottom", scrub: true } });
      gsap.from(".cta-line", { yPercent: 110, stagger: 0.12, duration: 1.1, ease: "power4.out", scrollTrigger: { trigger: ref.current, start: "top 65%" } });
    },
    { scope: ref },
  );
  return (
    <section ref={ref} className="relative isolate flex min-h-[100svh] items-center overflow-hidden py-32">
      <Image src="/gallery/stacked-burger.webp" alt="" fill sizes="100vw" className="cta-img -z-10 object-cover" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_50%,rgba(20,20,20,0.55),rgba(20,20,20,0.92))]" />
      <div className="container-x text-center">
        <h2 className="display text-[18vw] leading-[0.85] md:text-[12vw]">
          {["Good food.", "Good mood.", "Good Reno."].map((l, i) => (
            <span key={l} className="block overflow-hidden">
              <span className={`cta-line block ${i === 2 ? "text-flame" : ""}`}>{l}</span>
            </span>
          ))}
        </h2>
        <p className="mx-auto mt-8 max-w-xl font-serif text-2xl italic text-cream">Order it to go or grab a seat inside. Your next favorite bite is waiting in downtown Reno.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <MagneticButton href={restaurant.links.order} target="_blank" rel="noopener noreferrer" className="btn btn-flame">
            Order now
          </MagneticButton>
          <Link href="/menu" className="btn btn-ghost text-offwhite">
            Explore the menu
          </Link>
          <a href={restaurant.links.directions} target="_blank" rel="noopener noreferrer" className="btn btn-ghost text-offwhite">
            Get directions
          </a>
        </div>
      </div>
    </section>
  );
}
