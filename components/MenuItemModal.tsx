"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import type { MenuItem } from "@/lib/types";
import { formatPrice, menu, restaurant } from "@/lib/data";
import { useCart } from "./CartContext";

export default function MenuItemModal({ item, onClose }: { item: MenuItem | null; onClose: () => void }) {
  const { add } = useCart();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!item) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    window.__lenis?.stop();
    return () => {
      window.removeEventListener("keydown", onKey);
      window.__lenis?.start();
      prevFocus?.focus();
    };
  }, [item, onClose]);

  const category = item ? menu.categories.find((c) => c.id === item.category)?.name : "";
  const price = item ? formatPrice(item.price) : null;

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className="fixed inset-0 z-[80] grid place-items-end bg-black/70 backdrop-blur-sm sm:place-items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="item-title"
            className="relative max-h-[92dvh] w-full max-w-2xl overflow-y-auto rounded-t-[2rem] bg-[#1b1917] sm:rounded-[2rem]"
            data-lenis-prevent
            initial={{ y: 60, opacity: 0, scale: 0.97 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ type: "spring", damping: 26, stiffness: 260 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeRef}
              onClick={onClose}
              className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-black/50 text-offwhite backdrop-blur hover:bg-offwhite hover:text-char"
              aria-label="Close details"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="relative aspect-[16/10] w-full bg-char">
              {item.image ? (
                <Image src={item.image} alt={item.imageAlt ?? item.name} fill sizes="(max-width: 768px) 100vw, 672px" className="object-cover" style={item.imagePosition ? { objectPosition: item.imagePosition } : undefined} />
              ) : (
                <div className="grid h-full place-items-center">
                  <Image src="/branding/logo-mark-light.png" alt="" width={780} height={710} className="h-28 w-auto opacity-30" />
                </div>
              )}
            </div>
            <div className="p-6 sm:p-8">
              <p className="eyebrow text-flame">{category}</p>
              <div className="mt-2 flex items-start justify-between gap-4">
                <h3 id="item-title" className="display text-5xl">
                  {item.name}
                </h3>
                {price && <span className="display text-3xl text-gold">{price}</span>}
              </div>
              <p className="mt-4 leading-relaxed text-offwhite/75">
                {item.description ?? "Ask us about this one at the counter, or see full details on our online ordering menu."}
              </p>
              <p className="mt-3 text-sm font-semibold text-offwhite/50">
                {item.available ? "Available today" : "Sold out today"}
                {price ? ` · ${restaurant.settings.priceNote}` : ""}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                {item.available && item.orderOnline !== false && (
                  <a href={restaurant.links.order} target="_blank" rel="noopener noreferrer" className="btn btn-flame">
                    Order online
                  </a>
                )}
                {restaurant.settings.demoCartEnabled && item.available && (
                  <button
                    onClick={() => {
                      add(item);
                      onClose();
                    }}
                    className="btn btn-ghost text-offwhite"
                  >
                    Add to order list (demo)
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
