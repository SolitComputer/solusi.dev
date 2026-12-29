import ContactCTA from "@/components/ContactCTA";
import Hero from "@/components/Hero";
import Portfolio from "@/components/Portfolio";
import Services from "@/components/Services";
import ValueSection from "@/components/ValueSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import WorkProcess from "@/components/WorkProcess";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ValueSection />
      <Services />
      <Portfolio />
      <WhyChooseUs />
      <WorkProcess />
      <ContactCTA />
    </>
  );
}
