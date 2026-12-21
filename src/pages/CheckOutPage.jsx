import React from "react";
import NavBar from "@/components/layout/NavBar";
import Footer from "@/components/layout/Footer";
import CheckOutSection from "@/components/sections/CheckOutSection";
import NewsLetter from "@/components/sections/NewsLetter";

function CheckOutPage() {
  return (
    <>
      <NavBar />
      <CheckOutSection />
      <NewsLetter />
      <Footer />
    </>
  );
}

export default CheckOutPage;
