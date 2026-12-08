"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ShoppingBag } from "lucide-react";
import Logo from "./Logo";
import MagneticButton from "./MagneticButton";
import { navLinks } from "@/lib/site";
import { restaurant } from "@/lib/data";
import { useCart } from "./CartContext";
import { InstagramIcon } from "./Icons";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { count, setOpen: openCart } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
  }, [open]);

  if (pathname.startsWith("/admin")) return null;

  const isActive = (href: string) => (href === "/" ? pathname === "/" : !href.includes("#") && pathname.startsWith(href));

  return (
    <>
      {restaurant.announcement.enabled && (
        <div className="relative z-50 h-8 truncate whitespace-nowrap bg-flame px-4 text-center text-[0.72rem] font-bold leading-8 tracking-wide text-char">
          <Link href={restaurant.announcement.link} className="underline-offset-4 hover:underline">
            {restaurant.announcement.text}
          </Link>
        </div>
      )}
      <header
        className={`fixed inset-x-0 z-50 transition-all duration-500 ${
          scrolled ? "top-0 py-2" : restaurant.announcement.enabled ? "top-8 py-4" : "top-0 py-4"
        }`}
      >
        <nav
          aria-label="Main"
          className={`container-x flex items-center justify-between gap-4 rounded-full transition-all duration-500 ${
            scrolled ? "bg-char/75 shadow-2xl shadow-black/40 backdrop-blur-xl" : "bg-transparent"
          }`}
        >
          <Logo className="h-14 py-1 md:h-16" />

          <ul className="hidden items-center gap-1 xl:flex">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={`relative rounded-full px-3.5 py-2 text-[0.8rem] font-semibold tracking-wide transition-colors hover:text-gold ${
                    isActive(l.href) ? "text-gold" : "text-offwhite/85"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            {restaurant.settings.demoCartEnabled && (
              <button
                onClick={() => openCart(true)}
                className="relative grid h-11 w-11 place-items-center rounded-full border border-offwhite/20 text-offwhite hover:border-gold hover:text-gold"
                aria-label={`Open order list, ${count} items`}
              >
                <ShoppingBag className="h-4.5 w-4.5" />
                {count > 0 && (
                  <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-flame px-1 text-[0.65rem] font-black text-char">
                    {count}
                  </span>
                )}
              </button>
            )}
            <MagneticButton
              href={restaurant.links.order}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-flame hidden !px-5 !py-3 sm:inline-flex"
            >
              Order Online
            </MagneticButton>
            <button
              onClick={() => setOpen((v) => !v)}
              className="relative z-[60] grid h-11 w-11 place-items-center rounded-full bg-offwhite/10 xl:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              <span className="relative block h-3.5 w-5">
                <span className={`absolute left-0 h-0.5 w-5 bg-offwhite transition-all duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 top-1.5 h-0.5 w-5 bg-offwhite transition-opacity duration-300 ${open ? "opacity-0" : ""}`} />
                <span className={`absolute left-0 h-0.5 w-5 bg-offwhite transition-all duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
              </span>
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-[55] flex flex-col bg-char px-6 pb-28 pt-28 xl:hidden"
            initial={{ clipPath: "circle(0% at calc(100% - 3rem) 3rem)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 3rem) 3rem)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 3rem) 3rem)" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_90%,rgba(198,77,29,0.45),transparent_55%)]" />
            <ul className="relative flex flex-col gap-1">
              {navLinks.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.05, duration: 0.5 }}
                >
                  <Link href={l.href} onClick={() => setOpen(false)} className="display block py-1.5 text-5xl text-offwhite hover:text-flame">
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="relative mt-auto space-y-4">
              <a href={restaurant.links.order} target="_blank" rel="noopener noreferrer" className="btn btn-flame w-full">
                Order Online
              </a>
              <a
                href={restaurant.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 text-sm font-semibold text-offwhite/70"
              >
                <InstagramIcon className="h-4 w-4" /> {restaurant.links.instagramHandle}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
