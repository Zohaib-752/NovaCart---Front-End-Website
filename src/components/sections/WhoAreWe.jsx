import React from "react";
import aboutUsImage from "@/assets/images/aboutus/about-us.jpg";

function WhoAreWe() {
  return (
    <>
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="container mx-auto grid items-center gap-12 px-4 lg:grid-cols-2 lg:gap-20">
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">
              Who We Are
              <hr className="w-16 h-1 border-gray-400" />
            </span>

            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Your trusted destination for everyday shopping
            </h2>

            <p className="mt-6 leading-7 description">
              At Novacart, we believe online shopping should be convenient,
              reliable, and enjoyable. Our goal is to provide customers with
              products they can trust while making the entire shopping process
              simple.
            </p>

            <p className="mt-4 leading-7 description">
              From discovering products to placing your order, we focus on
              creating a smooth experience that puts our customers first.
            </p>
          </div>

          <div className="flex min-h-[350px] items-center justify-center">
            <img
              src={aboutUsImage}
              className="rounded-md"
              alt=""
              width={450}
              height={350}
            />
          </div>
        </div>
      </section>
    </>
  );
}

export default WhoAreWe;
