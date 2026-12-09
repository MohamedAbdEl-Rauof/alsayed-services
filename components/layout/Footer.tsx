import Link from "next/link";
import { MessageCircle, Phone, MapPin } from "lucide-react";
import { Container } from "./Container";
import { Logo } from "@/components/ui/Logo";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { coverage } from "@/content/districts";
import { waLink, waLinkSecondary, telPrimary, telSecondary } from "@/lib/waLink";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-hairline bg-surface">
      <Container>
        {/* Phones: brand on its own row, then الخدمات and المدن side by side,
            then contact on its own row. Two even columns from sm, four from lg. */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-14 lg:grid-cols-4 lg:gap-x-10">
          {/* Brand blurb */}
          <div className="col-span-2 sm:col-span-1">
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-soft">
              {site.tagline}. فريق واحد تثق فيه يتكفّل بكل شغل بيتك في مكة وجدة،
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

          {/* Contact. On phones the two numbers sit side by side, each with its
              call / WhatsApp buttons underneath; from sm they stack as rows. */}
          <div className="col-span-2 sm:col-span-1">
            <h3 className="text-sm font-bold text-ink">تواصل</h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-4 text-sm text-ink-soft sm:grid-cols-1 sm:gap-y-2">
              {[
                { display: site.phones.primary.display, tel: telPrimary, wa: waLink() },
                { display: site.phones.secondary.display, tel: telSecondary, wa: waLinkSecondary() },
              ].map((n) => (
                <li
                  key={n.display}
                  className="flex flex-col items-start gap-2 sm:flex-row sm:items-center"
                >
                  <span className="nums sm:me-1" dir="ltr">
                    {n.display}
                  </span>
                  <span className="flex items-center gap-2">
                    <a
                      href={n.tel}
                      aria-label={`اتصال ${n.display}`}
                      className="inline-flex size-10 items-center justify-center rounded-xl border border-hairline bg-white text-brand transition-colors hover:border-brand/40"
                    >
                      <Phone className="size-5" aria-hidden />
                    </a>
                    <a
                      href={n.wa}
                      target="_blank"
                      rel="noopener"
                      aria-label={`واتساب ${n.display}`}
                      className="inline-flex size-10 items-center justify-center rounded-xl border border-hairline bg-white text-brand transition-colors hover:border-brand/40"
                    >
                      <MessageCircle className="size-5" aria-hidden />
                    </a>
                  </span>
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
