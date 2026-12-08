"use client";

import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus, ShoppingBag, X, Info } from "lucide-react";
import { useEffect } from "react";
import { useCart } from "./CartContext";
import { cartTotal, orderUrl } from "@/lib/ordering";
import { restaurant } from "@/lib/data";

export default function CartDrawer() {
  const { lines, open, setOpen, setQty, clear } = useCart();
  const total = cartTotal(lines);
  const hasUnpriced = lines.some((l) => l.price === null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.__lenis?.stop();
    return () => {
      window.removeEventListener("keydown", onKey);
      window.__lenis?.start();
    };
  }, [open, setOpen]);

  if (!restaurant.settings.demoCartEnabled) return null;

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-[70] bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Order list (demo)"
            className="fixed right-0 top-0 z-[71] flex h-dvh w-full max-w-md flex-col bg-offwhite text-char shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 260 }}
          >
            <header className="flex items-center justify-between border-b border-char/10 px-6 py-5">
              <div className="flex items-center gap-3">
                <ShoppingBag className="h-5 w-5 text-burnt" />
                <h2 className="display text-3xl">Your Order List</h2>
              </div>
              <button onClick={() => setOpen(false)} aria-label="Close order list" className="rounded-full p-2 hover:bg-char/5">
                <X className="h-5 w-5" />
              </button>
            </header>

            <div className="mx-6 mt-5 flex gap-3 rounded-2xl bg-gold/30 p-4 text-sm leading-relaxed">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-burgundy" />
              <p>
                <strong>Demo list only — this is not a real order.</strong> No payment is collected here. Use it to plan
                your order, then check out on DoorDash for pickup.
              </p>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5" data-lenis-prevent>
              {lines.length === 0 ? (
                <p className="mt-10 text-center text-char/60">Nothing here yet. Add a few favorites from the menu.</p>
              ) : (
                <ul className="space-y-4">
                  {lines.map((l) => (
                    <li key={l.id} className="flex items-center justify-between gap-4 rounded-2xl bg-white p-4 shadow-sm">
                      <div>
                        <p className="font-bold">{l.name}</p>
                        <p className="text-sm text-char/60">
                          {l.price !== null && restaurant.settings.showPrices ? `$${l.price.toFixed(2)}` : "Price on DoorDash"}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setQty(l.id, l.qty - 1)}
                          aria-label={`Remove one ${l.name}`}
                          className="grid h-8 w-8 place-items-center rounded-full border border-char/15 hover:bg-char hover:text-offwhite"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-6 text-center font-bold" aria-live="polite">
                          {l.qty}
                        </span>
                        <button
                          onClick={() => setQty(l.id, l.qty + 1)}
                          aria-label={`Add one ${l.name}`}
                          className="grid h-8 w-8 place-items-center rounded-full border border-char/15 hover:bg-char hover:text-offwhite"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <footer className="border-t border-char/10 px-6 py-5">
              {restaurant.settings.showPrices && lines.length > 0 && (
                <div className="mb-4 flex items-baseline justify-between">
                  <span className="text-sm text-char/60">Estimated subtotal{hasUnpriced ? " (some items unpriced)" : ""}</span>
                  <span className="display text-3xl">${total.toFixed(2)}</span>
                </div>
              )}
              <a href={orderUrl} target="_blank" rel="noopener noreferrer" className="btn btn-flame w-full">
                Order pickup on DoorDash
              </a>
              {lines.length > 0 && (
                <button onClick={clear} className="mt-3 w-full text-center text-xs font-bold uppercase tracking-widest text-char/50 hover:text-burgundy">
                  Clear list
                </button>
              )}
            </footer>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
