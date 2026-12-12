export type MenuCategory = { id: string; name: string; blurb?: string };

export type MenuItem = {
  id: string;
  name: string;
  category: string;
  description: string | null;
  price: number | null;
  priceNote?: string;
  image: string | null;
  /** Descriptive alt text for the photo (what is actually visible). Falls back to the item name. */
  imageAlt?: string;
  imagePosition?: string;
  featured: boolean;
  popular: boolean;
  available: boolean;
  orderOnline?: boolean;
};

export type MenuData = { categories: MenuCategory[]; items: MenuItem[] };

export type DayHours = { day: string; open: string | null; close: string | null };
export type Holiday = { date: string; label: string; open: string | null; close: string | null; confirmed: boolean };

export type Restaurant = {
  name: string;
  legalName: string;
  established: string;
  openedLabel: string;
  owner: string;
  ownerTitle: string;
  slogan: string;
  /** One-line explanation of the motto (shown in the Our Promise band). */
  sloganSub?: string;
  secondarySlogan: string;
  cuisine: string[];
  service: string[];
  priceRange: string;
  address: {
    street: string;
    city: string;
    region: string;
    postalCode: string;
    country: string;
    area: string;
    entranceNote: string;
  };
  geo: { lat: number; lng: number };
  phone: string;
  phoneE164: string;
  phoneVerified: boolean;
  email: string;
  timezone: string;
  hours: DayHours[];
  holidays: Holiday[];
  links: {
    order: string;
    instagram: string;
    instagramHandle: string;
    facebook: string;
    tiktok: string;
    yelp: string;
    googleReviews: string;
    googleWriteReview: string;
    directions: string;
    mapEmbed: string;
  };
  ratings: {
    google: { value: number; count: number; verified: boolean; note: string };
    yelp: { count: number };
  };
  announcement: { enabled: boolean; text: string; link: string };
  settings: { showPrices: boolean; priceNote: string; demoCartEnabled: boolean };
  credits: { name: string; url: string };
};

export type HeroVisual =
  | { type: "cutout" | "plate" | "masked"; src: string; width: number; height: number; alt: string }
  | { type: "burger"; layers: string[]; width: number; height: number; alt: string };

export type IngredientKind =
  | "onion"
  | "tomato"
  | "cilantro"
  | "fry"
  | "sesame"
  | "pickle"
  | "pepper"
  | "parsley"
  | "pepper-corn"
  | "parmesan";

export type HeroSlide = {
  id: string;
  kicker: string;
  word: string;
  dish: string;
  headline: string[];
  description: string;
  colors: string[];
  accent: string;
  dark?: boolean;
  visual: HeroVisual;
  ingredients: IngredientKind[];
  steam: boolean;
};

export type GalleryCategory = "peruvian" | "bowls" | "burgers" | "sandos" | "pasta" | "plates" | "kitchen" | "place";

export type GalleryItem = {
  type?: "image" | "video";
  src: string;
  poster?: string;
  w: number;
  h: number;
  alt: string;
  label: string;
  /** Filter group on the gallery page. */
  category?: GalleryCategory;
  /** One-line caption shown on hover and in the lightbox. */
  caption?: string;
  /** Links the photo to its dish on the menu (price + "see on menu"). */
  menuId?: string;
  /** Tile size in the editorial grid: hero = big feature, wide = landscape, tall = portrait (default). */
  size?: "hero" | "wide" | "tall";
};

export type Review = {
  author: string;
  rating: number;
  text: string;
  date: string;
  source: "Google" | "Yelp" | "Other";
  url?: string;
};

export type SignatureEntry = { menuId: string; tagline: string; copy: string };
