import Link from "next/link";
import { MessageCircle, Phone, MapPin } from "lucide-react";
import { Container } from "./Container";
import { Logo } from "@/components/ui/Logo";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { coverage } from "@/content/districts";
import { waLink, waLinkSecondary, telPrimary, telSecondary } from "@/lib/waLink";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.5" cy="6.5" r="1.3" fill="currentColor" />
    </svg>
  );
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M16.5 3c.3 2.1 1.5 3.6 3.5 3.9v2.4c-1.3.1-2.5-.3-3.6-1v5.3c0 3.3-2.4 5.4-5.3 5.4-2.8 0-4.9-2-4.9-4.7 0-2.8 2.2-4.8 5-4.6v2.5c-.4-.1-.8-.2-1.2-.1-1.1.1-1.9 1-1.8 2.2.1 1.1 1 1.9 2.1 1.8 1.2 0 2-.9 2-2.3V3h2.9z" />
    </svg>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-hairline bg-surface">
      <Container>
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand blurb */}
          <div className="lg:col-span-1">
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-soft">
              {site.tagline}. فريق واحد موثوق يتولى كل خدمات منزلك في مكة المكرمة وجدة،
              بمعاينة مجانية وأسعار واضحة.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={waLink()}
                target="_blank"
                rel="noopener"
                aria-label="واتساب"
                className="inline-flex size-10 items-center justify-center rounded-xl border border-hairline bg-white text-brand transition-colors hover:border-brand/40"
              >
                <MessageCircle className="size-5" aria-hidden />
              </a>
              <a
                href={site.social.instagram}
                aria-label="إنستغرام"
                className="inline-flex size-10 items-center justify-center rounded-xl border border-hairline bg-white text-brand transition-colors hover:border-brand/40"
              >
                <InstagramIcon className="size-5" />
              </a>
              <a
                href={site.social.tiktok}
                aria-label="تيك توك"
                className="inline-flex size-10 items-center justify-center rounded-xl border border-hairline bg-white text-brand transition-colors hover:border-brand/40"
              >
                <TikTokIcon className="size-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <nav aria-label="الخدمات">
            <h3 className="text-sm font-bold text-ink">الخدمات</h3>
            <ul className="mt-4 space-y-2.5">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="text-sm text-ink-soft transition-colors hover:text-brand"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Cities */}
          <nav aria-label="المدن">
            <h3 className="text-sm font-bold text-ink">المدن</h3>
            <ul className="mt-4 space-y-2.5">
              {coverage.map((c) => (
                <li key={c.city} className="flex items-center gap-2 text-sm text-ink-soft">
                  <MapPin className="size-4 text-brand" aria-hidden />
                  {c.city}
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold text-ink">تواصل</h3>
            <ul className="mt-4 space-y-3 text-sm text-ink-soft">
              {[
                { display: site.phones.primary.display, tel: telPrimary, wa: waLink() },
                { display: site.phones.secondary.display, tel: telSecondary, wa: waLinkSecondary() },
              ].map((n) => (
                <li key={n.display} className="flex items-center gap-3">
                  <span className="nums" dir="ltr">
                    {n.display}
                  </span>
                  <a
                    href={n.tel}
                    aria-label={`اتصال ${n.display}`}
                    className="text-brand transition-colors hover:text-brand-deep"
                  >
                    <Phone className="size-4" aria-hidden />
                  </a>
                  <a
                    href={n.wa}
                    target="_blank"
                    rel="noopener"
                    aria-label={`واتساب ${n.display}`}
                    className="text-brand transition-colors hover:text-brand-deep"
                  >
                    <MessageCircle className="size-4" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-hairline py-6 text-sm text-ink-soft sm:flex-row">
          <p>
            © {year} {site.name}. جميع الحقوق محفوظة.
          </p>
          <p>مكة المكرمة • جدة</p>
        </div>
      </Container>
    </footer>
  );
}
