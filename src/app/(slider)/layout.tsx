import type { ReactNode } from "react";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import PageSlider from "@/components/PageSlider";
import Portfolio from "@/components/Portfolio";
import Services from "@/components/Services";
import ValueSection from "@/components/ValueSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import WorkProcess from "@/components/WorkProcess";

export default function SliderLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <main id="main">
        <PageSlider>
          <div>
            <Hero />
            <ValueSection />
          </div>
          <div>
            <Services />
            <WorkProcess />
          </div>
          <div>
            <Portfolio />
          </div>
          <div>
            <WhyChooseUs />
          </div>
          <div>
            <ContactCTA />
            <Footer />
          </div>
        </PageSlider>
      </main>
      {children}
    </>
  );
}
