import React from "react";
import { Button } from "../ui/button";
import heroImage from "../../assets/images/hero/hero_img.png";
import { ArrowRightIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();
  return (
    <>
      <main>
        <section className="lg:mt-0 mt-2 hero-bg pt-20">
          <div className="container">
            <div className="flex min-h-[430px] flex-col items-center justify-center lg:min-h-[500px] lg:flex-row lg:justify-between">
              <div className="w-full text-center lg:w-1/2 lg:text-left lg:mt-0 mt-2">
                <h1 className="text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
                  Fresh Arrivals Online
                </h1>

                <p className="mt-5 text-lg sm:text-xl description">
                  Discover Our Newest Collection Today.
                </p>

                <Button
                  variant="secondary"
                  className="mx-auto mt-6 flex items-center !px-10 !py-6 lg:mx-0"
                  onClick={() => navigate("/products")}
                >
                  View Collection
                  <ArrowRightIcon className="ml-2" />
                </Button>
              </div>
              <div className="mt-8 flex w-full justify-center lg:justify-end lg:mt-0 lg:w-1/2 ">
                <img
                  src={heroImage}
                  alt="hero image"
                  className="h-[320px] w-auto object-contain sm:h-[400px] lg:h-[500px]"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default Hero;
