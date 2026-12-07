import { MapPin, Clock } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Pill } from "@/components/ui/Pill";
import { BeforeAfter } from "@/components/ui/BeforeAfter";
import { cn } from "@/lib/cn";
import { projects } from "@/content/projects";

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="أعمال نفّذناها"
      title="مشاريع شفناها من أول لآخر"
      subtitle="نماذج حقيقية من شغلنا — اسحب على الصورة وشوف الفرق قبل وبعد."
    >
      <div className="flex flex-col gap-14 lg:gap-20">
        {projects.map((p, i) => (
          <Reveal
            key={p.id}
            className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12"
          >
            <div className={cn(i % 2 === 1 && "lg:order-2")}>
              <BeforeAfter
                beforeSrc={p.before}
                afterSrc={p.after}
                alt={p.alt}
                ratio={p.w / p.h}
                sizes="(max-width: 1024px) 100vw, 560px"
              />
            </div>

            <div className={cn(i % 2 === 1 && "lg:order-1")}>
              <h3 className="text-2xl">{p.title}</h3>

              <div className="mt-3 flex flex-wrap gap-2">
                <Pill tone="brand">
                  <MapPin className="size-4" aria-hidden />
                  {p.city}
                </Pill>
                <Pill tone="outline">
                  <Clock className="size-4" aria-hidden />
                  {p.duration}
                </Pill>
              </div>

              <p className="mt-4 text-pretty text-lg leading-relaxed text-ink-soft">
                {p.story}
              </p>

              <ul className="mt-5 flex flex-wrap gap-2">
                {p.scope.map((s) => (
                  <li key={s}>
                    <Pill tone="surface">{s}</Pill>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
