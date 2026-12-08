import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { restaurant } from "@/lib/data";

export const metadata: Metadata = { title: "Accessibility Statement", alternates: { canonical: "/accessibility" } };

export default function AccessibilityPage() {
  return (
    <LegalPage title="Accessibility" updated="December 2026">
      <p>
        {restaurant.name} wants everyone in the 775 to be able to browse our menu and order easily. We aim to meet the Web Content Accessibility Guidelines (WCAG)
        2.2 at level AA.
      </p>
      <h2>What we&apos;ve done</h2>
      <p>
        The site supports keyboard navigation, visible focus states, descriptive image text and screen-reader labels. If your device is set to reduce motion, our
        animations, smooth scrolling and intro are turned off automatically. The homepage slideshow can be paused at any time.
      </p>
      <h2>Need help?</h2>
      <p>
        If anything on this site is hard to use, please let us know at <a href={`mailto:${restaurant.email}`}>{restaurant.email}</a>
        {restaurant.phoneVerified ? (
          <>
            {" "}or call <a href={`tel:${restaurant.phoneE164}`}>{restaurant.phone}</a>
          </>
        ) : null}{" "}
        and we&apos;ll help you place your order.
      </p>
    </LegalPage>
  );
}
