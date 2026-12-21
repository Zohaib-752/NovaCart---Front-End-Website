import React, { useEffect } from "react";
import NavBar from "@/components/layout/NavBar";
import LoginSection from "@/components/sections/LoginSection";
import Footer from "@/components/layout/Footer";

function LoginPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-white min-h-screen flex flex-col justify-between">
      <NavBar />
      <main className="flex-1">
        <LoginSection />
      </main>
      <Footer />
    </div>
  );
}

export default LoginPage;
