import type { Metadata } from "next";
import Image from "next/image";
import ChefStory from "@/components/ChefStory";
import PageHero from "@/components/PageHero";
import FinalCTA from "@/components/FinalCTA";
import Reveal from "@/components/Reveal";
import AutoVideo from "@/components/AutoVideo";
import story from "@/data/story.json";

export const metadata: Metadata = {
  title: "Our Story — Chef Walter Caceres",
  description: "Meet chef-owner Walter Caceres and the story behind One West Kitchen, a locally owned downtown Reno restaurant established in 2026.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="Our Story" title="Quality food." accent="Lasting experiences." image="/gallery/interior-stairs.webp" />
      <ChefStory full />
      <section className="bg-char py-28">
        <Reveal className="container-x grid gap-6 md:grid-cols-3">
          {story.values.map((v, i) => (
            <div key={v.title} className="rv rounded-[2rem] border border-offwhite/10 bg-offwhite/[0.03] p-8">
              <span className="display text-6xl text-flame">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="display mt-4 text-4xl">{v.title}</h3>
              <p className="mt-3 text-offwhite/70">{v.text}</p>
            </div>
          ))}
        </Reveal>
        <Reveal className="container-x mt-16 grid gap-5 md:grid-cols-3">
          <div className="rv-img relative aspect-[9/16] overflow-hidden rounded-[2rem]">
            <AutoVideo src="/videos/smashed-fries.mp4" poster="/videos/smashed-fries-poster.jpg" label="Smashed fries being made on the flat-top" />
          </div>
          <div className="rv-img relative aspect-[9/16] overflow-hidden rounded-[2rem]">
            <AutoVideo src="/videos/umami-bowl.mp4" poster="/videos/umami-bowl-poster.jpg" label="Umami bowl being plated" />
          </div>
          <div className="rv-img relative aspect-[9/16] overflow-hidden rounded-[2rem]">
            <Image src="/gallery/dining-tables.webp" alt="Dining tables by the front window at One West Kitchen" fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
          </div>
        </Reveal>
      </section>
      <FinalCTA />
    </>
  );
}
