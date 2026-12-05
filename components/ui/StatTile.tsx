import { cn } from "@/lib/cn";

/** Big number + label. Used in the hero stat card and the why-us strip. */
export function StatTile({
  value,
  label,
  className,
}: {
  value: string;
  label: string;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col", className)}>
      <span className="nums font-display text-3xl font-bold leading-none text-ink">
        {value}
      </span>
      <span className="mt-1 text-sm text-ink-soft">{label}</span>
    </div>
  );
}
