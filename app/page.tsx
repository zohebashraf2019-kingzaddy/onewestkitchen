import LoadingScreen from "@/components/LoadingScreen";
import CinematicHero from "@/components/CinematicHero";
import Marquee from "@/components/Marquee";
import SignatureDishes from "@/components/SignatureDishes";
import InteractiveMenu from "@/components/InteractiveMenu";
import ChefStory from "@/components/ChefStory";
import FoodGallery from "@/components/FoodGallery";
import Reviews from "@/components/Reviews";
import LocationHours from "@/components/LocationHours";
import FinalCTA from "@/components/FinalCTA";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import PromiseBand from "@/components/Promise";
import LargeOrderForm from "@/components/LargeOrderForm";

export const revalidate = 21600;

export default function HomePage() {
  return (
    <>
      <LoadingScreen />
      <CinematicHero />
      <Marquee />
      <PromiseBand />
      <SignatureDishes />
      <section id="menu-preview" className="relative bg-[#101010] py-28 md:py-40">
        <Reveal className="container-x">
          <div className="mb-12 grid items-end gap-8 md:grid-cols-12">
            <SectionHeading eyebrow="Our Menu" lines={["Order your", "favorites."]} className="md:col-span-8" />
            <p className="rv text-lg text-offwhite/65 md:col-span-4">
              Burgers, sandos, cheesesteaks, Peruvian-inspired plates and pasta, made to order and packed to go, or enjoyed at a table inside.
            </p>
          </div>
          <InteractiveMenu mode="preview" />
        </Reveal>
      </section>
      <ChefStory />
      <FoodGallery limit={7} moreHref="/gallery" />
      <Reviews />
      <LargeOrderForm />
      <LocationHours />
      <FinalCTA />
    </>
  );
}
