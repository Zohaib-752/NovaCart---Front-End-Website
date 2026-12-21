import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

function ResetPasswordSection() {
  const navigate = useNavigate();
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // UI only
    navigate("/login");
  };

  return (
    <section className="bg-white py-14 sm:py-20 lg:py-28">
      <div className="container mx-auto px-4">
        <div className="w-full max-w-[420px] mx-auto">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="new-password"
                className="block text-sm font-medium text-gray-700 mb-1.5"
              >
                New password
              </label>
              <Input
                id="new-password"
                type="password"
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="h-11 rounded-md border-gray-200 bg-white focus:border-gray-400"
              />
            </div>

            <div>
              <label
                htmlFor="confirm-password"
                className="block text-sm font-medium text-gray-700 mb-1.5"
              >
                Confirm password
              </label>
              <Input
                id="confirm-password"
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="h-11 rounded-md border-gray-200 bg-white focus:border-gray-400"
              />
            </div>

            <Button
              type="submit"
              className="w-full !mt-6 bg-[#0E1422] hover:bg-[#1f2638] text-white h-12 rounded-md font-medium text-sm transition-colors cursor-pointer"
            >
              Reset password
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

export default ResetPasswordSection;
