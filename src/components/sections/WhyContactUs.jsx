import React from "react";

function WhyContactUs() {
  return (
    <>
      <section className="bg-muted/40 py-16 sm:py-20 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">
              We're Here For You
            </span>

            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              How can we help?
            </h2>

            <p className="mt-4 description">
              Our support team is ready to help you with anything related to
              your Novacart experience.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-2xl border border-gray-400 bg-background p-6 transition hover:-translate-y-1 hover:shadow-lg">
              <div className="mb-5 flex size-12 items-center justify-center rounded-xl bg-primary/10 text-xl">
                ?
              </div>

              <h3 className="text-xl font-semibold">Product Questions</h3>

              <p className="mt-3 leading-6 description">
                Need more information about a shirt, T-shirt, polo, or any of
                our products? Ask us.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-400 bg-background p-6 transition hover:-translate-y-1 hover:shadow-lg">
              <div className="mb-5 flex size-12 items-center justify-center rounded-xl bg-primary/10 text-xl">
                #
              </div>

              <h3 className="text-xl font-semibold">Order Support</h3>

              <p className="mt-3 leading-6 description">
                Need help with your order or delivery? Our team is happy to
                assist you.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-400 bg-background p-6 transition hover:-translate-y-1 hover:shadow-lg sm:col-span-2 lg:col-span-1">
              <div className="mb-5 flex size-12 items-center justify-center rounded-xl bg-primary/10 text-xl">
                ♥
              </div>

              <h3 className="text-xl font-semibold">Customer Support</h3>

              <p className="mt-3 leading-6 description">
                We’re always happy to hear your feedback and help make your
                shopping experience better.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default WhyContactUs;
