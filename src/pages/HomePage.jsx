import React, { useEffect } from "react";
import NavBar from "@/components/layout/NavBar";
import Hero from "@/components/sections/Hero";
import Feature from "@/components/sections/Feature";
import BestSelling from "@/components/sections/BestSelling";
import CategoryCta from "@/components/sections/CategoryCta";
import ProductHomeTabs from "@/components/sections/ProductHomeTabs";
import NewsLetter from "@/components/sections/NewsLetter";
import Footer from "@/components/layout/Footer";

function HomePage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <NavBar />
      <Hero />
      <Feature />
      <BestSelling />
      <CategoryCta />
      <ProductHomeTabs />
      <NewsLetter />
      <Footer />
    </>
  );
}

export default HomePage;
