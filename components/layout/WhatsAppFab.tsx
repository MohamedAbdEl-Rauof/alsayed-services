"use client";

import { MessageCircle } from "lucide-react";
import { waLink } from "@/lib/waLink";
import { track } from "@/lib/analytics";

/**
 * Floating WhatsApp button, bottom-right (visually correct under RTL).
 * Enters from the bottom on load, then a gentle 3s breathing pulse
 * (scale 1 → 1.04). Driven by compositor-thread CSS so it stays smooth;
 * both animations are disabled under prefers-reduced-motion.
 */
export function WhatsAppFab() {
  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noopener"
      aria-label="تواصل عبر واتساب"
      onClick={() => track("cta_whatsapp", { source: "fab" })}
      className="fixed bottom-6 right-6 z-50 translate-y-6 opacity-0 outline-offset-2 motion-safe:animate-[fab-in_0.5s_ease-out_0.6s_forwards] motion-reduce:translate-y-0 motion-reduce:opacity-100 sm:bottom-8 sm:right-8"
    >
      <span className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-3.5 text-white shadow-soft transition-colors hover:bg-accent-deep motion-safe:animate-[fab-breathe_3s_ease-in-out_infinite]">
        <MessageCircle className="size-6" aria-hidden />
        <span className="hidden text-sm font-semibold sm:inline">واتساب</span>
      </span>
    </a>
  );
}
