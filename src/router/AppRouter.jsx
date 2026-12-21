import React from "react";
import { Routes, Route } from "react-router-dom";

import HomePage from "../pages/HomePage";
import AboutUsPage from "../pages/AboutUsPage";
import ContactUsPage from "../pages/ContactUsPage";
import ProductDetailsPage from "../pages/ProductDetailsPage";
import ShopListingPage from "@/pages/ShopListingPage";
import CartPage from "@/pages/CartPage";
import CheckOutPage from "@/pages/CheckOutPage";
import OrderSuccessPage from "@/pages/OrderSuccessPage";
import OrderFailedPage from "@/pages/OrderFailedPage";
import LoginPage from "@/pages/LoginPage";
import SignUpPage from "@/pages/SignUpPage";
import ForgotPasswordPage from "@/pages/ForgotPasswordPage";
import ResetPasswordPage from "@/pages/ResetPasswordPage";
import ProfilePage from "@/pages/ProfilePage";
import NotFoundPage from "@/pages/NotFoundPage";

function AppRouter() {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ShopListingPage />} />
        <Route path="/about" element={<AboutUsPage />} />
        <Route path="/contact" element={<ContactUsPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckOutPage />} />
        <Route path="/order-success" element={<OrderSuccessPage />} />
        <Route path="/successful-order" element={<OrderSuccessPage />} />
        <Route path="/order-failed" element={<OrderFailedPage />} />
        <Route path="/failed-order" element={<OrderFailedPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<SignUpPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
        <Route path="/profile" element={<ProfilePage />} />

        {/* ShopListing */}
        <Route path="/category/:categoryslug" element={<ShopListingPage />} />
        <Route
          path="/category/:categoryslug/:subcategoryslug"
          element={<ShopListingPage />}
        />

        {/* product-details */}
        <Route path="/product-details/:slug" element={<ProductDetailsPage />} />

        {/* 404 Page */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}

export default AppRouter;
