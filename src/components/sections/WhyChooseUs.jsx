import React from "react";

function WhyChooseUs() {
  return (
    <>
      {" "}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">
              Why Novacart
            </span>

            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Why choose us?
            </h2>

            <p className="mt-4 description">
              Everything we do is focused on giving you a better shopping
              experience.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-2xl border border-gray-400 p-6 transition hover:-translate-y-1 hover:shadow-lg">
              <div className="mb-5 flex size-12 items-center justify-center rounded-xl bg-primary/10 text-xl">
                ✓
              </div>

              <h3 className="text-xl font-semibold">Quality Products</h3>

              <p className="mt-3 leading-6 description">
                We focus on providing products that meet our quality standards.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-400 p-6 transition hover:-translate-y-1 hover:shadow-lg">
              <div className="mb-5 flex size-12 items-center justify-center rounded-xl bg-primary/10 text-xl">
                $
              </div>

              <h3 className="text-xl font-semibold">Great Prices</h3>

              <p className="mt-3 leading-6 description">
                We work to keep our products affordable without compromising
                quality.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-400 p-6 transition hover:-translate-y-1 hover:shadow-lg sm:col-span-2 lg:col-span-1">
              <div className="mb-5 flex size-12 items-center justify-center rounded-xl bg-primary/10 text-xl">
                ♥
              </div>

              <h3 className="text-xl font-semibold">Customer First</h3>

              <p className="mt-3 leading-6 description">
                Your satisfaction is at the heart of everything we do.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default WhyChooseUs;
