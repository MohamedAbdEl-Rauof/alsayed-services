"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion, type Variants } from "framer-motion";
import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import { X, Images } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { BeforeAfter } from "@/components/ui/BeforeAfter";
import { cn } from "@/lib/cn";
import { getBlur } from "@/lib/placeholders";
import {
  gallery,
  galleryFilters,
  type GalleryCategory,
  type GalleryItem,
} from "@/content/gallery";
import { track } from "@/lib/analytics";

export function Gallery() {
  const [filter, setFilter] = useState<GalleryCategory | "all">("all");
  const [open, setOpen] = useState<GalleryItem | null>(null);
  const reduce = useReducedMotion();

  const items = gallery.filter((g) => filter === "all" || g.category === filter);

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.04 } },
  };
  const itemV: Variants = reduce
    ? { hidden: {}, show: {} }
    : {
        hidden: { opacity: 0, scale: 0.96 },
        show: { opacity: 1, scale: 1, transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] } },
      };

  return (
    <Section
      id="gallery"
      surface
      eyebrow="أعمالنا"
      title="شوف الفرق بنفسك"
      subtitle="نماذج من شغلنا — بعض الصور فيها «قبل وبعد»، اسحب وشوف الفرق."
    >
      {/* Filters */}
      <div className="mb-8 flex flex-wrap justify-center gap-2">
        {galleryFilters.map((f) => (
          <button
            key={f.key}
            type="button"
            onClick={() => setFilter(f.key)}
            aria-pressed={filter === f.key}
            className={cn(
              "cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition-colors",
              filter === f.key
                ? "bg-brand-deep text-white"
                : "border border-hairline bg-white text-ink-soft hover:border-brand/40 hover:text-ink"
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Masonry grid — crossfades + staggers when the filter changes */}
      <AnimatePresence mode="wait">
        <motion.div
          key={filter}
          variants={container}
          initial="hidden"
          animate="show"
          exit={reduce ? undefined : { opacity: 0, transition: { duration: 0.15 } }}
          className="columns-2 gap-4 md:columns-3 [&>*]:mb-4"
        >
          {items.map((item) => (
            <motion.button
              key={item.id}
              variants={itemV}
              type="button"
              onClick={() => {
                setOpen(item);
                track("gallery_open", { id: item.id });
              }}
              className="group relative block w-full cursor-pointer overflow-hidden rounded-2xl border border-hairline bg-white break-inside-avoid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={item.w}
                height={item.h}
                sizes="(max-width: 768px) 50vw, 33vw"
                placeholder="blur"
                blurDataURL={getBlur(item.src)}
                className="h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              {item.before && (
                <span className="absolute bottom-3 right-3 rounded-full bg-ink/80 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                  قبل / بعد
                </span>
              )}
              <span className="absolute inset-0 bg-ink/0 transition-colors group-hover:bg-ink/5" />
            </motion.button>
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Lightbox */}
      <Dialog.Root open={!!open} onOpenChange={(v) => !v && setOpen(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[100] bg-ink/70 backdrop-blur-sm data-[state=open]:animate-[fade-in_200ms_ease]" />
          {/* Width is capped by the viewport height too (via the photo's ratio),
              so a tall portrait photo never runs off a short laptop screen and
              the close button above the frame stays on screen. */}
          <Dialog.Content
            className="fixed left-1/2 top-1/2 z-[101] -translate-x-1/2 -translate-y-1/2 focus:outline-none"
            style={{
              width: open
                ? `min(92vw, 48rem, calc((100dvh - 7rem) * ${(open.w / open.h).toFixed(4)}))`
                : undefined,
            }}
          >
            <Dialog.Title className="sr-only">{open?.alt ?? "صورة العمل"}</Dialog.Title>
            <Dialog.Close
              className="absolute -top-12 left-0 inline-flex size-10 cursor-pointer items-center justify-center rounded-full bg-white/90 text-ink"
              aria-label="إغلاق"
            >
              <X className="size-5" />
            </Dialog.Close>
            {open &&
              (open.before ? (
                <BeforeAfter
                  beforeSrc={open.before}
                  afterSrc={open.src}
                  alt={open.alt}
                  ratio={open.w / open.h}
                  sizes="(max-width: 768px) 92vw, 768px"
                  className="w-full"
                />
              ) : (
                <div className="overflow-hidden rounded-2xl bg-white">
                  <Image
                    src={open.src}
                    alt={open.alt}
                    width={open.w}
                    height={open.h}
                    sizes="(max-width: 768px) 92vw, 768px"
                    placeholder="blur"
                    blurDataURL={getBlur(open.src)}
                    className="h-auto w-full object-contain"
                  />
                </div>
              ))}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      {items.length === 0 && (
        <p className="flex items-center justify-center gap-2 py-10 text-ink-soft">
          <Images className="size-5" aria-hidden /> لا توجد صور في هذا التصنيف بعد.
        </p>
      )}
    </Section>
  );
}
