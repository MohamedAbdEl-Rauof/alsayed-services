import { Phone, MessageCircle } from "lucide-react";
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
      <div className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-2">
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
    </Section>
  );
}
