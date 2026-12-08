import Image from "next/image";
import { Navigation, Phone, ShoppingBag } from "lucide-react";
import { formatTime } from "@/lib/business-hours";
import { fullAddress, restaurant } from "@/lib/data";
import OpenStatus, { TodayRow } from "./OpenStatus";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function LocationHours() {
  return (
    <section id="visit" className="relative bg-[#0f0f0f] py-28 md:py-40">
      <Reveal className="container-x">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Visit Us" lines={["Find us in the", "heart of Reno."]} />
            <div className="rv mt-8">
              <OpenStatus />
            </div>
            <address className="rv mt-8 not-italic">
              <p className="display text-4xl">{restaurant.address.street}</p>
              <p className="text-xl text-offwhite/80">
                {restaurant.address.city}, {restaurant.address.region} {restaurant.address.postalCode}
              </p>
              <p className="mt-2 text-sm text-offwhite/55">{restaurant.address.area}</p>
              <p className="mt-4 max-w-sm rounded-2xl border border-gold/30 bg-gold/10 px-4 py-3 text-sm text-cream">{restaurant.address.entranceNote}</p>
            </address>

            <ul className="rv mt-8 space-y-1" aria-label="Opening hours">
              {restaurant.hours.map((h) => (
                <TodayRow key={h.day} day={h.day}>
                  <span className="font-semibold">{h.day}</span>
                  <span>{h.open && h.close ? `${formatTime(h.open)} – ${formatTime(h.close)}` : "Closed"}</span>
                </TodayRow>
              ))}
            </ul>

            <div className="rv mt-8 flex flex-wrap gap-3">
              <a href={restaurant.links.directions} target="_blank" rel="noopener noreferrer" className="btn btn-flame">
                <Navigation className="h-4 w-4" /> Get directions
              </a>
              <a href={restaurant.links.order} target="_blank" rel="noopener noreferrer" className="btn btn-ghost text-offwhite">
                <ShoppingBag className="h-4 w-4" /> Order pickup
              </a>
              {restaurant.phoneVerified && (
                <a href={`tel:${restaurant.phoneE164}`} className="btn btn-ghost text-offwhite">
                  <Phone className="h-4 w-4" /> {restaurant.phone}
                </a>
              )}
            </div>
          </div>

          <div className="grid gap-5 lg:col-span-7">
            <div className="rv-img relative aspect-[4/3] overflow-hidden rounded-[2rem] md:aspect-[16/10]">
              <iframe
                title={`Map to One West Kitchen, ${fullAddress}`}
                src={restaurant.links.mapEmbed}
                className="absolute inset-0 h-full w-full grayscale-[0.4] invert-[0.9] hue-rotate-180 contrast-[0.9]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="grid grid-cols-2 gap-5">
              <div className="rv-img relative aspect-[4/5] overflow-hidden rounded-[2rem]">
                <Image src="/gallery/storefront-night.webp" alt="One West Kitchen storefront at night with string lights" fill sizes="(max-width: 1024px) 50vw, 30vw" className="object-cover" />
              </div>
              <div className="rv-img relative aspect-[4/5] overflow-hidden rounded-[2rem]">
                <Image src="/gallery/storefront-special.webp" alt="Walk-up window with the open sign and the specials chalkboard" fill sizes="(max-width: 1024px) 50vw, 30vw" className="object-cover" />
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
