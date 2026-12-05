import { site } from "@/content/site";

/**
 * Build a WhatsApp deep link with a pre-filled Arabic message.
 * waLink("دهانات داخلية") →
 *   https://wa.me/966561574349?text=السلام%20عليكم،%20مهتم%20بخدمة:%20دهانات%20داخلية.%20من%20موقعكم.
 */
function buildWa(wa: string, service?: string): string {
  const text = service
    ? `السلام عليكم، مهتم بخدمة: ${service}. من موقعكم.`
    : "السلام عليكم، أرغب في الاستفسار عن خدماتكم. من موقعكم.";
  return `https://wa.me/${wa}?text=${encodeURIComponent(text)}`;
}

/** WhatsApp deep link for the primary line. */
export function waLink(service?: string): string {
  return buildWa(site.phones.primary.wa, service);
}

/** WhatsApp deep link for the secondary line (both numbers are on WhatsApp). */
export function waLinkSecondary(service?: string): string {
  return buildWa(site.phones.secondary.wa, service);
}

/** tel: href for the primary line. */
export const telPrimary = `tel:${site.phones.primary.tel}`;
/** tel: href for the secondary line. */
export const telSecondary = `tel:${site.phones.secondary.tel}`;
