"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";
import { cn } from "@/lib/cn";
import { getBlur } from "@/lib/placeholders";

type Props = {
  beforeSrc: string;
  afterSrc: string;
  alt: string;
  /** Intrinsic ratio for layout stability. */
  ratio?: number;
  priority?: boolean;
  sizes?: string;
  className?: string;
};

/**
 * Draggable before/after reveal. The product of a painter/renovator is the
 * transformation — so this is the hero's thesis. Works by drag or keyboard;
 * no auto-motion is required, so reduced-motion users lose nothing.
 */
export function BeforeAfter({
  beforeSrc,
  afterSrc,
  alt,
  ratio = 4 / 5,
  priority = false,
  sizes = "(max-width: 1024px) 100vw, 560px",
  className,
}: Props) {
  const [pos, setPos] = useState(55);
  const [active, setActive] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const setFromClientX = useCallback((clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const p = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(0, Math.min(100, p)));
  }, []);

  useEffect(() => {
    if (!active) return;
    const move = (e: PointerEvent) => setFromClientX(e.clientX);
    const up = () => setActive(false);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  }, [active, setFromClientX]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 4));
    if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + 4));
    if (e.key === "Home") setPos(0);
    if (e.key === "End") setPos(100);
  };

  return (
    <div
      ref={ref}
      className={cn(
        "group relative select-none overflow-hidden rounded-2xl shadow-soft",
        className
      )}
      style={{ aspectRatio: String(ratio), touchAction: "none" }}
      onPointerDown={(e) => {
        setActive(true);
        setFromClientX(e.clientX);
      }}
    >
      {/* AFTER (base) */}
      <Image
        src={afterSrc}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        placeholder="blur"
        blurDataURL={getBlur(afterSrc)}
        className="object-cover"
      />

      {/* BEFORE (clipped to the right of the divider — the RTL "start" side) */}
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 0 0 ${pos}%)` }}
        aria-hidden
      >
        <Image
          src={beforeSrc}
          alt=""
          fill
          sizes={sizes}
          priority={priority}
          placeholder="blur"
          blurDataURL={getBlur(beforeSrc)}
          className="object-cover"
        />
      </div>

      {/* Labels — "before" on the right (RTL start), "after" on the left */}
      <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-ink/75 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
        قبل
      </span>
      <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-brand-deep px-3 py-1 text-xs font-semibold text-white">
        بعد
      </span>

      {/* Divider + handle (the painter's clean edge) */}
      <div
        className="absolute inset-y-0 w-0.5 bg-white shadow-[0_0_0_1px_rgba(14,26,43,0.15)]"
        style={{ left: `calc(${pos}% - 1px)` }}
        aria-hidden
      />
      <button
        type="button"
        role="slider"
        aria-label="اسحب لمقارنة قبل وبعد"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pos)}
        onKeyDown={onKey}
        onPointerDown={(e) => {
          e.stopPropagation();
          setActive(true);
        }}
        className="absolute top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-brand bg-white text-brand shadow-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        style={{ left: `${pos}%` }}
      >
        <MoveHorizontal className="size-5" aria-hidden />
      </button>
    </div>
  );
}
