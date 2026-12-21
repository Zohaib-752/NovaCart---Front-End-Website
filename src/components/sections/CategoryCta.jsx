import React from "react";
import { Button } from "../ui/button";
import categoryCtaImage from "../../assets/images/categorycta.png";
import { ArrowRightIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";

function CategoryCta() {
  const navigate = useNavigate();

  return (
    <>
      <main>
        <section className="lg:mt-0 mt-2 hero-bg sectionMargin">
          <div className="container">
            <div className="flex min-h-[430px] flex-col justify-center lg:min-h-[400px] lg:flex-row lg:justify-between">
              <div className="w-full text-center lg:w-1/2 lg:text-left lg:mt-0 pt-16">
                <h1 className="text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
                  Browse Our Fashion Paradise!
                </h1>

                <p className="mt-5 text-lg sm:text-xl description">
                  Step into a world of style and explore our diverse collection
                  of clothing categories.
                </p>

                <Button
                  onClick={() => navigate("/products")}
                  variant="secondary"
                  className="mx-auto mt-6 flex items-center !px-10 !py-6 lg:mx-0"
                >
                  Start Browsing
                  <ArrowRightIcon className="ml-2" />
                </Button>
              </div>
              <div className="mt-8 flex w-full justify-center lg:justify-end lg:mt-0 pb-5 lg:pb-0  lg:w-1/2 ">
                <img
                  src={categoryCtaImage}
                  alt="hero image"
                  className="w-auto object-contain h-[350px]"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default CategoryCta;
