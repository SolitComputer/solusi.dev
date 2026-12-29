import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import HomeLayout from "@/components/HomeLayout";
import Portfolio from "@/components/Portfolio";
import Pricing from "@/components/Pricing";
import Services from "@/components/Services";
import ValueSection from "@/components/ValueSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import WorkProcess from "@/components/WorkProcess";
import { Fragment } from "react";

export default function HomePage() {
  return (
    <HomeLayout
      panels={[
        <Fragment key="home">
          <Hero />
          <ValueSection />
          <Pricing />
        </Fragment>,
        <Services key="services" />,
        <Portfolio key="portfolio" />,
        <Fragment key="about">
          <WhyChooseUs />
          <WorkProcess />
        </Fragment>,
        <Fragment key="contact">
          <ContactCTA />
          <Footer />
        </Fragment>,
      ]}
    />
  );
}
