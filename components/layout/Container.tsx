import { cn } from "@/lib/cn";

/** Centered max-1200px content column with responsive gutters. */
export function Container({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-[1200px] px-5 sm:px-6 lg:px-8", className)}>
      {children}
    </div>
  );
}
