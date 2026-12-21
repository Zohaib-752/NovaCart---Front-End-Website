import React, { useEffect } from "react";
import NavBar from "@/components/layout/NavBar";
import Footer from "@/components/layout/Footer";
import NewsLetter from "@/components/sections/NewsLetter";

import ProductDetails from "@/components/sections/ProductDetails";
import { useParams } from "react-router-dom";

function ProductDetailsPage() {
  const param = useParams();
  const slug = param.slug;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <NavBar />
      <ProductDetails slug={slug} />
      <NewsLetter />
      <Footer />
    </>
  );
}

export default ProductDetailsPage;
