import React from "react";
import { Button } from "@/components/ui/Button";

function Contact() {
  return (
    <>
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            {/* Contact Information */}
            <div>
              <span className="text-sm font-semibold uppercase tracking-wider text-primary">
                Get In Touch
                <hr className="mt-2 h-1 w-16 border-gray-400" />
              </span>

              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                Let’s talk about your shopping experience
              </h2>

              <p className="mt-6 leading-7 description">
                Whether you have a question about our products, need help with
                an order, or simply want to get in touch, feel free to contact
                us.
              </p>

              <div className="mt-8 flex flex-col gap-5">
                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    @
                  </div>

                  <div>
                    <h3 className="font-semibold">Email Us</h3>

                    <p className="mt-1 description">support@novacart.com</p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    ☎
                  </div>

                  <div>
                    <h3 className="font-semibold">Call Us</h3>

                    <p className="mt-1 description">+92 300 1234567</p>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start gap-4">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    ●
                  </div>

                  <div>
                    <h3 className="font-semibold">Our Location</h3>

                    <p className="mt-1 description">Karachi, Pakistan</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="rounded-2xl border border-gray-400 bg-background p-6 shadow-sm sm:p-8">
              <h3 className="text-2xl font-semibold">Send us a message</h3>

              <p className="mt-2 description">
                Fill out the form below and we’ll get back to you as soon as
                possible.
              </p>

              <form className="mt-8 flex flex-col gap-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-3 block text-sm font-medium"
                    >
                      Your Name
                    </label>

                    <input
                      id="name"
                      type="text"
                      placeholder="Enter your name"
                      className="w-full rounded-lg border border-gray-400 bg-background px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="mb-3 block text-sm font-medium"
                    >
                      Email Address
                    </label>

                    <input
                      id="email"
                      type="email"
                      placeholder="Enter your email"
                      className="w-full rounded-lg border border-gray-400 bg-background px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="mb-3 block text-sm font-medium"
                  >
                    Subject
                  </label>

                  <input
                    id="subject"
                    type="text"
                    placeholder="What is this about?"
                    className="w-full rounded-lg border border-gray-400 bg-background px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-3 block text-sm font-medium"
                  >
                    Message
                  </label>

                  <textarea
                    id="message"
                    rows="6"
                    placeholder="Write your message..."
                    className="w-full resize-none rounded-lg border border-gray-400 bg-background px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                <Button
                  type="submit"
                  variant="secondary"
                  className="w-full sm:w-auto"
                >
                  Send Message
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;
