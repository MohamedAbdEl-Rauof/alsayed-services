import { ShieldCheck, ClipboardCheck, Wallet, BadgeCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { IconBadge } from "@/components/ui/IconBadge";
import { Reveal } from "@/components/ui/Reveal";

const points: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: ShieldCheck,
    title: "سلامة والتزام",
    body: "فريق منضبط يحترم بيتك ومواعيدك، ويترك الموقع نظيفاً بعد كل عمل.",
  },
  {
    icon: ClipboardCheck,
    title: "معاينة مجانية بالموقع",
    body: "نحضر لنرى العمل على الطبيعة قبل أي التزام، داخل مكة وجدة.",
  },
  {
    icon: Wallet,
    title: "أسعار شفافة",
    body: "عرض سعر مكتوب وواضح من البداية، بدون مفاجآت أو زيادات لاحقة.",
  },
  {
    icon: BadgeCheck,
    title: "ضمان على التنفيذ",
    body: "نضمن جودة عملنا، ونقدّم ضماناً خاصاً على أعمال العزل.",
  },
];

export function WhyUs() {
  return (
    <Section
      surface
      eyebrow="لماذا نحن"
      title="راحة بال من أول اتصال"
      subtitle="نجمع بين جودة الصنعة وأمانة التعامل حتى تطمئن على بيتك."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {points.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.06} className="flex flex-col gap-3">
            <IconBadge icon={p.icon} size="lg" />
            <h3 className="text-lg font-bold">{p.title}</h3>
            <p className="text-sm leading-relaxed text-ink-soft">{p.body}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
