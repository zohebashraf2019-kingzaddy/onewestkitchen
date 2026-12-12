export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://onewestkitchen.vercel.app").replace(/\/$/, "");

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Our Menu" },
  { href: "/#signature", label: "Signature Dishes" },
  { href: "/about", label: "Our Story" },
  { href: "/gallery", label: "Gallery" },
  { href: "/#reviews", label: "Reviews" },
  { href: "/contact#large-orders", label: "Large Orders" },
  { href: "/contact", label: "Visit Us" },
];
