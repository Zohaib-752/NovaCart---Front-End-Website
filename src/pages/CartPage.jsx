import React, { useEffect } from "react";
import NavBar from "@/components/layout/NavBar";
import Footer from "@/components/layout/Footer";
import NewsLetter from "@/components/sections/NewsLetter";

import CartList from "@/components/sections/CartList";
function CartPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <NavBar />
      <CartList />
      <NewsLetter />
      <Footer />
    </>
  );
}

export default CartPage;
