import { cn } from "@/lib/cn";
import type { LucideIcon } from "lucide-react";

/** Rounded icon tile (brand-tint bg, brand icon). */
export function IconBadge({
  icon: Icon,
  className,
  size = "md",
}: {
  icon: LucideIcon;
  className?: string;
  size?: "md" | "lg";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-xl bg-brand-tint text-brand-deep",
        size === "md" && "size-11",
        size === "lg" && "size-14",
        className
      )}
      aria-hidden
    >
      <Icon className={size === "lg" ? "size-7" : "size-6"} strokeWidth={1.75} />
    </span>
  );
}
