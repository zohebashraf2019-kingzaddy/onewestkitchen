import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { restaurant } from "@/lib/data";

export const metadata: Metadata = { title: "Privacy Policy", alternates: { canonical: "/privacy" } };

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="December 2026">
      <p>
        This website is operated by {restaurant.name} in Reno, Nevada. We keep data collection to a minimum. This page explains what happens when you visit.
      </p>
      <h2>What we collect</h2>
      <p>
        We do not ask you to create an account and we do not take payments on this website. The “order list” on our menu is a planning tool stored only in your own
        browser session; it is never sent to us.
      </p>
      <p>
        We may use privacy-friendly analytics (Vercel Analytics and, if enabled, Google Analytics) to understand which pages are visited. These tools collect
        aggregated information such as pages viewed, device type and approximate region.
      </p>
      <h2>Online ordering</h2>
      <p>
        Online orders are placed through DoorDash. When you click an order button you leave this site, and DoorDash&apos;s own privacy policy applies to your order and
        payment.
      </p>
      <h2>Embedded content</h2>
      <p>Our location map is provided by Google Maps. Loading it may allow Google to set cookies under its own policies.</p>
      <h2>Contact</h2>
      <p>
        Questions about privacy? Email <a href={`mailto:${restaurant.email}`}>{restaurant.email}</a>.
      </p>
    </LegalPage>
  );
}
