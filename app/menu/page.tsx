import type { Metadata } from "next";
import InteractiveMenu from "@/components/InteractiveMenu";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import { menuSchema } from "@/lib/structured-data";
import { restaurant } from "@/lib/data";

export const metadata: Metadata = {
  title: "Menu — Burgers, Cheesesteaks & Beef Saltado",
  description:
    "The One West Kitchen menu: beef saltado, smash burgers, Philly cheesesteaks, Wally's Sando, shrimp alfredo, smashed fries, wings and more in downtown Reno. Order pickup online.",
  alternates: { canonical: "/menu" },
};

export default function MenuPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Menu"
        title="Eat like"
        accent="a local."
        sub={`American comfort food and Peruvian-inspired specialties. Order pickup online, take it to go or grab a seat inside. ${restaurant.secondarySlogan}`}
      />
      <section className="container-x pb-32">
        <InteractiveMenu mode="full" />
      </section>
      <JsonLd data={menuSchema()} />
    </>
  );
}
