"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import { MessageCircle, Phone, CheckCircle2, MapPin } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { BeforeAfter } from "@/components/ui/BeforeAfter";
import { waLink, telPrimary } from "@/lib/waLink";
import { track } from "@/lib/analytics";

const trust = [
  "معاينة مجانية",
  "أسعار واضحة",
  "ضمان على التنفيذ",
  "التزام بالموعد",
];

export function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  // Subtle parallax (<6% of travel).
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 36]);

  const stagger: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08 } },
  };
  const item: Variants = reduce
    ? {}
    : {
        hidden: { opacity: 0, y: 16 },
        show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
      };

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-gradient-to-b from-brand-tint/50 to-bg"
    >
      {/* faint blueprint ticks, decorative */}
      <div className="grid-ticks absolute inset-0 opacity-40" aria-hidden />
      <Container className="relative">
        <div className="grid items-center gap-10 py-14 lg:grid-cols-2 lg:gap-12 lg:py-24">
          {/* Text column (start = right in RTL) */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            className="flex flex-col items-start gap-6"
          >
            <motion.span
              variants={item}
              className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-white px-3.5 py-1.5 text-sm font-semibold text-brand-deep"
            >
              <MapPin className="size-4" aria-hidden />
              مكة • جدة
            </motion.span>

            <motion.h1
              variants={item}
              className="text-balance text-3xl leading-[1.15] sm:text-4xl lg:text-5xl"
            >
              كل اللي يحتاجه بيتك من دهانات وترميمات…{" "}
              <span className="text-brand-deep">تحت سقف واحد</span>
            </motion.h1>

            <motion.p
              variants={item}
              className="max-w-xl text-pretty text-lg text-ink-soft"
            >
              فريق واحد تثق فيه يتكفّل بكل شغل بيتك — من الدهان والسيراميك إلى الكهرباء
              والسباكة والعزل. معاينة مجانية بالموقع وعرض سعر مكتوب وواضح قبل ما نبدأ.
            </motion.p>

            <motion.div variants={item} className="flex flex-wrap items-center gap-3">
              <Button
                href={waLink()}
                target="_blank"
                rel="noopener"
                size="lg"
                onClick={() => track("cta_whatsapp", { source: "hero" })}
              >
                <MessageCircle aria-hidden /> اطلب عرض سعر عبر واتساب
              </Button>
              <Button
                href={telPrimary}
                variant="secondary"
                size="lg"
                onClick={() => track("cta_call", { source: "hero" })}
              >
                <Phone aria-hidden /> اتصل بنا
              </Button>
            </motion.div>

            <motion.ul
              variants={item}
              className="flex flex-wrap gap-x-6 gap-y-2.5 pt-2"
            >
              {trust.map((t) => (
                <li key={t} className="flex items-center gap-2 text-sm font-medium text-ink">
                  <CheckCircle2 className="size-5 text-brand" aria-hidden />
                  {t}
                </li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Visual column (end = left in RTL) */}
          <motion.div
            style={{ y }}
            initial={reduce ? false : { opacity: 0, scale: 0.98 }}
            animate={reduce ? {} : { opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
            className="relative"
          >
            <BeforeAfter
              beforeSrc="/hero-before.jpg"
              afterSrc="/hero-after.jpg"
              alt="صالة سكنية قبل وبعد أعمال الترميم والدهان"
              ratio={4 / 5}
              priority
              className="w-full"
            />

            {/* Floating stat card */}
            <div className="absolute -bottom-5 right-4 flex items-center gap-3 rounded-2xl border border-hairline bg-white/95 px-4 py-3 shadow-soft backdrop-blur-sm sm:right-6">
              <span className="nums font-display text-3xl font-bold leading-none text-brand">
                +12
              </span>
              <span className="text-sm font-medium leading-tight text-ink-soft">
                سنة خبرة
                <br />
                في خدمة بيوت مكة وجدة
              </span>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
