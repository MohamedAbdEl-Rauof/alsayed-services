import { cn } from "@/lib/cn";

/** Small rounded chip. Used for eyebrow pills and district chips. */
export function Pill({
  tone = "surface",
  className,
  children,
}: {
  tone?: "surface" | "brand" | "outline";
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium",
        tone === "surface" && "bg-surface text-ink-soft",
        tone === "brand" && "bg-brand-tint text-brand-deep",
        tone === "outline" && "border border-hairline bg-white text-ink-soft",
        className
      )}
    >
      {children}
    </span>
  );
}
