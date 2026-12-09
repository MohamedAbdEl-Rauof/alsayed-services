import type { Metadata } from "next";
import Link from "next/link";
import { Home, MessageCircle } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button, buttonVariants } from "@/components/ui/Button";
import { waLink } from "@/lib/waLink";

export const metadata: Metadata = {
  title: "الصفحة غير موجودة",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="bg-gradient-to-b from-brand-tint/50 to-bg">
      <Container className="flex min-h-[60dvh] flex-col items-center justify-center gap-5 py-20 text-center">
        <p className="nums font-display text-5xl font-bold text-brand-deep">404</p>
        <h1 className="text-balance text-3xl sm:text-4xl">ما لقينا الصفحة اللي تدوّر عليها</h1>
        <p className="max-w-md text-pretty text-lg text-ink-soft">
          يمكن الرابط قديم أو انكتب غلط. ارجع للرئيسية أو كلّمنا على واتساب ونساعدك.
        </p>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
          <Link href="/" className={buttonVariants({ variant: "primary", size: "lg" })}>
            <Home aria-hidden /> الرجوع للرئيسية
          </Link>
          <Button href={waLink()} target="_blank" rel="noopener" variant="secondary" size="lg">
            <MessageCircle aria-hidden /> واتساب
          </Button>
        </div>
      </Container>
    </section>
  );
}
