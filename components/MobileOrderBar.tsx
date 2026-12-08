"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, UtensilsCrossed } from "lucide-react";
import { restaurant } from "@/lib/data";

export default function MobileOrderBar() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-offwhite/10 bg-char/90 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl md:hidden">
      <div className="flex items-center gap-2">
        <Link href="/menu" className="btn btn-ghost flex-1 !px-3 !py-3 text-offwhite" aria-label="View menu">
          <UtensilsCrossed className="h-4 w-4" /> Menu
        </Link>
        {restaurant.phoneVerified && (
          <a href={`tel:${restaurant.phoneE164}`} className="btn btn-ghost !px-4 !py-3 text-offwhite" aria-label={`Call ${restaurant.phone}`}>
            <Phone className="h-4 w-4" />
          </a>
        )}
        <a href={restaurant.links.order} target="_blank" rel="noopener noreferrer" className="btn btn-flame flex-[1.6] !px-3 !py-3">
          Order Pickup
        </a>
      </div>
    </div>
  );
}
