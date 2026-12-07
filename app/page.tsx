import { Hero } from "@/components/home/Hero";
import { QuickQuote } from "@/components/home/QuickQuote";
import { Services } from "@/components/home/Services";
import { WhyUs } from "@/components/home/WhyUs";
import { Process } from "@/components/home/Process";
import { Coverage } from "@/components/home/Coverage";
import { Gallery } from "@/components/home/Gallery";
import { Projects } from "@/components/home/Projects";
import { Testimonials } from "@/components/home/Testimonials";
import { Faq } from "@/components/home/Faq";
import { Contact } from "@/components/home/Contact";
import { FinalCta } from "@/components/home/FinalCta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <QuickQuote />
      <Services />
      <WhyUs />
      <Process />
      <Coverage />
      <Gallery />
      <Projects />
      <Testimonials />
      <Faq />
      <Contact />
      <FinalCta />
    </>
  );
}
