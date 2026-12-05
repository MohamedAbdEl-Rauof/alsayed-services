"use client";

import { useRef, useState } from "react";
import {
  Phone,
  MessageCircle,
  Clock,
  MapPin,
  Send,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { waLink, telPrimary, telSecondary } from "@/lib/waLink";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/cn";

type Status = "idle" | "loading" | "success" | "error";
type FieldErrors = Partial<Record<"name" | "phone", string>>;

export function LeadForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const formRef = useRef<HTMLFormElement>(null);

  function validate(data: { name: string; phone: string }): FieldErrors {
    const e: FieldErrors = {};
    if (data.name.trim().length < 2) e.name = "فضلاً اكتب اسمك.";
    if (!/^0?5\d{8}$|^\+?9665\d{8}$/.test(data.phone.replace(/\s/g, "")))
      e.phone = "فضلاً اكتب رقم جوال صحيح.";
    return e;
  }

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const fd = new FormData(form);
    const payload = {
      name: String(fd.get("name") ?? ""),
      phone: String(fd.get("phone") ?? "").replace(/\s/g, ""),
      service: String(fd.get("service") ?? ""),
      district: String(fd.get("district") ?? ""),
      details: String(fd.get("details") ?? ""),
    };

    const clientErrors = validate(payload);
    if (Object.keys(clientErrors).length) {
      setErrors(clientErrors);
      (form.querySelector(`[name="${Object.keys(clientErrors)[0]}"]`) as HTMLElement)?.focus();
      return;
    }

    setErrors({});
    setStatus("loading");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("bad response");
      setStatus("success");
      track("lead_submit", { service: payload.service });
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  const fieldBase =
    "h-12 w-full rounded-xl border bg-white px-4 text-base text-ink placeholder:text-ink-soft/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

  return (
    <Section
      id="contact"
      eyebrow="تواصل معنا"
      title="اطلب معاينتك المجانية اليوم"
      subtitle="عبّئ النموذج وسنعاود الاتصال بك، أو راسلنا مباشرة على واتساب."
    >
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        {/* Form (start = right in RTL) */}
        <div className="rounded-2xl border border-hairline bg-white p-6 shadow-soft-sm sm:p-8">
          {status === "success" ? (
            <div
              role="status"
              className="flex min-h-[20rem] flex-col items-center justify-center gap-4 text-center"
            >
              <span className="grid size-16 place-items-center rounded-full bg-brand-tint text-brand">
                <CheckCircle2 className="size-9" aria-hidden />
              </span>
              <h3 className="text-2xl">تم استلام طلبك</h3>
              <p className="max-w-sm text-ink-soft">
                شكراً لتواصلك مع {site.shortName}. سنعاود الاتصال بك في أقرب وقت لترتيب
                المعاينة المجانية.
              </p>
              <Button
                variant="secondary"
                onClick={() => setStatus("idle")}
                className="mt-2"
              >
                إرسال طلب آخر
              </Button>
            </div>
          ) : (
            <form ref={formRef} onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-sm font-semibold">
                  الاسم <span className="text-accent">*</span>
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="اسمك الكريم"
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "name-err" : undefined}
                  className={cn(fieldBase, errors.name ? "border-accent" : "border-hairline")}
                />
                {errors.name && (
                  <p id="name-err" role="alert" className="mt-1.5 text-sm text-accent-deep">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold">
                  رقم الجوال <span className="text-accent">*</span>
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  dir="ltr"
                  placeholder="05xxxxxxxx"
                  aria-invalid={!!errors.phone}
                  aria-describedby={errors.phone ? "phone-err" : undefined}
                  className={cn(
                    fieldBase,
                    "text-start",
                    errors.phone ? "border-accent" : "border-hairline"
                  )}
                />
                {errors.phone && (
                  <p id="phone-err" role="alert" className="mt-1.5 text-sm text-accent-deep">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="service" className="mb-1.5 block text-sm font-semibold">
                    الخدمة
                  </label>
                  <select
                    id="service"
                    name="service"
                    defaultValue=""
                    className={cn(fieldBase, "border-hairline")}
                  >
                    <option value="">اختر الخدمة</option>
                    {services.map((s) => (
                      <option key={s.slug} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="district" className="mb-1.5 block text-sm font-semibold">
                    الحي
                  </label>
                  <input
                    id="district"
                    name="district"
                    type="text"
                    placeholder="مثال: العزيزية"
                    className={cn(fieldBase, "border-hairline")}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="details" className="mb-1.5 block text-sm font-semibold">
                  تفاصيل الطلب
                </label>
                <textarea
                  id="details"
                  name="details"
                  rows={4}
                  placeholder="اكتب لنا تفاصيل العمل المطلوب…"
                  className="w-full rounded-xl border border-hairline bg-white px-4 py-3 text-base text-ink placeholder:text-ink-soft/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                />
              </div>

              {status === "error" && (
                <p role="alert" className="text-sm text-accent-deep">
                  تعذّر إرسال الطلب. حاول مرة أخرى أو راسلنا على واتساب.
                </p>
              )}

              <Button type="submit" size="lg" disabled={status === "loading"} className="mt-1 w-full">
                {status === "loading" ? (
                  <>
                    <Loader2 className="animate-spin" aria-hidden /> جارٍ الإرسال…
                  </>
                ) : (
                  <>
                    <Send aria-hidden /> إرسال الطلب
                  </>
                )}
              </Button>
            </form>
          )}
        </div>

        {/* Contact info + map (end = left in RTL) */}
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-3">
            <a
              href={waLink()}
              target="_blank"
              rel="noopener"
              className="flex items-center gap-4 rounded-2xl border border-hairline bg-white p-5 transition-colors hover:border-brand/40"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent-deep">
                <MessageCircle className="size-6" aria-hidden />
              </span>
              <span>
                <span className="block text-sm text-ink-soft">واتساب (الأسرع)</span>
                <span className="nums block font-bold" dir="ltr">
                  {site.phones.primary.display}
                </span>
              </span>
            </a>
            <div className="grid gap-3 sm:grid-cols-2">
              <a
                href={telPrimary}
                className="flex items-center gap-3 rounded-2xl border border-hairline bg-white p-5 transition-colors hover:border-brand/40"
              >
                <Phone className="size-5 text-brand" aria-hidden />
                <span className="nums font-semibold" dir="ltr">
                  {site.phones.primary.display}
                </span>
              </a>
              <a
                href={telSecondary}
                className="flex items-center gap-3 rounded-2xl border border-hairline bg-white p-5 transition-colors hover:border-brand/40"
              >
                <Phone className="size-5 text-brand" aria-hidden />
                <span className="nums font-semibold" dir="ltr">
                  {site.phones.secondary.display}
                </span>
              </a>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-hairline bg-surface p-5">
              <Clock className="size-5 text-brand" aria-hidden />
              <span className="font-medium">{site.hours}</span>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-hairline">
            <div className="flex items-center gap-2 border-b border-hairline bg-white px-4 py-3 text-sm font-semibold">
              <MapPin className="size-4 text-brand" aria-hidden /> نخدم مكة المكرمة وجدة
            </div>
            <iframe
              title="نطاق الخدمة: مكة المكرمة وجدة"
              src={`https://www.google.com/maps?q=${site.mapQuery}&z=9&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-64 w-full"
            />
          </div>
        </div>
      </div>
    </Section>
  );
}
