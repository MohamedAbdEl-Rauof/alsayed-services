/**
 * Analytics stub. Wire to GA4 / Plausible / Meta Pixel later.
 * Kept side-effect-free so it is safe to call from client components.
 */
type EventName =
  | "cta_whatsapp"
  | "cta_call"
  | "lead_submit"
  | "service_view"
  | "gallery_open";

export function track(event: EventName, props: Record<string, unknown> = {}) {
  if (process.env.NODE_ENV !== "production") {
    // eslint-disable-next-line no-console
    console.debug(`[analytics] ${event}`, props);
  }
  // TODO: forward to the real analytics provider.
}
