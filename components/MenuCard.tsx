"use client";

import Image from "next/image";
import { Plus, Flame, Star } from "lucide-react";
import type { MenuItem } from "@/lib/types";
import { formatPrice, restaurant } from "@/lib/data";
import { useCart } from "./CartContext";

export default function MenuCard({ item, onDetails }: { item: MenuItem; onDetails: (item: MenuItem) => void }) {
  const { add } = useCart();
  const price = formatPrice(item.price);

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-[#1d1b19] ring-1 ring-offwhite/5 transition-all duration-500 hover:-translate-y-1.5 hover:ring-flame/50">
      <button onClick={() => onDetails(item)} className="relative block aspect-[4/3] w-full overflow-hidden text-left" aria-label={`View details for ${item.name}`}>
        {item.image ? (
          <Image
            src={item.image}
            alt={item.imageAlt ?? item.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            style={item.imagePosition ? { objectPosition: item.imagePosition } : undefined}
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_50%_40%,#3a1a12,#161412)]">
            <Image src="/branding/logo-mark-light.png" alt="" width={780} height={710} className="h-20 w-auto opacity-25" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          {item.featured && (
            <span className="inline-flex items-center gap-1 rounded-full bg-flame px-3 py-1 text-[0.65rem] font-black uppercase tracking-widest text-char">
              <Flame className="h-3 w-3" /> Featured
            </span>
          )}
          {item.popular && (
            <span className="inline-flex items-center gap-1 rounded-full bg-offwhite px-3 py-1 text-[0.65rem] font-black uppercase tracking-widest text-char">
              <Star className="h-3 w-3" /> Local favorite
            </span>
          )}
        </div>
        {!item.available && (
          <div className="absolute inset-0 grid place-items-center bg-black/65">
            <span className="display -rotate-6 rounded-lg border-2 border-offwhite px-4 py-1 text-3xl">Sold Out</span>
          </div>
        )}
      </button>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="display text-[1.9rem] leading-none">{item.name}</h3>
          {price && (
            <span className="shrink-0 font-black text-gold">
              {price}
              {item.priceNote && <span className="ml-1 text-xs font-semibold text-offwhite/50">{item.priceNote}</span>}
            </span>
          )}
        </div>
        {item.description && <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-offwhite/65">{item.description}</p>}
        <div className="mt-auto flex items-center gap-2 pt-5">
          <button onClick={() => onDetails(item)} className="text-xs font-bold uppercase tracking-widest text-offwhite/60 hover:text-gold">
            View details
          </button>
          <span className="flex-1" />
          {restaurant.settings.demoCartEnabled && item.available && (
            <button
              onClick={() => add(item)}
              className="grid h-10 w-10 place-items-center rounded-full border border-offwhite/20 hover:border-gold hover:bg-gold hover:text-char"
              aria-label={`Add ${item.name} to demo order list`}
              title="Add to order list (demo)"
            >
              <Plus className="h-4 w-4" />
            </button>
          )}
          {item.available && item.orderOnline !== false && (
            <a
              href={restaurant.links.order}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-flame !px-4 !py-2.5 !text-[0.7rem]"
              aria-label={`Order ${item.name} online`}
            >
              Order
            </a>
          )}
          {item.orderOnline === false && <span className="text-[0.7rem] font-bold uppercase tracking-widest text-flame">In store</span>}
        </div>
      </div>
    </article>
  );
}
