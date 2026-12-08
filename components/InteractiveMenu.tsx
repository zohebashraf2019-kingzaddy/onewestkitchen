"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { ArrowRight, Search, X } from "lucide-react";
import { menu, restaurant } from "@/lib/data";
import type { MenuItem } from "@/lib/types";
import MenuCard from "./MenuCard";
import MenuItemModal from "./MenuItemModal";

const FEATURED = "featured";

type Props = { mode?: "full" | "preview" };

export default function InteractiveMenu({ mode = "full" }: Props) {
  const [active, setActive] = useState<string>(mode === "preview" ? FEATURED : "all");
  const [query, setQuery] = useState("");
  const [detail, setDetail] = useState<MenuItem | null>(null);
  const closeDetail = useCallback(() => setDetail(null), []);
  const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const tabs = useMemo(() => {
    const cats = menu.categories.map((c) => ({ id: c.id, name: c.name }));
    if (mode === "preview") {
      const wanted = ["burgers", "sandos", "all-day-specials", "appetizers"];
      return [{ id: FEATURED, name: "Featured" }, ...cats.filter((c) => wanted.includes(c.id))];
    }
    return [{ id: "all", name: "All" }, { id: FEATURED, name: "Featured" }, ...cats];
  }, [mode]);

  // deep-link: /menu#burgers
  useEffect(() => {
    if (mode !== "full") return;
    const apply = () => {
      const h = decodeURIComponent(window.location.hash.replace("#", ""));
      if (h && menu.categories.some((c) => c.id === h)) setActive(h);
    };
    apply();
    window.addEventListener("hashchange", apply);
    return () => window.removeEventListener("hashchange", apply);
  }, [mode]);

  const q = query.trim().toLowerCase();
  const filtered = useMemo(() => {
    let items = menu.items;
    if (q) {
      items = items.filter((i) => `${i.name} ${i.description ?? ""}`.toLowerCase().includes(q));
    } else if (active === FEATURED) {
      items = items.filter((i) => i.featured);
    } else if (active !== "all") {
      items = items.filter((i) => i.category === active);
    }
    return mode === "preview" ? items.slice(0, 6) : items;
  }, [active, q, mode]);

  const activeCat = menu.categories.find((c) => c.id === active);
  const grouped = mode === "full" && active === "all" && !q;

  const grid = (items: MenuItem[], key: string) => (
    <motion.ul layout={!reduce} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" key={key}>
      <AnimatePresence mode="popLayout">
        {items.map((item, i) => (
          <motion.li
            key={item.id}
            layout={!reduce}
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.45, delay: reduce ? 0 : Math.min(i * 0.04, 0.3), ease: [0.16, 1, 0.3, 1] }}
          >
            <MenuCard item={item} onDetails={setDetail} />
          </motion.li>
        ))}
      </AnimatePresence>
    </motion.ul>
  );

  return (
    <div>
      {/* controls */}
      <div className={`${mode === "full" ? "sticky top-[4.75rem] z-30 -mx-[clamp(1.1rem,4vw,3rem)] bg-char/85 px-[clamp(1.1rem,4vw,3rem)] py-4 backdrop-blur-xl" : ""}`}>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
          <LayoutGroup id={`tabs-${mode}`}>
            <div className="no-scrollbar -mx-1 flex flex-1 gap-2 overflow-x-auto px-1 py-1" role="tablist" aria-label="Menu categories">
              {tabs.map((t) => {
                const on = active === t.id && !q;
                return (
                  <button
                    key={t.id}
                    role="tab"
                    aria-selected={on}
                    onClick={() => {
                      setQuery("");
                      setActive(t.id);
                      if (mode === "full") history.replaceState(null, "", t.id === "all" ? "/menu" : `#${t.id}`);
                    }}
                    className={`relative shrink-0 rounded-full px-4 py-2.5 text-[0.78rem] font-bold uppercase tracking-wider transition-colors ${
                      on ? "text-char" : "text-offwhite/70 hover:text-offwhite"
                    }`}
                  >
                    {on && (
                      <motion.span layoutId={`pill-${mode}`} className="absolute inset-0 rounded-full bg-flame" transition={{ type: "spring", damping: 28, stiffness: 320 }} />
                    )}
                    <span className="relative">{t.name}</span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>
          {mode === "full" && (
            <label className="relative block lg:w-80">
              <span className="sr-only">Search the menu</span>
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-offwhite/50" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search saltado, burgers, wings…"
                className="w-full rounded-full border border-offwhite/15 bg-offwhite/5 py-3 pl-11 pr-10 text-sm text-offwhite placeholder:text-offwhite/40 focus:border-flame focus:outline-none"
              />
              {query && (
                <button onClick={() => setQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-offwhite/60 hover:text-offwhite" aria-label="Clear search">
                  <X className="h-4 w-4" />
                </button>
              )}
            </label>
          )}
        </div>
      </div>

      <div className="mt-8">
        {mode === "full" && restaurant.settings.showPrices && (
          <p className="mb-8 text-xs text-offwhite/45">{restaurant.settings.priceNote}</p>
        )}

        {grouped ? (
          <div className="space-y-20">
            {menu.categories.map((c) => {
              const items = menu.items.filter((i) => i.category === c.id);
              return (
                <section key={c.id} id={c.id} aria-labelledby={`h-${c.id}`} className="scroll-mt-40">
                  <div className="mb-6 flex items-end justify-between gap-6 border-b border-offwhite/10 pb-4">
                    <h2 id={`h-${c.id}`} className="display text-5xl md:text-6xl">
                      {c.name}
                    </h2>
                    <span className="text-sm text-offwhite/40">{items.length ? `${items.length} items` : ""}</span>
                  </div>
                  {c.blurb && <p className="-mt-2 mb-6 text-offwhite/60">{c.blurb}</p>}
                  {items.length > 0 ? grid(items, c.id) : !c.blurb && <p className="text-offwhite/50">Coming soon.</p>}
                </section>
              );
            })}
          </div>
        ) : (
          <>
            {activeCat?.blurb && !q && <p className="mb-6 text-offwhite/60">{activeCat.blurb}</p>}
            {q && (
              <p className="mb-6 text-sm text-offwhite/60" aria-live="polite">
                {filtered.length} result{filtered.length === 1 ? "" : "s"} for “{query}”
              </p>
            )}
            {filtered.length > 0 ? (
              grid(filtered, `${active}-${q}`)
            ) : (
              <p className="rounded-3xl border border-dashed border-offwhite/15 p-10 text-center text-offwhite/60">
                {q ? "No dishes match that search." : "Nothing listed here yet — ask at the counter or check the online ordering menu."}
              </p>
            )}
          </>
        )}

        {mode === "preview" && (
          <div className="mt-12 flex flex-wrap justify-center gap-3">
            <Link href="/menu" className="btn btn-flame">
              View the full menu <ArrowRight className="h-4 w-4" />
            </Link>
            <a href={restaurant.links.order} target="_blank" rel="noopener noreferrer" className="btn btn-ghost text-offwhite">
              Order your favorites
            </a>
          </div>
        )}
      </div>

      <MenuItemModal item={detail} onClose={closeDetail} />
    </div>
  );
}
