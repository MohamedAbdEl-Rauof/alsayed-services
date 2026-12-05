"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { waLink } from "@/lib/waLink";
import { track } from "@/lib/analytics";

/**
 * Floating WhatsApp button, bottom-right (visually correct under RTL).
 * Enters from the bottom on load, then a gentle 3s breathing pulse
 * (scale 1 → 1.04). Both are disabled under prefers-reduced-motion.
 */
export function WhatsAppFab() {
  const reduce = useReducedMotion();

  return (
    <motion.a
      href={waLink()}
      target="_blank"
      rel="noopener"
      aria-label="تواصل عبر واتساب"
      onClick={() => track("cta_whatsapp", { source: "fab" })}
      initial={reduce ? false : { opacity: 0, y: 24, scale: 0.9 }}
      animate={
        reduce
          ? {}
          : { opacity: 1, y: 0, scale: [1, 1.04, 1] }
      }
      transition={{
        opacity: { duration: 0.4, ease: "easeOut", delay: 0.6 },
        y: { duration: 0.4, ease: "easeOut", delay: 0.6 },
        scale: {
          duration: 3,
          ease: "easeInOut",
          repeat: Infinity,
          delay: 1,
        },
      }}
      className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 rounded-full bg-accent px-4 py-3.5 text-white shadow-soft outline-offset-2 hover:bg-accent-deep focus-visible:outline-2 focus-visible:outline-accent sm:bottom-8 sm:right-8"
    >
      <MessageCircle className="size-6" aria-hidden />
      <span className="hidden text-sm font-semibold sm:inline">واتساب</span>
    </motion.a>
  );
}
