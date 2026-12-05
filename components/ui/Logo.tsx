import { cn } from "@/lib/cn";
import { site } from "@/content/site";

/**
 * Brand lockup. The mark is a paint roller whose three falling paint
 * strokes echo the teeth of the letter "س" (السيد) — built in SVG, not a bitmap.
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
      viewBox="0 0 40 40"
      className={className}
      role="img"
      aria-hidden="true"
      fill="none"
    >
      {/* roller cylinder */}
      <rect x="6" y="9" width="22" height="9" rx="4.5" fill="#2e7cf6" />
      {/* handle arm + grip */}
      <path
        d="M28 13.5h5V6"
        stroke="#0e1a2b"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M30.5 6h4.5" stroke="#0e1a2b" strokeWidth="2.6" strokeLinecap="round" />
      {/* three paint strokes = teeth of "س" */}
      <path
        d="M11 18v10M17 18v6M23 18v10"
        stroke="#2e7cf6"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      {/* baseline bowl to settle the seen shape */}
      <path
        d="M11 28h12a3 3 0 0 0 3-3"
        stroke="#1e4fb0"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
