import React, { useEffect } from "react";
import NavBar from "@/components/layout/NavBar";
import Footer from "@/components/layout/Footer";
import NewsLetter from "@/components/sections/NewsLetter";
import Cta from "@/components/sections/Cta";
import ContactPageHero from "@/components/sections/ContactPageHero";
import Contact from "@/components/sections/Contact";
import WhyContactUs from "@/components/sections/WhyContactUs";

function ContactUsPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <NavBar />
      <ContactPageHero />
      <Contact />
      <WhyContactUs />
      <Cta />
      <NewsLetter />
      <Footer />
    </>
  );
}

export default ContactUsPage;
