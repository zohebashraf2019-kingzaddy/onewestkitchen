import type { Metadata } from "next";
import FoodGallery from "@/components/FoodGallery";
import PageHero from "@/components/PageHero";
import { restaurant } from "@/lib/data";

export const metadata: Metadata = {
  title: "Gallery — Food, Kitchen & Storefront",
  description: "Photos and videos from One West Kitchen in downtown Reno: beef saltado, burgers, smashed fries, the kitchen and our walk-up storefront.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero eyebrow="Gallery" title="Straight from" accent="the kitchen." sub={`Real food, real kitchen, real Reno. Follow ${restaurant.links.instagramHandle} for what's cooking this week.`} />
      <div className="-mt-20">
        <FoodGallery showHeading={false} />
      </div>
    </>
  );
}
