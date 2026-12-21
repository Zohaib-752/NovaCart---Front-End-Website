import React, { useEffect } from "react";
import NavBar from "@/components/layout/NavBar";
import ProfileSection from "@/components/sections/ProfileSection";
import NewsLetter from "@/components/sections/NewsLetter";
import Footer from "@/components/layout/Footer";

function ProfilePage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-white min-h-screen flex flex-col justify-between">
      <NavBar />
      <main className="flex-1">
        <ProfileSection />
      </main>
      <NewsLetter />
      <Footer />
    </div>
  );
}

export default ProfilePage;

