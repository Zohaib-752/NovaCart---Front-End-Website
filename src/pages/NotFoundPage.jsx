import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import NavBar from "@/components/layout/NavBar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { FileQuestion, ArrowLeft } from "lucide-react";

function NotFoundPage() {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-white min-h-screen flex flex-col justify-between">
      <main className="flex-1 flex items-center justify-center py-16 sm:py-24 lg:py-32">
        <div className="container mx-auto px-4 flex flex-col items-center justify-center text-center">
          {/* Icon with 404 Badge */}
          <div className="mb-6 relative inline-flex items-center justify-center">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-gray-50 border border-gray-200 flex items-center justify-center shadow-xs">
              <FileQuestion
                className="w-12 h-12 text-[#0E1422]"
                strokeWidth={1.5}
              />
            </div>
            <span className="absolute -bottom-2 -right-2 bg-[#0E1422] text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm tracking-wider">
              404
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-2xl sm:text-3xl font-bold text-[#0E1422] tracking-tight">
            Oops! Page not found
          </h1>

          {/* Description */}
          <p className="mt-3 text-sm sm:text-base text-gray-500 max-w-md mx-auto leading-relaxed">
            The page you are looking for might have been removed, had its name
            changed, or is temporarily unavailable.
          </p>

          {/* Back to Home Button */}
          <Button
            onClick={() => navigate("/")}
            className="mt-8 bg-[#0E1422] hover:bg-[#1f2638] text-white px-7 py-6 rounded-md font-medium text-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back to home
          </Button>
        </div>
      </main>
    </div>
  );
}

export default NotFoundPage;
