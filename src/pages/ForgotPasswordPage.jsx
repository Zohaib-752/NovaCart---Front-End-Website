import React, { useEffect } from "react";
import NavBar from "@/components/layout/NavBar";
import ForgotPasswordSection from "@/components/sections/ForgotPasswordSection";
import Footer from "@/components/layout/Footer";

function ForgotPasswordPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-white min-h-screen flex flex-col justify-between">
      <NavBar />
      <main className="flex-1">
        <ForgotPasswordSection />
      </main>
      <Footer />
    </div>
  );
}

export default ForgotPasswordPage;
