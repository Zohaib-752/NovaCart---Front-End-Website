import React from "react";
import { Button } from "@/components/ui/Button";
import { useNavigate } from "react-router-dom";
function Cta() {
  const navigate = useNavigate();

  return (
    <>
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="rounded-3xl bg-muted/60 px-6 py-14 text-center sm:px-10">
            <h2 className="text-3xl font-bold sm:text-4xl">
              Ready to start shopping?
            </h2>

            <p className="mx-auto mt-4 max-w-xl description">
              Discover products you’ll love and enjoy a simple, convenient
              shopping experience with Novacart.
            </p>

            <Button
              onClick={() => navigate("/products")}
              variant="secondary"
              className="mt-6 px-6"
            >
              Shop Now
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

export default Cta;
