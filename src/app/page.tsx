import ContactCTA from "@/components/ContactCTA";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import HomeLayout from "@/components/HomeLayout";
import JsonLd from "@/components/JsonLd";
import Portfolio from "@/components/Portfolio";
import Services from "@/components/Services";
import ValueSection from "@/components/ValueSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import WorkProcess from "@/components/WorkProcess";
import { businessJsonLd, websiteJsonLd } from "@/lib/structured-data";
import { Fragment } from "react";

export default function HomePage() {
  return (
    <>
      <JsonLd data={[businessJsonLd, websiteJsonLd]} />
      <HomeLayout
        panels={[
          <Fragment key="home">
            <Hero />
            <ValueSection />
          </Fragment>,
          <Services key="services" />,
          <Portfolio key="portfolio" />,
          <Fragment key="about">
            <WhyChooseUs />
            <WorkProcess />
            <Faq />
          </Fragment>,
          <Fragment key="contact">
            <ContactCTA />
            <Footer />
          </Fragment>,
        ]}
      />
    </>
  );
}
