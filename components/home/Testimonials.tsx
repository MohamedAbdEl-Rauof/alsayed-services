import { Star, Quote } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { testimonials } from "@/content/testimonials";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5" role="img" aria-label={`${rating} من 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={i < rating ? "size-4 fill-brand text-brand" : "size-4 text-hairline"}
          aria-hidden
        />
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <Section
      id="testimonials"
      eyebrow="آراء العملاء"
      title="شهادات من بيوت خدمناها"
      subtitle="رضا عملائنا في مكة وجدة هو أساس استمرارنا."
    >
      <div className="grid gap-5 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <Reveal key={t.name} delay={i * 0.08}>
            <Card className="flex h-full flex-col gap-4">
              <div className="flex items-center justify-between">
                <Stars rating={t.rating} />
                <Quote className="size-7 text-brand-tint" aria-hidden />
              </div>
              <p className="flex-1 text-[15px] leading-relaxed text-ink">{t.body}</p>
              <div className="border-t border-hairline pt-4">
                <p className="font-bold">{t.name}</p>
                <p className="text-sm text-ink-soft">{t.district}</p>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
