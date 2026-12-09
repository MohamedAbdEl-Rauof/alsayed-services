/**
 * Single source of truth for brand + contact details.
 * Used by header, footer, contact, JSON-LD and metadata.
 */

/**
 * Public address of the site. Canonical links, the sitemap, robots.txt, the
 * share image and JSON-LD are all built from it, so it must be the address
 * people actually visit.
 *
 *  1. NEXT_PUBLIC_SITE_URL — set this in Vercel to pin a specific address.
 *  2. VERCEL_PROJECT_PRODUCTION_URL — set by Vercel on every build: the
 *     project's production domain (the *.vercel.app address, or the custom
 *     domain once one is attached).
 *  3. localhost — local development.
 *
 * Only read this on the server (metadata, sitemap, JSON-LD): the Vercel
 * variable is not exposed to the browser.
 */
const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/+$/, "");

export const site = {
  name: "مؤسسة السيد للخدمات الفنية",
  shortName: "مؤسسة السيد",
  tagline: "كل خدمات بيتك… بيد أمينة واحدة",
  description:
    "مؤسسة السيد للخدمات الفنية بمكة وجدة: دهانات، سيراميك ورخام، جبس بورد، كهرباء، سباكة، عزل وترميمات — فريق واحد تثق فيه، معاينة مجانية وسعر واضح من البداية.",
  url: siteUrl,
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
} as const;

export type Site = typeof site;
