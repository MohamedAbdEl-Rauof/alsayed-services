import { MessageSquare, Search, FileText, CheckCircle2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/ui/Reveal";

const steps: { num: string; title: string; body: string; icon: LucideIcon }[] = [
  {
    num: "01",
    title: "تواصل",
    body: "راسلنا على واتساب أو اتصل بنا، وبيّن لنا ما تحتاجه في بيتك.",
    icon: MessageSquare,
  },
  {
    num: "02",
    title: "معاينة مجانية",
    body: "نحدد موعداً ونحضر إلى الموقع لنرى العمل ونأخذ المقاسات.",
    icon: Search,
  },
  {
    num: "03",
    title: "عرض سعر مكتوب",
    body: "نرسل لك عرضاً واضحاً بالتفاصيل والمدة والسعر قبل البدء.",
    icon: FileText,
  },
  {
    num: "04",
    title: "التنفيذ والتسليم",
    body: "ننفّذ العمل في موعده ونسلّمه نظيفاً وجاهزاً للاستخدام.",
    icon: CheckCircle2,
  },
];

export function Process() {
  return (
    <Section
      eyebrow="كيف نعمل"
      title="أربع خطوات بسيطة حتى نبدأ"
      subtitle="عملية واضحة من أول رسالة حتى تسليم العمل، بدون تعقيد."
    >
      <div className="relative">
        {/* Desktop dashed connector behind the circles */}
        <div
          className="absolute right-[12.5%] left-[12.5%] top-7 hidden border-t-2 border-dashed border-hairline lg:block"
          aria-hidden
        />
        <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal
                key={s.num}
                delay={i * 0.08}
                className="relative flex gap-4 lg:flex-col lg:items-center lg:gap-4 lg:text-center"
              >
                {/* Mobile vertical connector */}
                {i < steps.length - 1 && (
                  <span
                    className="absolute right-[27px] top-14 h-[calc(100%+1.5rem)] w-px border-r-2 border-dashed border-hairline sm:hidden"
                    aria-hidden
                  />
                )}
                <div className="relative z-10 grid size-14 shrink-0 place-items-center rounded-full border border-hairline bg-white text-brand shadow-soft-sm">
                  <Icon className="size-6" strokeWidth={1.75} aria-hidden />
                  <span className="nums absolute -bottom-2 -left-1 rounded-full bg-brand-deep px-1.5 py-0.5 text-[11px] font-bold text-white">
                    {s.num}
                  </span>
                </div>
                <div className="lg:flex lg:flex-col lg:items-center">
                  <h3 className="text-lg font-bold">{s.title}</h3>
                  <p className="mt-1 max-w-[16rem] text-sm leading-relaxed text-ink-soft">
                    {s.body}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}
