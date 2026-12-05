import { Phone, MessageCircle, Clock, MapPin } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { site } from "@/content/site";
import { waLink, telPrimary, telSecondary } from "@/lib/waLink";

export function Contact() {
  return (
    <Section
      id="contact"
      eyebrow="تواصل معنا"
      title="تواصل معنا مباشرة"
      subtitle="راسلنا على واتساب أو اتصل بنا — نرد بسرعة ونرتّب لك معاينة مجانية."
    >
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        {/* Contact methods (start = right in RTL) */}
        <div className="flex flex-col gap-4">
          {/* WhatsApp — the fastest way to reach us */}
          <div className="rounded-2xl border border-hairline bg-white p-6 shadow-soft-sm sm:p-8">
            <div className="flex items-center gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand-deep">
                <MessageCircle className="size-6" aria-hidden />
              </span>
              <div>
                <p className="text-sm text-ink-soft">الأسرع للرد — واتساب</p>
                <p className="nums text-lg font-bold" dir="ltr">
                  {site.phones.primary.display}
                </p>
              </div>
            </div>
            <Button
              href={waLink()}
              target="_blank"
              rel="noopener"
              size="lg"
              className="mt-5 w-full"
            >
              <MessageCircle aria-hidden /> راسلنا على واتساب
            </Button>
          </div>

          {/* Call */}
          <div className="grid gap-3 sm:grid-cols-2">
            <a
              href={telPrimary}
              className="flex items-center gap-3 rounded-2xl border border-hairline bg-white p-5 transition-colors hover:border-brand/40"
            >
              <Phone className="size-5 text-brand" aria-hidden />
              <span>
                <span className="block text-xs text-ink-soft">اتصال</span>
                <span className="nums font-semibold" dir="ltr">
                  {site.phones.primary.display}
                </span>
              </span>
            </a>
            <a
              href={telSecondary}
              className="flex items-center gap-3 rounded-2xl border border-hairline bg-white p-5 transition-colors hover:border-brand/40"
            >
              <Phone className="size-5 text-brand" aria-hidden />
              <span>
                <span className="block text-xs text-ink-soft">اتصال</span>
                <span className="nums font-semibold" dir="ltr">
                  {site.phones.secondary.display}
                </span>
              </span>
            </a>
          </div>

          {/* Hours */}
          <div className="flex items-center gap-3 rounded-2xl border border-hairline bg-surface p-5">
            <Clock className="size-5 text-brand" aria-hidden />
            <span className="font-medium">{site.hours}</span>
          </div>
        </div>

        {/* Service-area map (end = left in RTL) */}
        <div className="relative overflow-hidden rounded-2xl border border-hairline">
          <div className="flex items-center gap-2 border-b border-hairline bg-white px-4 py-3 text-sm font-semibold">
            <MapPin className="size-4 text-brand" aria-hidden /> نخدم مكة المكرمة وجدة
          </div>
          <iframe
            title="نطاق الخدمة: مكة المكرمة وجدة"
            src={`https://www.google.com/maps?q=${site.mapQuery}&z=9&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full min-h-[22rem] w-full"
          />
        </div>
      </div>
    </Section>
  );
}
