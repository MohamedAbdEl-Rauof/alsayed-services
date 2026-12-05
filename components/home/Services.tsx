import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Card } from "@/components/ui/Card";
import { IconBadge } from "@/components/ui/IconBadge";
import { Reveal } from "@/components/ui/Reveal";
import { services } from "@/content/services";
import { serviceIcons } from "@/lib/icons";

export function Services() {
  return (
    <Section
      id="services"
      eyebrow="خدماتنا"
      title="كل ما يحتاجه بيتك من تخصص واحد"
      subtitle="ثمان خدمات أساسية ننفّذها بأنفسنا بمعايير تشطيب عالية، بدون وسطاء."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s, i) => {
          const Icon = serviceIcons[s.icon];
          return (
            <Reveal key={s.slug} delay={(i % 4) * 0.05}>
              <Card interactive className="flex h-full flex-col gap-4">
                <div className="flex items-start justify-between">
                  <IconBadge icon={Icon} size="lg" />
                  <span className="nums font-display text-lg font-bold text-hairline">
                    {s.num}
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                    {s.description}
                  </p>
                </div>
                <Link
                  href={`/services/${s.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition-colors hover:text-brand-deep"
                >
                  تفاصيل الخدمة
                  <ArrowLeft className="size-4" aria-hidden />
                </Link>
              </Card>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
