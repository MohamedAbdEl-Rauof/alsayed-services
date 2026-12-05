import { Phone, MessageCircle, MapPin } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { site } from "@/content/site";
import { waLink, waLinkSecondary, telPrimary, telSecondary } from "@/lib/waLink";

// Both lines are reachable on WhatsApp and by phone.
const lines = [
  { display: site.phones.primary.display, wa: waLink(), tel: telPrimary },
  { display: site.phones.secondary.display, wa: waLinkSecondary(), tel: telSecondary },
];

export function Contact() {
  return (
    <Section
      id="contact"
      eyebrow="تواصل معنا"
      title="تواصل معنا مباشرة"
      subtitle="كل الأرقام متاحة على واتساب والاتصال — كلّمنا ونرتب لك معاينة مجانية."
    >
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        {/* Contact methods (start = right in RTL) */}
        <div className="flex flex-col gap-4">
          {lines.map((line) => (
            <div
              key={line.display}
              className="rounded-2xl border border-hairline bg-white p-6 shadow-soft-sm"
            >
              <div className="flex items-center gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand-deep">
                  <MessageCircle className="size-6" aria-hidden />
                </span>
                <div>
                  <p className="text-sm text-ink-soft">واتساب واتصال</p>
                  <p className="nums text-lg font-bold" dir="ltr">
                    {line.display}
                  </p>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <Button href={line.wa} target="_blank" rel="noopener">
                  <MessageCircle aria-hidden /> واتساب
                </Button>
                <Button href={line.tel} variant="secondary">
                  <Phone aria-hidden /> اتصال
                </Button>
              </div>
            </div>
          ))}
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
