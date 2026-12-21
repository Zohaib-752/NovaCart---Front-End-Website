import React, { useEffect } from "react";
import NavBar from "@/components/layout/NavBar";
import SignUpSection from "@/components/sections/SignUpSection";
import Footer from "@/components/layout/Footer";

function SignUpPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-white min-h-screen flex flex-col justify-between">
      <NavBar />
      <main className="flex-1">
        <SignUpSection />
      </main>
      <Footer />
    </div>
  );
}

export default SignUpPage;
