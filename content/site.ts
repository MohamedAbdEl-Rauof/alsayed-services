/**
 * Single source of truth for brand + contact details.
 * Used by header, footer, contact, JSON-LD and metadata.
 */

export const site = {
  name: "مؤسسة السيد للخدمات الفنية",
  shortName: "مؤسسة السيد",
  tagline: "كل خدمات بيتك… بيد أمينة واحدة",
  description:
    "مؤسسة السيد للخدمات الفنية بمكة وجدة: دهانات، سيراميك ورخام، جبس بورد، كهرباء، سباكة، عزل وترميمات — فريق واحد تثق فيه، معاينة مجانية وسعر واضح من البداية.",
  url: "https://alsayed-services.com",
  locale: "ar-SA",

  cities: ["مكة المكرمة", "جدة"],
  citiesEn: ["Mecca", "Jeddah"],

  priceRange: "﷼﷼",

  phones: {
    primary: {
      display: "0561574349",
      tel: "0561574349",
      wa: "966561574349",
      label: "واتساب",
    },
    secondary: {
      display: "0574586812",
      tel: "0574586812",
      wa: "966574586812",
      label: "اتصال مباشر",
    },
  },

  social: {
    whatsapp: "https://wa.me/966561574349",
    instagram: "#",
    tiktok: "#",
  },

  /** Approx. midpoint between Mecca & Jeddah for the map embed (placeholder). */
  mapQuery: "21.5433,39.5728",
} as const;

export type Site = typeof site;
