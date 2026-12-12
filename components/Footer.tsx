import Link from "next/link";
import Image from "next/image";
import { restaurant, fullAddress } from "@/lib/data";
import { groupHours } from "@/lib/business-hours";
import { navLinks } from "@/lib/site";
import { FacebookIcon, InstagramIcon, TikTokIcon, YelpIcon } from "./Icons";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden border-t border-offwhite/10 bg-[#0d0d0d] pb-28 pt-20 md:pb-10">
      <div className="pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 select-none whitespace-nowrap display text-[22vw] text-offwhite/[0.03]" aria-hidden="true">
        ONE WEST
      </div>
      <div className="container-x relative grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <Image src="/branding/logo-mark-light.png" alt="One West Kitchen" width={780} height={710} className="h-24 w-auto" />
          <p className="mt-6 font-serif text-2xl italic text-cream">{restaurant.slogan}</p>
          <p className="mt-2 text-sm text-offwhite/60">{restaurant.secondarySlogan}</p>
          <div className="mt-6 flex gap-3">
            <a href={restaurant.links.instagram} target="_blank" rel="noopener noreferrer" aria-label="One West Kitchen on Instagram" className="grid h-11 w-11 place-items-center rounded-full border border-offwhite/15 hover:border-flame hover:text-flame">
              <InstagramIcon />
            </a>
            <a href={restaurant.links.facebook} target="_blank" rel="noopener noreferrer" aria-label="One West Kitchen on Facebook" className="grid h-11 w-11 place-items-center rounded-full border border-offwhite/15 hover:border-flame hover:text-flame">
              <FacebookIcon />
            </a>
            <a href={restaurant.links.tiktok} target="_blank" rel="noopener noreferrer" aria-label="One West Kitchen on TikTok" className="grid h-11 w-11 place-items-center rounded-full border border-offwhite/15 hover:border-flame hover:text-flame">
              <TikTokIcon />
            </a>
            <a href={restaurant.links.yelp} target="_blank" rel="noopener noreferrer" aria-label="One West Kitchen on Yelp" className="grid h-11 w-11 place-items-center rounded-full border border-offwhite/15 hover:border-flame hover:text-flame">
              <YelpIcon />
            </a>
          </div>
        </div>

        <div className="md:col-span-3">
          <h3 className="eyebrow text-flame">Visit</h3>
          <address className="mt-4 not-italic leading-relaxed text-offwhite/80">
            <a href={restaurant.links.directions} target="_blank" rel="noopener noreferrer" className="hover:text-gold">
              {fullAddress}
            </a>
            <br />
            <span className="text-sm text-offwhite/50">{restaurant.address.area}</span>
          </address>
          {restaurant.phoneVerified && (
            <a href={`tel:${restaurant.phoneE164}`} className="mt-3 block text-offwhite/80 hover:text-gold">
              {restaurant.phone}
            </a>
          )}
          <a href={`mailto:${restaurant.email}`} className="mt-1 block text-offwhite/80 hover:text-gold">
            {restaurant.email}
          </a>
        </div>

        <div className="md:col-span-2">
          <h3 className="eyebrow text-flame">Hours</h3>
          <ul className="mt-4 space-y-2 text-offwhite/80">
            {groupHours(restaurant.hours).map((g) => (
              <li key={g.days}>
                <span className="block text-sm text-offwhite/50">{g.days}</span>
                {g.text}
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <h3 className="eyebrow text-flame">Explore</h3>
          <ul className="mt-4 grid grid-cols-2 gap-y-2 text-offwhite/80">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-gold">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={restaurant.links.order} target="_blank" rel="noopener noreferrer" className="hover:text-gold">
                Order Online
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container-x relative mt-16 flex flex-col gap-4 border-t border-offwhite/10 pt-6 text-xs text-offwhite/50 md:flex-row md:items-center md:justify-between">
        <p>
          © {year} {restaurant.name}. All rights reserved. ·{" "}
          <Link href="/privacy" className="hover:text-offwhite">Privacy Policy</Link> ·{" "}
          <Link href="/accessibility" className="hover:text-offwhite">Accessibility</Link>
        </p>
        <p>
          Website designed and developed by{" "}
          <a href={restaurant.credits.url} target="_blank" rel="noopener" className="font-bold text-offwhite/80 hover:text-flame">
            {restaurant.credits.name}
          </a>
        </p>
      </div>
    </footer>
  );
}
