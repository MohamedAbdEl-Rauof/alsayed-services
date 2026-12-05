import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Card } from "@/components/ui/Card";
import { IconBadge } from "@/components/ui/IconBadge";
import { Reveal } from "@/components/ui/Reveal";
import { serviceIcons } from "@/lib/icons";
import { servicesBySlug } from "@/content/services";
import { waLink } from "@/lib/waLink";

// Four most-requested services for the quick quote strip.
const quickSlugs = ["painting", "tiling", "gypsum", "renovation"] as const;

export function QuickQuote() {
  return (
    <section aria-label="عروض أسعار سريعة" className="relative pt-8 pb-2 sm:pt-10">
      <Container>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {quickSlugs.map((slug, i) => {
            const s = servicesBySlug[slug];
            const Icon = serviceIcons[s.icon];
            return (
              <Reveal key={slug} delay={i * 0.06}>
                <Card interactive className="flex h-full flex-col gap-3 p-5">
                  <IconBadge icon={Icon} />
                  <div className="flex-1">
                    <h3 className="text-lg font-bold">{s.short}</h3>
                    <p className="mt-1 text-sm text-ink-soft">{s.description}</p>
                  </div>
                  <a
                    href={waLink(s.title)}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-deep transition-colors hover:text-brand"
                  >
                    اطلب عرض سعر
                    <ArrowLeft className="size-4" aria-hidden />
                  </a>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
