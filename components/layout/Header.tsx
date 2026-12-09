"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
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
            {/* Mobile menu: a drawer that slides in from the side (the right,
                where an Arabic page starts). Radix Dialog gives it a focus
                trap, Escape/overlay to close, and background scroll lock. */}
            <Dialog.Root open={open} onOpenChange={setOpen}>
              <Dialog.Trigger asChild>
                <button
                  type="button"
                  aria-label="فتح القائمة"
                  className="inline-flex size-11 cursor-pointer items-center justify-center rounded-xl border border-hairline text-ink"
                >
                  <Menu className="size-5" aria-hidden />
                </button>
              </Dialog.Trigger>
              <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 z-[90] bg-ink/50 backdrop-blur-sm data-[state=closed]:animate-[fade-out_200ms_ease-in_forwards] data-[state=open]:animate-[fade-in_200ms_ease-out] lg:hidden" />
                <Dialog.Content
                  aria-describedby={undefined}
                  className="fixed inset-y-0 right-0 z-[91] flex w-[82vw] max-w-xs flex-col bg-white shadow-soft focus:outline-none data-[state=closed]:animate-[drawer-out_200ms_ease-in_forwards] data-[state=open]:animate-[drawer-in_260ms_cubic-bezier(0.22,1,0.36,1)] lg:hidden"
                >
                  <div className="flex h-16 shrink-0 items-center justify-between border-b border-hairline px-5">
                    <Dialog.Title className="text-base font-bold">القائمة</Dialog.Title>
                    <Dialog.Close
                      aria-label="إغلاق القائمة"
                      className="inline-flex size-11 cursor-pointer items-center justify-center rounded-xl border border-hairline text-ink"
                    >
                      <X className="size-5" aria-hidden />
                    </Dialog.Close>
                  </div>

                  <nav className="flex flex-1 flex-col overflow-y-auto px-3 py-3" aria-label="التنقل">
                    {navLinks.map((l) => (
                      <Link
                        key={l.href}
                        href={l.href}
                        onClick={() => setOpen(false)}
                        className="rounded-lg px-3 py-3.5 text-base font-medium text-ink-soft hover:bg-surface hover:text-ink"
                      >
                        {l.label}
                      </Link>
                    ))}
                  </nav>

                  <div className="grid shrink-0 gap-3 border-t border-hairline p-5">
                    <Button href={waLink()} variant="primary" target="_blank" rel="noopener">
                      <MessageCircle aria-hidden /> واتساب
                    </Button>
                    <Button href={telSecondary} variant="secondary">
                      <Phone aria-hidden /> اتصال
                    </Button>
                  </div>
                </Dialog.Content>
              </Dialog.Portal>
            </Dialog.Root>
          </div>
        </div>
      </Container>
    </header>
  );
}
