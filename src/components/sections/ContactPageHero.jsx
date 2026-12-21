import React from "react";

function ContactPageHero() {
  return (
    <>
      <section className="bg-muted/40">
        <div className="container mx-auto px-4 py-20 text-center sm:py-24 lg:py-32">
          <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            Contact Us
          </span>

          <h1 className="mx-auto max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            We’d love to hear from you.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 description sm:text-lg">
            Have a question about our products, your order, or anything else?
            Our team is here to help.
          </p>
        </div>
      </section>
    </>
  );
}

export default ContactPageHero;
