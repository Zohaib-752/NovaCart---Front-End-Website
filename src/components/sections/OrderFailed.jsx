import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Package, XCircle, ArrowRight } from "lucide-react";

function OrderFailed() {
  const navigate = useNavigate();

  return (
    <section className="bg-white py-20 sm:py-28 lg:py-36">
      <div className="container mx-auto px-4 flex flex-col items-center justify-center text-center">
        {/* Box Icon with X/Error Badge using Lucide icons */}
        <div className="mb-8 relative inline-flex items-center justify-center">
          <Package
            className="w-24 h-24 sm:w-32 sm:h-32 text-[#0E1422]"
            strokeWidth={1.25}
          />
          <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5 shadow-sm flex items-center justify-center">
            <XCircle
              className="w-8 h-8 sm:w-10 sm:h-10 text-rose-500 fill-white"
              strokeWidth={2.2}
            />
          </div>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold text-[#0E1422] tracking-tight">
          Oops! There was an issue
        </h1>

        <p className="mt-3 text-sm sm:text-base text-gray-500 max-w-md mx-auto leading-relaxed">
          Oops! There was a problem processing your order. Please review the
          details and try again.
        </p>

        <Button
          onClick={() => navigate("/checkout")}
          className="mt-8 bg-[#0E1422] hover:bg-[#1f2638] text-white px-7 py-6 rounded-md font-medium text-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
        >
          Reorder
          <ArrowRight className="w-4 h-4 ml-1" />
        </Button>
      </div>
    </section>
  );
}

export default OrderFailed;
