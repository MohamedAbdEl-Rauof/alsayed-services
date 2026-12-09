"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, Phone, MessageCircle } from "lucide-react";
import { cn } from "@/lib/cn";
import { Container } from "./Container";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { waLink, telSecondary } from "@/lib/waLink";

// Absolute to the home page: the header is shared with the service pages,
// where a bare "#services" would point at an anchor that does not exist.
const navLinks = [
  { href: "/#services", label: "الخدمات" },
  { href: "/#coverage", label: "المدن" },
  { href: "/#gallery", label: "أعمالنا" },
  { href: "/#testimonials", label: "آراء العملاء" },
  { href: "/#faq", label: "الأسئلة" },
  { href: "/#contact", label: "تواصل" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-200",
        scrolled
          ? "border-b border-hairline bg-white/80 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <Container>
        <div className="flex h-16 items-center justify-between gap-4 lg:h-20">
          {/* Logo (right in RTL) */}
          <Link href="/" className="flex items-center" aria-label="الصفحة الرئيسية">
            <Logo />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-7 lg:flex" aria-label="التنقل الرئيسي">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-[15px] font-medium text-ink-soft transition-colors hover:text-ink"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTAs (left in RTL) */}
          <div className="hidden items-center gap-3 lg:flex">
            <Button href={telSecondary} variant="secondary" size="sm">
              <Phone aria-hidden /> اتصل الآن
            </Button>
            <Button
              href={waLink()}
              variant="primary"
              size="sm"
              target="_blank"
              rel="noopener"
            >
              <MessageCircle aria-hidden /> واتساب
            </Button>
          </div>

          {/* Mobile: quick call + menu toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={telSecondary}
              aria-label="اتصال"
              className="inline-flex size-11 items-center justify-center rounded-xl border border-brand/35 text-brand"
            >
              <Phone className="size-5" aria-hidden />
            </a>
            <button
              type="button"
              aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="inline-flex size-11 items-center justify-center rounded-xl border border-hairline text-ink"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile panel */}
      {open && (
        <div className="border-t border-hairline bg-white lg:hidden">
          <Container>
            <nav className="flex flex-col py-3" aria-label="التنقل">
              {navLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-2 py-3 text-base font-medium text-ink-soft hover:bg-surface hover:text-ink"
                >
                  {l.label}
                </Link>
              ))}
              <div className="mt-2 grid grid-cols-2 gap-3 pb-4 pt-2">
                <Button href={telSecondary} variant="secondary">
                  <Phone aria-hidden /> اتصال
                </Button>
                <Button href={waLink()} variant="primary" target="_blank" rel="noopener">
                  <MessageCircle aria-hidden /> واتساب
                </Button>
              </div>
            </nav>
          </Container>
        </div>
      )}
    </header>
  );
}
