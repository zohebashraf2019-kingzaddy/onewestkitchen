"use client";

import { useRef } from "react";
import { gsap } from "gsap";

type Props = React.AnchorHTMLAttributes<HTMLAnchorElement> & { strength?: number };

/** An anchor that gently follows the cursor on fine-pointer devices. */
export default function MagneticButton({ strength = 0.35, children, className = "", ...rest }: Props) {
  const ref = useRef<HTMLAnchorElement>(null);

  const onMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = ref.current.getBoundingClientRect();
    gsap.to(ref.current, {
      x: (e.clientX - (r.left + r.width / 2)) * strength,
      y: (e.clientY - (r.top + r.height / 2)) * strength,
      duration: 0.4,
      ease: "power3.out",
    });
  };
  const onLeave = () => {
    if (ref.current) gsap.to(ref.current, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.4)" });
  };

  return (
    <a ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} className={className} {...rest}>
      {children}
    </a>
  );
}
