"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";

/** Branded intro (< 2s). Shows once per session, skippable, skipped entirely for reduced motion. */
export default function LoadingScreen() {
  const [show, setShow] = useState(true);
  const root = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try {
      seen = sessionStorage.getItem("owk-intro") === "1";
      sessionStorage.setItem("owk-intro", "1");
    } catch {
      /* ignore */
    }
    if (reduce || seen) {
      setShow(false);
      return;
    }
    const el = root.current;
    if (!el) return;
    const q = gsap.utils.selector(el);
    window.__lenis?.stop();
    const t = gsap.timeline({
      onComplete: () => {
        window.__lenis?.start();
        setShow(false);
      },
    });
    t.fromTo(q(".intro-logo"), { scale: 0.7, opacity: 0, filter: "blur(10px)" }, { scale: 1, opacity: 1, filter: "blur(0px)", duration: 0.5, ease: "power3.out" })
      .fromTo(q(".intro-flame"), { scaleY: 0, opacity: 0 }, { scaleY: 1, opacity: 1, duration: 0.35, ease: "back.out(3)", transformOrigin: "50% 100%" }, "-=0.2")
      .fromTo(q(".intro-char"), { yPercent: 110 }, { yPercent: 0, stagger: 0.015, duration: 0.35, ease: "power4.out" }, "-=0.25")
      .to(q(".intro-panel"), { yPercent: -100, duration: 0.55, ease: "power4.inOut" }, "+=0.2")
      .to(q(".intro-content"), { opacity: 0, y: -40, duration: 0.3 }, "<");
    tl.current = t;
    return () => {
      t.kill();
      window.__lenis?.start();
    };
  }, []);

  const skip = () => {
    tl.current?.progress(1);
    window.__lenis?.start();
    setShow(false);
  };

  if (!show) return null;
  const text = "PROUDLY SERVING THE 775";

  return (
    <div ref={root} className="fixed inset-0 z-[90]" role="status" aria-label="Loading One West Kitchen">
      <div className="intro-panel absolute inset-0 bg-char">
        <div className="absolute inset-x-0 bottom-0 h-2 bg-gradient-to-r from-burgundy via-flame to-gold" />
      </div>
      <div className="intro-content absolute inset-0 flex flex-col items-center justify-center">
        <div className="relative">
          <span className="smoke left-1/2 top-0 -translate-x-1/2" aria-hidden="true" />
          <span className="smoke left-[60%] top-4" style={{ animationDelay: "0.6s" }} aria-hidden="true" />
          <div className="intro-flame absolute -top-6 right-6 h-24 w-24 rounded-full bg-[radial-gradient(circle,rgba(233,149,38,0.75),transparent_65%)] blur-md" aria-hidden="true" />
          <Image src="/branding/logo-mark-light.png" alt="One West Kitchen" width={780} height={710} priority className="intro-logo relative h-40 w-auto md:h-52" />
        </div>
        <p className="mt-8 flex overflow-hidden display text-xl tracking-[0.25em] text-gold md:text-2xl" aria-label={text}>
          {text.split("").map((c, i) => (
            <span key={i} className="intro-char inline-block" aria-hidden="true">
              {c === " " ? " " : c}
            </span>
          ))}
        </p>
      </div>
      <button onClick={skip} className="absolute bottom-8 right-8 text-xs font-bold uppercase tracking-[0.3em] text-offwhite/60 hover:text-flame">
        Skip intro
      </button>
    </div>
  );
}
