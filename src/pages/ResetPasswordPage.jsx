import React, { useEffect } from "react";
import NavBar from "@/components/layout/NavBar";
import ResetPasswordSection from "@/components/sections/ResetPasswordSection";
import Footer from "@/components/layout/Footer";

function ResetPasswordPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-white min-h-screen flex flex-col justify-between">
      <NavBar />
      <main className="flex-1">
        <ResetPasswordSection />
      </main>
      <Footer />
    </div>
  );
}

export default ResetPasswordPage;
