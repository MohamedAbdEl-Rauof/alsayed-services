/**
 * Single source of truth for brand + contact details.
 * Used by header, footer, contact, JSON-LD and metadata.
 */

export const site = {
  name: "مؤسسة السيد للخدمات الفنية",
  shortName: "مؤسسة السيد",
  tagline: "كل خدمات بيتك… بيد أمينة واحدة",
  description:
    "مؤسسة السيد للخدمات الفنية في مكة المكرمة وجدة: دهانات، سيراميك ورخام، جبس بورد، كهرباء، سباكة، عزل وترميمات — فريق واحد موثوق، معاينة مجانية وأسعار واضحة.",
  url: "https://alsayed-services.com",
  locale: "ar-SA",

  cities: ["مكة المكرمة", "جدة"],
  citiesEn: ["Mecca", "Jeddah"],

  hours: "يومياً من 8 صباحاً حتى 10 مساءً",
  hoursSchema: "Mo-Su 08:00-22:00",
  priceRange: "﷼﷼",

  phones: {
    primary: {
      display: "+966 56 157 4349",
      tel: "+966561574349",
      wa: "966561574349",
      label: "واتساب",
    },
    secondary: {
      display: "057 458 6812",
      tel: "+966574586812",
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
