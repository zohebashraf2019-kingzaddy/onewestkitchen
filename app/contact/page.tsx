import type { Metadata } from "next";
import LocationHours from "@/components/LocationHours";
import PageHero from "@/components/PageHero";
import LargeOrderForm from "@/components/LargeOrderForm";
import { restaurant } from "@/lib/data";

export const metadata: Metadata = {
  title: "Visit Us — Hours, Location & Pickup",
  description: `One West Kitchen is at ${restaurant.address.street}, Reno, NV ${restaurant.address.postalCode} in the Riverwalk District. Open Monday–Saturday 11 AM–8 PM. Walk-up, takeout and online pickup.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Visit Us" title="Downtown" accent="Reno, NV." image="/gallery/storefront-night.webp" />
      <LocationHours />
      <LargeOrderForm />
      <section className="container-x pb-28 text-center">
        <p className="text-offwhite/70">
          Questions? Email{" "}
          <a href={`mailto:${restaurant.email}`} className="font-bold text-gold hover:underline">
            {restaurant.email}
          </a>
          {restaurant.phoneVerified && (
            <>
              {" "}or call{" "}
              <a href={`tel:${restaurant.phoneE164}`} className="font-bold text-gold hover:underline">
                {restaurant.phone}
              </a>
            </>
          )}
          .
        </p>
      </section>
    </>
  );
}
