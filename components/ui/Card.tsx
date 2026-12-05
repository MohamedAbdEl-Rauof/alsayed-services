import { cn } from "@/lib/cn";

/**
 * Surface card. `interactive` adds the brand-ring hover lift used by
 * service / quote cards (ring transitions to --brand at 150ms).
 */
export function Card({
  interactive = false,
  className,
  children,
}: {
  interactive?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-hairline bg-white p-6 shadow-soft-sm",
        interactive &&
          "ring-1 ring-transparent transition-all duration-150 hover:-translate-y-0.5 hover:border-brand/40 hover:ring-brand hover:shadow-soft",
        className
      )}
    >
      {children}
    </div>
  );
}
