import restaurantJson from "@/data/restaurant.json";
import menuJson from "@/data/menu.json";
import heroJson from "@/data/hero-slides.json";
import galleryJson from "@/data/gallery.json";
import reviewsJson from "@/data/reviews.json";
import signatureJson from "@/data/signature.json";
import type {
  GalleryItem,
  HeroSlide,
  MenuData,
  MenuItem,
  Restaurant,
  Review,
  SignatureEntry,
} from "./types";

export const restaurant = restaurantJson as unknown as Restaurant;
export const menu = menuJson as unknown as MenuData;
export const heroSlides = heroJson as unknown as HeroSlide[];
export const gallery = galleryJson as unknown as GalleryItem[];
export const localReviews = (reviewsJson as unknown as { reviews: Review[] }).reviews;
export const signature = signatureJson as unknown as SignatureEntry[];

export const menuById = (id: string): MenuItem | undefined => menu.items.find((i) => i.id === id);

export const formatPrice = (price: number | null | undefined): string | null => {
  if (price === null || price === undefined || !restaurant.settings.showPrices) return null;
  return `$${price.toFixed(2)}`;
};

export const fullAddress = `${restaurant.address.street}, ${restaurant.address.city}, ${restaurant.address.region} ${restaurant.address.postalCode}`;
