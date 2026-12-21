import React, { useEffect } from "react";
import NavBar from "@/components/layout/NavBar";
import Footer from "@/components/layout/Footer";
import Cta from "@/components/sections/Cta";

import NewsLetter from "@/components/sections/NewsLetter";
import AboutPageHero from "@/components/sections/AboutPageHero";
import WhoAreWe from "@/components/sections/WhoAreWe";
import MissionAndVision from "@/components/sections/MissionAndVision";
import WhyChooseUs from "@/components/sections/WhyChooseUs";

function AboutUsPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <NavBar />
      <AboutPageHero />
      <WhoAreWe />
      <MissionAndVision />
      <WhyChooseUs />
      <Cta />
      <NewsLetter />
      <Footer />
    </>
  );
}

export default AboutUsPage;
