import React from "react";

function MissionAndVision() {
  return (
    <>
      <section className="bg-muted/40 py-16 sm:py-20 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">
              What Drives Us
            </span>

            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Our Mission & Vision
            </h2>
          </div>

          <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-gray-400 bg-background p-8 shadow-sm">
              <h3 className="text-2xl font-semibold">Our Mission</h3>

              <p className="mt-4 leading-7 description">
                To make online shopping easier by offering quality products,
                fair prices, and a seamless customer experience.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-400 bg-background p-8 shadow-sm">
              <h3 className="text-2xl font-semibold">Our Vision</h3>

              <p className="mt-4 leading-7 description">
                To become a trusted online shopping destination where customers
                can discover everything they need in one place.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default MissionAndVision;
