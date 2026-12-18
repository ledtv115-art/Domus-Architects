export interface SiteContactConfig {
  /**
   * Studio phone number. Leave empty until the official number is provided,
   * or set NEXT_PUBLIC_STUDIO_PHONE in .env.local.
   */
  phone: string;
  /**
   * Studio inquiry email address. Leave empty until the official email is provided,
   * or set NEXT_PUBLIC_STUDIO_EMAIL in .env.local.
   */
  email: string;
  /**
   * International WhatsApp number without '+' or spaces (e.g. "9198XXXXXXXX").
   * Leave empty until provided, or set NEXT_PUBLIC_WHATSAPP_NUMBER in .env.local.
   */
  whatsappNumber: string;
  /**
   * Prefilled message used when opening WhatsApp inquiry.
   */
  whatsappDefaultMessage: string;
}

export interface SiteSocialConfig {
  instagram: string;
  facebook: string;
  pinterest: string;
}

export const siteConfig = {
  name: "DOMUS ARCHITECTS",
  legalName: "DOMUS ARCHITECTS",
  category: "Interior Architecture & Interior Design Studio",
  tagline: "Spaces Designed to Inspire.",
  alternativeTagline: "Beyond Interiors. Into Architecture.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://domusarchitects.in",
  locationShort: "LUDHIANA, INDIA",
  locationRegion: "Ludhiana, Punjab, India.",
  address: {
    line1: "SCF 2, Ishmeet Singh Chowk,",
    line2: "Opp. Party People,",
    line3: "Shastri Nagar, Model Town,",
    city: "Ludhiana",
    state: "Punjab",
    postalCode: "141001",
    country: "India",
    full: "SCF 2, Ishmeet Singh Chowk, Opp. Party People, Shastri Nagar, Model Town, Ludhiana, Punjab 141001, India.",
  },
  googleMaps: {
    embedUrl:
      "https://maps.google.com/maps?q=SCF+2,+Ishmeet+Singh+Chowk,+Shastri+Nagar,+Model+Town,+Ludhiana,+Punjab+141001,+India&t=&z=16&ie=UTF8&iwloc=&output=embed",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=SCF+2+Ishmeet+Singh+Chowk+Opp+Party+People+Shastri+Nagar+Model+Town+Ludhiana+Punjab+141001+India",
  },
  contact: {
    phone: process.env.NEXT_PUBLIC_STUDIO_PHONE || "",
    email: process.env.NEXT_PUBLIC_STUDIO_EMAIL || "",
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
    whatsappDefaultMessage:
      "Hello DOMUS ARCHITECTS, I would like to discuss an interior architecture or design project.",
  } satisfies SiteContactConfig,
  social: {
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "",
    facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL || "",
    pinterest: process.env.NEXT_PUBLIC_PINTEREST_URL || "",
  } satisfies SiteSocialConfig,
  seo: {
    title:
      "DOMUS ARCHITECTS | Interior Architecture & Design Studio in Ludhiana, Punjab",
    description:
      "DOMUS ARCHITECTS is an interior architecture and interior design studio in Model Town, Ludhiana, Punjab creating timeless residential and commercial spaces.",
    keywords: [
      "Interior Designer in Ludhiana",
      "Interior Design Studio in Ludhiana",
      "Architects in Ludhiana",
      "Residential Interior Designer Ludhiana",
      "Commercial Interior Designer Ludhiana",
      "Interior Architecture Punjab",
      "DOMUS ARCHITECTS",
      "Model Town Ludhiana Architects",
    ],
  },
} as const;

export function getWhatsAppHref(customMessage?: string): string | null {
  const digits = siteConfig.contact.whatsappNumber.replace(/\D/g, "");
  if (!digits) return null;
  const text = encodeURIComponent(
    customMessage || siteConfig.contact.whatsappDefaultMessage
  );
  return `https://wa.me/${digits}?text=${text}`;
}
