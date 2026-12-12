import { menu, restaurant } from "./data";
import { siteUrl } from "./site";

const DAY_MAP: Record<string, string> = {
  Monday: "Mo",
  Tuesday: "Tu",
  Wednesday: "We",
  Thursday: "Th",
  Friday: "Fr",
  Saturday: "Sa",
  Sunday: "Su",
};

export function restaurantSchema() {
  const r = restaurant;
  return {
    "@context": "https://schema.org",
    "@type": ["Restaurant", "LocalBusiness"],
    "@id": `${siteUrl}/#restaurant`,
    name: r.name,
    slogan: r.slogan,
    url: siteUrl,
    image: [`${siteUrl}/og.jpg`, `${siteUrl}/gallery/storefront-night.webp`],
    logo: `${siteUrl}/branding/logo-square.png`,
    telephone: r.phoneVerified ? r.phoneE164 : undefined,
    email: r.email,
    priceRange: r.priceRange,
    servesCuisine: ["American", "Peruvian", "Comfort Food", "Sandwiches", "Burgers"],
    founder: { "@type": "Person", name: r.owner, jobTitle: r.ownerTitle },
    foundingDate: r.established,
    address: {
      "@type": "PostalAddress",
      streetAddress: r.address.street,
      addressLocality: r.address.city,
      addressRegion: r.address.region,
      postalCode: r.address.postalCode,
      addressCountry: r.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: r.geo.lat, longitude: r.geo.lng },
    hasMap: r.links.directions,
    openingHoursSpecification: r.hours
      .filter((h) => h.open && h.close)
      .map((h) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: `https://schema.org/${h.day}`,
        opens: h.open,
        closes: h.close,
      })),
    openingHours: r.hours.filter((h) => h.open).map((h) => `${DAY_MAP[h.day]} ${h.open}-${h.close}`),
    acceptsReservations: false,
    hasMenu: `${siteUrl}/menu`,
    potentialAction: { "@type": "OrderAction", target: r.links.order },
    sameAs: [r.links.instagram, r.links.facebook, r.links.tiktok, r.links.yelp],
    // Rating is only published once verified (see data/restaurant.json → ratings.google.verified)
    aggregateRating: r.ratings.google.verified
      ? { "@type": "AggregateRating", ratingValue: r.ratings.google.value, reviewCount: r.ratings.google.count }
      : undefined,
  };
}

export function menuSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    "@id": `${siteUrl}/menu#menu`,
    name: `${restaurant.name} Menu`,
    inLanguage: "en-US",
    hasMenuSection: menu.categories
      .map((c) => ({
        "@type": "MenuSection",
        name: c.name,
        hasMenuItem: menu.items
          .filter((i) => i.category === c.id && i.available)
          .map((i) => ({
            "@type": "MenuItem",
            name: i.name,
            description: i.description ?? undefined,
            image: i.image ? `${siteUrl}${i.image}` : undefined,
            offers:
              i.price !== null && restaurant.settings.showPrices
                ? { "@type": "Offer", price: i.price.toFixed(2), priceCurrency: "USD" }
                : undefined,
          })),
      }))
      .filter((s) => s.hasMenuItem.length > 0),
  };
}

