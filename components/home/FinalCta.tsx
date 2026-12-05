import { MessageCircle, Phone } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { waLink, telPrimary } from "@/lib/waLink";

export function FinalCta() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <Reveal className="relative overflow-hidden rounded-[28px] bg-brand-tint px-6 py-14 text-center sm:px-12">
          <div className="grid-ticks absolute inset-0 opacity-50" aria-hidden />
          <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-5">
            <span className="edge-rule w-12" aria-hidden />
            <h2 className="text-balance text-3xl sm:text-4xl">
              جاهزين نبدأ شغل بيتك اليوم؟
            </h2>
            <p className="text-pretty text-lg text-ink-soft">
              معاينة مجانية وعرض سعر واضح خلال وقت قصير. تواصل معنا الآن واترك الباقي علينا.
            </p>
            <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
              <Button href={waLink()} target="_blank" rel="noopener" size="lg">
                <MessageCircle aria-hidden /> راسلنا على واتساب
              </Button>
              <Button href={telPrimary} variant="secondary" size="lg">
                <Phone aria-hidden /> اتصل الآن
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
