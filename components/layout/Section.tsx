import { cn } from "@/lib/cn";
import { Container } from "./Container";
import { Reveal } from "@/components/ui/Reveal";

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "start";
  className?: string;
}) {
  return (
    <Reveal
      className={cn(
        "flex max-w-2xl flex-col gap-3",
        align === "center" ? "mx-auto items-center text-center" : "items-start text-start",
        className
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            "flex items-center gap-3",
            align === "center" && "justify-center"
          )}
        >
          <span className="text-sm font-semibold tracking-wide text-brand-deep">
            {eyebrow}
          </span>
          <span className="edge-rule w-10" aria-hidden />
        </div>
      )}
      <h2 className="text-balance text-3xl sm:text-4xl">{title}</h2>
      {subtitle && (
        <p className="text-pretty text-lg text-ink-soft">{subtitle}</p>
      )}
    </Reveal>
  );
}

export function Section({
  id,
  eyebrow,
  title,
  subtitle,
  align = "center",
  surface = false,
  className,
  containerClassName,
  children,
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  align?: "center" | "start";
  surface?: boolean;
  className?: string;
  containerClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-24 py-16 sm:py-20 lg:py-24",
        surface && "bg-surface",
        className
      )}
    >
      <Container className={containerClassName}>
        {title && (
          <div className="mb-10 sm:mb-14">
            <SectionHeader
              eyebrow={eyebrow}
              title={title}
              subtitle={subtitle}
              align={align}
            />
          </div>
        )}
        {children}
      </Container>
    </section>
  );
}
