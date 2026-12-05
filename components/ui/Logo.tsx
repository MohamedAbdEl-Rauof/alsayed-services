import { cn } from "@/lib/cn";
import { site } from "@/content/site";

/**
 * Brand lockup. The mark is a house paired with a service gear — "home
 * technical services" — in the two brand blues, built in SVG (crisp at any size).
 */
export function Logo({
  showText = true,
  className,
}: {
  showText?: boolean;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark className="size-9 shrink-0" />
      {showText && (
        <span className="flex flex-col leading-tight">
          <span className="font-display text-base font-bold text-ink">
            مؤسسة السيد
          </span>
          <span className="text-[11px] font-medium text-ink-soft">
            للخدمات الفنية
          </span>
        </span>
      )}
      <span className="sr-only">{site.name}</span>
    </span>
  );
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      role="img"
      aria-hidden="true"
      fill="none"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* house — deep brand blue */}
      <g stroke="#1e4fb0">
        <path d="M9 21v-6a2 2 0 0 1 2 -2h1.6" />
        <path d="M20 11l-8 -8l-9 9h2v7a2 2 0 0 0 2 2h4.159" />
      </g>
      {/* service gear — bright brand blue */}
      <g stroke="#2e7cf6">
        <path d="M18 18m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
        <path d="M18 14.5v1.5" />
        <path d="M18 20v1.5" />
        <path d="M21.032 16.25l-1.299 .75" />
        <path d="M16.27 19l-1.3 .75" />
        <path d="M14.97 16.25l1.3 .75" />
        <path d="M19.733 19l1.3 .75" />
      </g>
    </svg>
  );
}
