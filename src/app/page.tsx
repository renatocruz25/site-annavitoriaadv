import { About } from "@/components/sections/about";
import { CtaContact } from "@/components/sections/cta-contact";
import { Faq } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { PracticeAreas } from "@/components/sections/practice-areas";
import { Stats } from "@/components/sections/stats";
import { Team } from "@/components/sections/team";
import { Testimonials } from "@/components/sections/testimonials";
import { WhyUs } from "@/components/sections/why-us";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <About />
      <PracticeAreas />
      <Team />
      <WhyUs />
      <Testimonials />
      <Faq />
      <CtaContact />
    </>
  );
}
