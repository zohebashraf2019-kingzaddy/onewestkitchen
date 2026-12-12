"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import FloatingIngredients from "./FloatingIngredients";
import MagneticButton from "./MagneticButton";
import { heroSlides, restaurant } from "@/lib/data";
import type { HeroSlide } from "@/lib/types";

gsap.registerPlugin(useGSAP);

const SLIDE_MS = 7;

/* Burger layer offsets as yPercent of the layer canvas: exploded (natural) vs assembled. */
const BURGER_ASSEMBLED = [13, 7.5, 3, -0.5, -4];
const BURGER_EXPLODED = [-6, -3, -1, 1.5, 4];

function Visual({ slide, priority }: { slide: HeroSlide; priority: boolean }) {
  const v = slide.visual;
  if (v.type === "burger") {
    return (
      <div className="burger relative mx-auto h-full" style={{ aspectRatio: `${v.width} / ${v.height}` }} role="img" aria-label={v.alt}>
        {v.layers.map((src, i) => (
          <Image
            key={src}
            src={src}
            alt=""
            fill
            priority={priority}
            sizes="(max-width: 768px) 60vw, 30vw"
            className="burger-layer object-contain drop-shadow-[0_30px_30px_rgba(60,20,0,0.45)]"
            style={{ zIndex: 10 - i }}
          />
        ))}
      </div>
    );
  }
  if (v.type === "plate") {
    return (
      <div className="relative mx-auto aspect-square h-full max-h-full">
        <div className="absolute inset-[6%] translate-y-[8%] rounded-full bg-black/45 blur-2xl" />
        <div className="plate-spin relative h-full w-full">
          <Image src={v.src} alt={v.alt} fill priority={priority} sizes="(max-width: 768px) 80vw, 45vw" className="object-contain" />
        </div>
      </div>
    );
  }
  if (v.type === "masked") {
    return (
      <div className="relative mx-auto aspect-square h-full max-h-full">
        <Image src={v.src} alt={v.alt} fill priority={priority} sizes="(max-width: 768px) 90vw, 50vw" className="mask-soft object-cover" />
      </div>
    );
  }
  return (
    <div className="relative mx-auto max-h-full w-[80%] md:w-full" style={{ aspectRatio: `${v.width} / ${v.height}` }}>
      <div className="absolute inset-x-[10%] bottom-[2%] h-[22%] rounded-[50%] bg-black/55 blur-2xl" />
      <Image
        src={v.src}
        alt={v.alt}
        fill
        priority={priority}
        sizes="(max-width: 768px) 95vw, 55vw"
        className="object-contain drop-shadow-[0_40px_40px_rgba(0,0,0,0.45)]"
      />
    </div>
  );
}

export default function CinematicHero() {
  const slides = heroSlides;
  const root = useRef<HTMLElement>(null);
  const current = useRef(0);
  const busy = useRef(false);
  const progress = useRef<gsap.core.Tween | null>(null);
  const loops = useRef<gsap.core.Animation[]>([]);
  const reduce = useRef(false);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);

  const q = useCallback((sel: string) => gsap.utils.toArray<HTMLElement>(root.current?.querySelectorAll(sel) ?? []), []);
  const at = useCallback((sel: string, i: number) => q(`${sel}[data-i="${i}"]`), [q]);

  /** Per-slide ambient loops: burger assembly, steam etc. */
  const startLoops = useCallback(
    (i: number) => {
      loops.current.forEach((l) => l.kill());
      loops.current = [];
      if (reduce.current) return;
      const slide = slides[i];
      if (slide.visual.type === "burger") {
        const layers = at(".hero-visual", i)[0]?.querySelectorAll<HTMLElement>(".burger-layer");
        if (!layers) return;
        const tl = gsap.timeline({ repeat: -1, yoyo: true, repeatDelay: 0.9, delay: 0.5 });
        layers.forEach((el, li) => {
          tl.fromTo(
            el,
            { yPercent: BURGER_EXPLODED[li] },
            { yPercent: BURGER_ASSEMBLED[li], duration: 1.1, ease: "power3.inOut" },
            li * 0.07,
          );
        });
        loops.current.push(tl);
      }
    },
    [at, slides],
  );

  const startProgress = useCallback(
    (i: number) => {
      progress.current?.kill();
      q(".hero-progress-fill").forEach((el, k) => gsap.set(el, { scaleX: k < i ? 1 : 0 }));
      if (reduce.current) return;
      const fill = q(".hero-progress-fill")[i];
      progress.current = gsap.fromTo(
        fill,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: SLIDE_MS,
          ease: "none",
          paused: pausedRef.current,
          onComplete: () => goRef.current((current.current + 1) % slides.length, 1),
        },
      );
    },
    [q, slides.length],
  );

  const goRef = useRef<(next: number, dir: 1 | -1) => void>(() => {});

  const go = useCallback(
    (next: number, dir: 1 | -1) => {
      const prev = current.current;
      if (next === prev || busy.current) return;
      busy.current = true;
      current.current = next;
      setIndex(next);
      const d = reduce.current ? 0 : 1;

      const tl = gsap.timeline({
        defaults: { ease: "power4.out" },
        onComplete: () => {
          busy.current = false;
          gsap.set(at(".hero-bg", prev), { autoAlpha: 0, zIndex: 0 });
          gsap.set(at(".hero-bg", next), { zIndex: 1 });
        },
      });

      // background wipe
      tl.set(at(".hero-bg", next), { autoAlpha: 1, zIndex: 2, clipPath: "circle(0% at 68% 52%)" })
        .to(at(".hero-bg", next), { clipPath: "circle(150% at 68% 52%)", duration: 1.2 * d, ease: "power3.inOut" }, 0);

      // giant word
      tl.to(at(".hero-word", prev)[0]?.querySelectorAll(".ch") ?? [], { yPercent: -110 * dir, stagger: 0.025 * d, duration: 0.5 * d, ease: "power3.in" }, 0)
        .set(at(".hero-word", prev), { autoAlpha: 0 })
        .set(at(".hero-word", next), { autoAlpha: 1 }, 0.3 * d)
        .fromTo(
          at(".hero-word", next)[0]?.querySelectorAll(".ch") ?? [],
          { yPercent: 110 * dir },
          { yPercent: 0, stagger: 0.035 * d, duration: 0.9 * d },
          0.35 * d,
        );

      // food
      tl.to(at(".hero-food", prev), { xPercent: -70 * dir, rotate: -30 * dir, scale: 0.6, autoAlpha: 0, duration: 0.7 * d, ease: "power3.in" }, 0)
        .fromTo(
          at(".hero-food", next),
          { xPercent: 80 * dir, rotate: 40 * dir, scale: 0.55, autoAlpha: 0 },
          { xPercent: 0, rotate: 0, scale: 1, autoAlpha: 1, duration: 1.3 * d, ease: "expo.out" },
          0.45 * d,
        )
        .set(at(".hero-visual", prev), { autoAlpha: 0 })
        .set(at(".hero-visual", next), { autoAlpha: 1 }, 0.4 * d)
        .fromTo(
          at(".hero-visual", next)[0]?.querySelectorAll(".hero-ing") ?? [],
          { scale: 0, rotate: -90 * dir, autoAlpha: 0 },
          { scale: 1, rotate: 0, autoAlpha: 1, stagger: 0.06 * d, duration: 0.9 * d, ease: "back.out(2)" },
          0.75 * d,
        );

      // copy
      tl.to(at(".hero-copy", prev), { autoAlpha: 0, y: -24, duration: 0.4 * d, ease: "power2.in" }, 0)
        .set(at(".hero-copy", next), { autoAlpha: 1, y: 0 }, 0.5 * d)
        .fromTo(
          at(".hero-copy", next)[0]?.querySelectorAll(".line") ?? [],
          { yPercent: 110 },
          { yPercent: 0, stagger: 0.08 * d, duration: 0.9 * d },
          0.55 * d,
        )
        .fromTo(
          at(".hero-copy", next)[0]?.querySelectorAll(".fade") ?? [],
          { autoAlpha: 0, y: 20 },
          { autoAlpha: 1, y: 0, stagger: 0.08 * d, duration: 0.7 * d },
          0.8 * d,
        );

      startLoops(next);
      startProgress(next);
    },
    [at, startLoops, startProgress],
  );
  goRef.current = go;

  useGSAP(
    () => {
      reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      // initial state
      slides.forEach((_, i) => {
        const on = i === 0;
        gsap.set(at(".hero-bg", i), { autoAlpha: on ? 1 : 0, zIndex: on ? 1 : 0 });
        gsap.set(at(".hero-word", i), { autoAlpha: on ? 1 : 0 });
        gsap.set(at(".hero-visual", i), { autoAlpha: on ? 1 : 0 });
        gsap.set(at(".hero-copy", i), { autoAlpha: on ? 1 : 0 });
      });

      if (!reduce.current) {
        // intro for slide 0
        const intro = gsap.timeline({ delay: 0.2 });
        intro
          .from(at(".hero-word", 0)[0]?.querySelectorAll(".ch") ?? [], { yPercent: 110, stagger: 0.04, duration: 1.1, ease: "power4.out" })
          .from(at(".hero-food", 0), { scale: 0.7, rotate: -20, autoAlpha: 0, duration: 1.4, ease: "expo.out" }, 0.2)
          .from(at(".hero-visual", 0)[0]?.querySelectorAll(".hero-ing") ?? [], { scale: 0, autoAlpha: 0, stagger: 0.07, duration: 0.8, ease: "back.out(2)" }, 0.5)
          .from(at(".hero-copy", 0)[0]?.querySelectorAll(".line") ?? [], { yPercent: 110, stagger: 0.08, duration: 0.9, ease: "power4.out" }, 0.4)
          .from(at(".hero-copy", 0)[0]?.querySelectorAll(".fade") ?? [], { autoAlpha: 0, y: 20, stagger: 0.08, duration: 0.7 }, 0.7);

        // ambient: floating ingredients, spinning plates, gentle food bob
        q(".ing-float").forEach((el, i) => {
          gsap.to(el, {
            y: gsap.utils.random(-22, 22),
            rotate: gsap.utils.random(-25, 25),
            duration: gsap.utils.random(2.6, 4.2),
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: i * 0.1,
          });
        });
        q(".plate-spin").forEach((el) => gsap.to(el, { rotate: 360, duration: 48, repeat: -1, ease: "none" }));
        q(".food-bob").forEach((el) => gsap.to(el, { y: -14, duration: 2.8, repeat: -1, yoyo: true, ease: "sine.inOut" }));

        // mouse parallax (fine pointers only)
        const depthEls = q("[data-depth]").map((el) => ({
          x: gsap.quickTo(el, "x", { duration: 0.9, ease: "power3.out" }),
          y: gsap.quickTo(el, "y", { duration: 0.9, ease: "power3.out" }),
          d: Number(el.dataset.depth || 1),
        }));
        const onMove = (e: PointerEvent) => {
          if (e.pointerType !== "mouse") return;
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          depthEls.forEach((o) => {
            o.x(nx * o.d * 36);
            o.y(ny * o.d * 26);
          });
        };
        window.addEventListener("pointermove", onMove);

        startLoops(0);
        startProgress(0);

        const onVis = () => {
          if (document.hidden) progress.current?.pause();
          else if (!pausedRef.current) progress.current?.resume();
        };
        document.addEventListener("visibilitychange", onVis);

        return () => {
          window.removeEventListener("pointermove", onMove);
          document.removeEventListener("visibilitychange", onVis);
          loops.current.forEach((l) => l.kill());
          progress.current?.kill();
        };
      }
    },
    { scope: root },
  );

  // keep progress in sync with pause button
  useEffect(() => {
    pausedRef.current = paused;
    if (paused) progress.current?.pause();
    else progress.current?.resume();
  }, [paused]);

  const next = () => go((current.current + 1) % slides.length, 1);
  const prev = () => go((current.current - 1 + slides.length) % slides.length, -1);

  // swipe
  const startX = useRef<number | null>(null);
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") startX.current = e.clientX;
  };
  const onPointerUp = (e: React.PointerEvent) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    startX.current = null;
    if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
  };

  const s = slides[index];

  return (
    <section
      ref={root}
      className={`relative w-full overflow-hidden bg-char ${restaurant.announcement.enabled ? "h-[calc(100svh-2rem)]" : "h-[100svh]"} min-h-[600px]`}
      aria-roledescription="carousel"
      aria-label="Signature dishes"
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") next();
        if (e.key === "ArrowLeft") prev();
      }}
    >
      <h1 className="sr-only">One West Kitchen — American comfort food and Peruvian-inspired specialties in downtown Reno</h1>

      {/* backgrounds */}
      {slides.map((sl, i) => (
        <div
          key={sl.id}
          className="hero-bg absolute inset-0"
          data-i={i}
          style={{
            background: `radial-gradient(circle at 68% 52%, ${sl.colors[0]} 0%, ${sl.colors[1]} 42%, ${sl.colors[2]} 92%)`,
            opacity: i === 0 ? 1 : 0,
          }}
          aria-hidden="true"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_45%,rgba(255,220,150,0.28),transparent_40%)] mix-blend-screen" />
        </div>
      ))}

      {/* giant words */}
      {slides.map((sl, i) => (
        <div
          key={sl.id}
          className="hero-word pointer-events-none absolute inset-x-0 top-[17%] z-[3] select-none overflow-hidden text-center md:top-1/2 md:-translate-y-[58%]"
          data-i={i}
          style={{ opacity: i === 0 ? 1 : 0 }}
          aria-hidden="true"
        >
          <span data-depth="0.4" className="display inline-flex text-[25vw] leading-[0.8] md:text-[22vw]" style={{ color: sl.accent }}>
            {sl.word.split("").map((c, k) => (
              <span key={k} className="ch inline-block">
                {c}
              </span>
            ))}
          </span>
        </div>
      ))}

      {/* bottom scrim for copy legibility */}
      <div className="pointer-events-none absolute inset-0 z-[4] bg-[linear-gradient(to_top,rgba(10,6,4,0.78),rgba(10,6,4,0.15)_45%,transparent_70%)] md:bg-[linear-gradient(to_right,rgba(10,6,4,0.62),transparent_48%)]" />

      {/* food stage */}
      <div className="absolute inset-x-0 top-[20%] z-[5] mx-auto h-[34%] w-[92%] md:inset-auto md:right-[3%] md:top-[16%] md:h-[66%] md:w-[56%]">
        {slides.map((sl, i) => (
          <div key={sl.id} className="hero-visual absolute inset-0" data-i={i} style={{ opacity: i === 0 ? 1 : 0 }}>
            <FloatingIngredients kinds={sl.ingredients} />
            <div className="absolute inset-0 flex items-center justify-center" data-depth="1">
              <div className="hero-food flex h-full w-full items-center justify-center" data-i={i}>
                <div className="food-bob relative flex h-full w-full items-center justify-center">
                  <Visual slide={sl} priority={i === 0} />
                  {sl.steam && (
                    <div className="pointer-events-none absolute inset-x-[25%] -top-[10%] h-[60%]" aria-hidden="true">
                      <span className="steam left-[10%] top-[30%]" />
                      <span className="steam left-[42%] top-[20%]" style={{ animationDelay: "1.3s" }} />
                      <span className="steam left-[72%] top-[34%]" style={{ animationDelay: "2.5s" }} />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* copy */}
      <div className="absolute inset-x-0 bottom-[9.5rem] z-[6] md:bottom-auto md:top-1/2 md:-translate-y-[38%]">
        <div className="container-x relative">
          {slides.map((sl, i) => (
            <div
              key={sl.id}
              className={`hero-copy max-w-xl ${i === 0 ? "relative" : "absolute inset-x-[clamp(1.1rem,4vw,3rem)] top-0"}`}
              data-i={i}
              style={{ opacity: i === 0 ? 1 : 0 }}
              aria-hidden={i !== index}
            >
              <p className="fade eyebrow mb-4 text-gold">{sl.kicker}</p>
              <h2 className="display text-[13vw] text-offwhite drop-shadow-[0_6px_30px_rgba(0,0,0,0.35)] sm:text-6xl lg:text-7xl xl:text-8xl">
                {sl.headline.map((l) => (
                  <span key={l} className="block overflow-hidden pb-1">
                    <span className="line block">{l}</span>
                  </span>
                ))}
              </h2>
              <p className="fade mt-5 hidden max-w-md text-base leading-relaxed text-offwhite/85 sm:block md:text-lg">{sl.description}</p>
              <div className="fade mt-7 flex flex-wrap gap-3">
                <Link href="/menu" className="btn btn-ghost text-offwhite" tabIndex={i === index ? 0 : -1}>
                  Explore Our Menu <ArrowRight className="h-4 w-4" />
                </Link>
                <MagneticButton
                  href={restaurant.links.order}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-flame"
                  tabIndex={i === index ? 0 : -1}
                >
                  Order Online
                </MagneticButton>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* controls */}
      <div className="absolute inset-x-0 bottom-[5.5rem] z-[7] md:bottom-8">
        <div className="container-x flex items-end justify-between gap-6">
          <div className="flex flex-1 items-center gap-4">
            <span className="display text-2xl text-offwhite tabular-nums">
              {String(index + 1).padStart(2, "0")}
              <span className="text-offwhite/40"> / {String(slides.length).padStart(2, "0")}</span>
            </span>
            <div className="flex max-w-md flex-1 gap-2" role="tablist" aria-label="Choose a dish">
              {slides.map((sl, i) => (
                <button
                  key={sl.id}
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Show ${sl.dish}`}
                  onClick={() => go(i, i > current.current ? 1 : -1)}
                  className="group relative h-6 flex-1"
                >
                  <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 overflow-hidden rounded-full bg-offwhite/25">
                    <span className="hero-progress-fill absolute inset-0 origin-left scale-x-0 bg-gold" />
                  </span>
                  <span className="pointer-events-none absolute -top-6 left-0 hidden whitespace-nowrap text-[0.65rem] font-bold uppercase tracking-widest text-offwhite/0 transition-colors group-hover:text-offwhite/80 md:block">
                    {sl.dish}
                  </span>
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPaused((p) => !p)}
              className="grid h-12 w-12 place-items-center rounded-full border border-offwhite/30 text-offwhite hover:bg-offwhite hover:text-char"
              aria-label={paused ? "Play slideshow" : "Pause slideshow"}
            >
              {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            </button>
            <button onClick={prev} className="grid h-12 w-12 place-items-center rounded-full border border-offwhite/30 text-offwhite hover:bg-offwhite hover:text-char" aria-label="Previous dish">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button onClick={next} className="grid h-12 w-12 place-items-center rounded-full bg-offwhite text-char hover:bg-gold" aria-label="Next dish">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        Now showing: {s.dish}. {s.description}
      </p>
    </section>
  );
}
