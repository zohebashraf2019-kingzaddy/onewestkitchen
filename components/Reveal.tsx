"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Wrap a section; any descendant with `.rv` fades/slides up on scroll,
 * `.rv-line` (inside an overflow-hidden parent) slides up like a mask reveal,
 * `.rv-img` un-clips from the bottom.
 */
export default function Reveal({ children, className = "", id }: { children: React.ReactNode; className?: string; id?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const el = ref.current;
      if (!el) return;
      const sel = gsap.utils.selector(el);
      sel(".rv-line").forEach((l: Element) =>
        gsap.from(l, { yPercent: 110, duration: 1.1, ease: "power4.out", scrollTrigger: { trigger: l, start: "top 90%" } }),
      );
      gsap.set(sel(".rv"), { autoAlpha: 0 });
      ScrollTrigger.batch(sel(".rv"), {
        start: "top 88%",
        once: true,
        onEnter: (batch) => gsap.fromTo(batch, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, stagger: 0.08, duration: 0.9, ease: "power3.out" }),
      });
      sel(".rv-img").forEach((img: Element) =>
        gsap.fromTo(
          img,
          { clipPath: "inset(100% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "power4.inOut", scrollTrigger: { trigger: img, start: "top 85%" } },
        ),
      );
    },
    { scope: ref },
  );
  return (
    <div ref={ref} className={className} id={id}>
      {children}
    </div>
  );
}
