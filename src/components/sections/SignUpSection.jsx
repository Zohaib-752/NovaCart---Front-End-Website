import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

function SignUpSection() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/login");
  };

  return (
    <section className="bg-white py-14 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <div className="w-full max-w-[420px] mx-auto">
          {/* Continue with Google Button */}
          <Button
            type="button"
            variant="outline"
            className="w-full h-12 border-gray-200 hover:bg-gray-50 flex items-center justify-center gap-3 text-sm font-medium text-gray-700 rounded-md transition-colors shadow-none"
            onClick={() => console.log("Google Sign Up")}
          >
            <i className="fa-brands fa-google text-[#EA4335] text-lg"></i>
            Continue with Google
          </Button>

          {/* OR Divider */}
          <div className="relative my-7 flex items-center justify-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200" />
            </div>
            <div className="relative bg-white px-3 text-xs uppercase text-gray-400 font-medium tracking-wider">
              OR
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700 mb-1.5"
              >
                Name
              </label>
              <Input
                id="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-11 rounded-md border-gray-200 bg-white focus:border-gray-400"
              />
            </div>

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

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700 mb-1.5"
              >
                Password
              </label>
              <Input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-11 rounded-md border-gray-200 bg-white focus:border-gray-400"
              />
            </div>

            <p className="text-xs text-gray-500 leading-relaxed pt-1">
              By Creating An Account You Agree With Our Terms Of Service, Privacy
              Policy.
            </p>

            <Button
              type="submit"
              className="w-full !mt-6 bg-[#0E1422] hover:bg-[#1f2638] text-white h-12 rounded-md font-medium text-sm transition-colors cursor-pointer"
            >
              Create account
            </Button>
          </form>

          {/* Log In Link */}
          <p className="mt-6 text-center text-sm text-gray-500">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-[#0E1422] font-semibold hover:underline"
            >
              Log in
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

export default SignUpSection;
