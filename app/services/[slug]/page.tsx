import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, Check, MessageCircle, Phone, ArrowLeft } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { IconBadge } from "@/components/ui/IconBadge";
import { FinalCta } from "@/components/home/FinalCta";
import { services, servicesBySlug } from "@/content/services";
import { serviceIcons } from "@/lib/icons";
import { waLink, telPrimary } from "@/lib/waLink";
import { site } from "@/content/site";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const s = servicesBySlug[slug];
  if (!s) return {};
  const path = `/services/${s.slug}`;
  const title = `${s.title} | ${site.name}`;
  // A page-level `openGraph`/`twitter` object replaces the root layout's one
  // wholesale (it is not merged), so everything a link preview needs — image,
  // URL, site name, locale — has to be repeated here.
  const image = { url: "/opengraph-image.png", width: 1200, height: 630, alt: site.name };
  return {
    title: s.title,
    description: s.description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "ar_SA",
      siteName: site.name,
      url: path,
      title,
      description: s.description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: s.description,
      images: [image],
    },
  };
}

function BreadcrumbJsonLd({ title, slug }: { title: string; slug: string }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "الرئيسية", item: site.url },
      { "@type": "ListItem", position: 2, name: "الخدمات", item: `${site.url}/#services` },
      {
        "@type": "ListItem",
        position: 3,
        name: title,
        item: `${site.url}/services/${slug}`,
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

function ServiceJsonLd({
  title,
  description,
  slug,
}: {
  title: string;
  description: string;
  slug: string;
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: title,
    name: title,
    description,
    url: `${site.url}/services/${slug}`,
    provider: {
      "@type": "HomeAndConstructionBusiness",
      name: site.name,
      url: site.url,
      telephone: [site.phones.primary.tel, site.phones.secondary.tel],
    },
    areaServed: site.citiesEn.map((c) => ({ "@type": "City", name: c })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export default async function ServicePage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const s = servicesBySlug[slug];
  if (!s) notFound();

  const Icon = serviceIcons[s.icon];
  const others = services.filter((x) => x.slug !== s.slug).slice(0, 4);

  return (
    <>
      <BreadcrumbJsonLd title={s.title} slug={s.slug} />
      <ServiceJsonLd title={s.title} description={s.description} slug={s.slug} />

      <section className="bg-gradient-to-b from-brand-tint/50 to-bg">
        <Container className="py-12 lg:py-16">
          {/* Breadcrumb */}
          <nav aria-label="مسار التنقل" className="mb-8 flex items-center gap-1.5 text-sm text-ink-soft">
            <Link href="/" className="hover:text-brand">
              الرئيسية
            </Link>
            <ChevronLeft className="size-4" aria-hidden />
            <Link href="/#services" className="hover:text-brand">
              الخدمات
            </Link>
            <ChevronLeft className="size-4" aria-hidden />
            <span className="font-semibold text-ink">{s.title}</span>
          </nav>

          <div className="flex flex-col items-start gap-5">
            <IconBadge icon={Icon} size="lg" />
            <h1 className="text-balance text-3xl sm:text-4xl lg:text-5xl">{s.title}</h1>
            <p className="max-w-2xl text-pretty text-lg text-ink-soft">{s.description}</p>
            <div className="flex flex-wrap gap-3">
              <Button href={waLink(s.title)} target="_blank" rel="noopener" size="lg">
                <MessageCircle aria-hidden /> اطلب عرض سعر
              </Button>
              <Button href={telPrimary} variant="secondary" size="lg">
                <Phone aria-hidden /> اتصل بنا
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <Container className="py-12 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="text-2xl">تفاصيل الخدمة</h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-soft">
              {s.longDescription}
            </p>
          </div>
          <Card className="h-fit">
            <h3 className="text-lg font-bold">وش يشمل الشغل</h3>
            <ul className="mt-4 space-y-3">
              {s.bullets.map((b) => (
                <li key={b} className="flex items-start gap-2.5">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand-tint text-brand">
                    <Check className="size-3.5" strokeWidth={3} aria-hidden />
                  </span>
                  <span className="text-[15px] text-ink">{b}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        {/* Other services */}
        <div className="mt-16">
          <h2 className="mb-6 text-2xl">خدمات أخرى</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((o) => {
              const OIcon = serviceIcons[o.icon];
              return (
                <Link key={o.slug} href={`/services/${o.slug}`} className="group">
                  <Card interactive className="flex h-full flex-col gap-3">
                    <IconBadge icon={OIcon} />
                    <h3 className="text-base font-bold">{o.title}</h3>
                    <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-brand-deep">
                      تفاصيل الخدمة
                      <ArrowLeft className="size-4" aria-hidden />
                    </span>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </Container>

      <FinalCta />
    </>
  );
}
