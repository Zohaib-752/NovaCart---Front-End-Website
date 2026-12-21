import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

function ForgotPasswordSection() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // UI only
    navigate("/login");
  };

  return (
    <section className="bg-white py-14 sm:py-20 lg:py-28">
      <div className="container mx-auto px-4">
        <div className="w-full max-w-[420px] mx-auto">
          <p className="text-sm text-gray-600 leading-relaxed mb-6">
            Please enter the email address associated with your account. We'll
            promptly send you a link to reset your password.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 mb-1.5"
              >
                Email
              </label>
              <Input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-11 rounded-md border-gray-200 bg-white focus:border-gray-400"
              />
            </div>

            <Button
              type="submit"
              className="w-full !mt-6 bg-[#0E1422] hover:bg-[#1f2638] text-white h-12 rounded-md font-medium text-sm transition-colors cursor-pointer"
            >
              Send reset link
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-500">
            Remember your password?{" "}
            <Link
              to="/login"
              className="text-[#0E1422] font-semibold hover:underline"
            >
              Back to login
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

export default ForgotPasswordSection;
