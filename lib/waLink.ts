import { site } from "@/content/site";

/**
 * Build a WhatsApp deep link with a pre-filled Arabic message.
 * waLink("دهانات داخلية") →
 *   https://wa.me/966561574349?text=السلام%20عليكم،%20مهتم%20بخدمة:%20دهانات%20داخلية.%20من%20موقعكم.
 */
export function waLink(service?: string): string {
  const base = `https://wa.me/${site.phones.primary.wa}`;
  const text = service
    ? `السلام عليكم، مهتم بخدمة: ${service}. من موقعكم.`
    : "السلام عليكم، أرغب في الاستفسار عن خدماتكم. من موقعكم.";
  return `${base}?text=${encodeURIComponent(text)}`;
}

/** tel: href for the primary WhatsApp line. */
export const telPrimary = `tel:${site.phones.primary.tel}`;
/** tel: href for the secondary line. */
export const telSecondary = `tel:${site.phones.secondary.tel}`;
