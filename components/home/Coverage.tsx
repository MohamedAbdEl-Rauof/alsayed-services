import { MapPin } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Card } from "@/components/ui/Card";
import { Pill } from "@/components/ui/Pill";
import { Reveal } from "@/components/ui/Reveal";
import { coverage } from "@/content/districts";

export function Coverage() {
  return (
    <Section
      id="coverage"
      surface
      eyebrow="مناطق الخدمة"
      title="نصل إلى حيّك في مكة وجدة"
      subtitle="نغطي أغلب أحياء المدينتين. لم تجد حيّك؟ تواصل معنا ونرتب لك المعاينة."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {coverage.map((c, i) => (
          <Reveal key={c.city} delay={i * 0.08}>
            <Card className="h-full">
              <div className="flex items-center gap-2.5">
                <span className="grid size-10 place-items-center rounded-xl bg-brand-tint text-brand">
                  <MapPin className="size-5" aria-hidden />
                </span>
                <h3 className="text-xl font-bold">{c.city}</h3>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {c.districts.map((d) => (
                  <li key={d}>
                    <Pill tone="outline">{d}</Pill>
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
