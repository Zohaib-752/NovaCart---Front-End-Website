import React from "react";
import footerLogo from "../../assets/images/footerlogo.png";
import { Link } from "react-router-dom";

function Footer({ className = "" }) {
  return (
    <>
      <footer className={`pt-20 pb-5 bg-white ${className}`}>
        <div className="container">
          <div className="flex flex-col items-center lg:flex-row lg:items-start lg:justify-between gap-12 lg:gap-8">
            <div className="w-full lg:w-1/4 flex flex-col items-center lg:items-start text-center lg:text-left">
              <div className="flex items-center gap-3">
                <img src={footerLogo} alt="NovaCart" />
                <h2 className="text-3xl font-semibold tracking-wide">
                  NovaCart
                </h2>
              </div>

              <p className="mt-5 description max-w-[250px]">
                NovaCart is a YouTube channel for practical project-based
                learning.
              </p>

              <div className="flex gap-5 mt-8">
                <i className="fa-brands fa-twitter footerIcon"></i>
                <i className="fa-brands fa-instagram footerIcon"></i>
                <i className="fa-brands fa-youtube footerIcon"></i>
              </div>
            </div>

            <div className="w-full lg:w-auto">
              <div className="grid grid-cols-3 gap-4 sm:gap-10 lg:gap-16 text-center lg:text-left">
                <div>
                  <h4 className="footerHeading">Support</h4>
                  <ul className="mt-7 sm:mt-9 flex flex-col gap-4 sm:gap-5">
                    <li>
                      <a href="#" className="description">
                        FAQ
                      </a>
                    </li>
                    <li>
                      <a href="#" className="description">
                        Term of use
                      </a>
                    </li>
                    <li>
                      <a href="#" className="description">
                        Privacy Policy
                      </a>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="footerHeading">Company</h4>
                  <ul className="mt-7 sm:mt-9 flex flex-col gap-4 sm:gap-5">
                    <li>
                      <Link to="/about" className="description">
                        About Us
                      </Link>
                    </li>
                    <li>
                      <Link to="/contact" className="description">
                        Contact Us
                      </Link>
                    </li>
                    <li>
                      <Link to="#" className="description">
                        Career
                      </Link>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="footerHeading">Shop</h4>
                  <ul className="mt-7 sm:mt-9 flex flex-col gap-4 sm:gap-5">
                    <li>
                      <a href="#" className="description">
                        {" "}
                        My Account{" "}
                      </a>
                    </li>
                    <li>
                      <a href="#" className="description">
                        {" "}
                        Cart{" "}
                      </a>
                    </li>
                    <li>
                      <a href="#" className="description">
                        {" "}
                        Checkout{" "}
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="w-full lg:w-1/5 flex flex-col items-center lg:items-start">
              <h4 className="footerHeading">Accepted Payment</h4>
              <div className="mt-7 sm:mt-9 flex gap-6 sm:gap-8">
                <i className="fa-brands fa-cc-visa footerPaymentIcon"></i>
                <i className="fa-brands fa-cc-mastercard footerPaymentIcon"></i>
                <i className="fa-brands fa-cc-amex footerPaymentIcon"></i>
              </div>
            </div>
          </div>
        </div>
        <div className="container">
          <hr className="mt-28 border-[#e5eaef]" />
          <div className="mt-5 text-center">
            <p className="description">
              © {new Date().getFullYear()} NovaCart - All Rights Reserved
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;
