import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import {
  User,
  Mail,
  Phone,
  Lock,
  Pencil,
  KeyRound,
  ShieldCheck,
  CheckCircle2,
  ShoppingBag,
  LogOut,
  ChevronRight,
  AlertCircle,
} from "lucide-react";

function ProfileSection() {
  const navigate = useNavigate();

  // User state (in-memory only, no localStorage per requirement)
  const [user, setUser] = useState({
    fullName: "Alex Morgan",
    email: "alex.morgan@example.com",
    phone: "+1 (555) 234-5678",
  });

  // Modal open states
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);

  // Edit Name & Phone Form State
  const [nameInput, setNameInput] = useState(user.fullName);
  const [phoneInput, setPhoneInput] = useState(user.phone);
  const [profileError, setProfileError] = useState("");

  // Change Password Form State
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");

  // Open Edit Profile modal
  const handleOpenEditModal = () => {
    setNameInput(user.fullName);
    setPhoneInput(user.phone);
    setProfileError("");
    setIsEditModalOpen(true);
  };

  // Save Name & Phone
  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (!nameInput.trim()) {
      setProfileError("Full name is required.");
      return;
    }
    if (!phoneInput.trim()) {
      setProfileError("Phone number is required.");
      return;
    }

    setUser((prev) => ({
      ...prev,
      fullName: nameInput.trim(),
      phone: phoneInput.trim(),
    }));

    setIsEditModalOpen(false);
    toast.success("Profile details updated successfully!");
  };

  // Open Change Password modal
  const handleOpenPasswordModal = () => {
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setPasswordError("");
    setIsPasswordModalOpen(true);
  };

  // Save Password
  const handleSavePassword = (e) => {
    e.preventDefault();
    setPasswordError("");

    if (!currentPassword) {
      setPasswordError("Please enter your current password.");
      return;
    }
    if (newPassword.length < 6) {
      setPasswordError("New password must be at least 6 characters long.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError("New passwords do not match.");
      return;
    }

    // Success simulation
    setIsPasswordModalOpen(false);
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    toast.success("Password changed successfully!");
  };

  // Get initials for avatar
  const getInitials = (name) => {
    if (!name) return "U";
    const parts = name.trim().split(" ");
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  };

  return (
    <div className="bg-white pb-20">
      {/* Breadcrumb & Page Header */}
      <div className="bg-[#F6F6F6] border-b border-gray-200">
        <div className="container mx-auto px-4 py-8 sm:py-10">
          <nav className="flex items-center gap-2 text-xs text-gray-500 mb-3">
            <Link to="/" className="hover:text-black transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#0E1422] font-medium">My Profile</span>
          </nav>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#0E1422] tracking-tight">
            My Account
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage your personal details, contact info, and account security.
          </p>
        </div>
      </div>

      {/* Main Profile Content - Option A: Centered Clean Layout */}
      <div className="container mx-auto px-4 pt-10 sm:pt-14">
        <div className="max-w-3xl mx-auto space-y-8">
          {/* Profile Overview Card */}
          <div className="bg-white border border-gray-200 rounded-xl p-6 sm:p-8 shadow-xs">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="flex items-center gap-4 sm:gap-5">
                {/* Avatar with Initials */}
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#0E1422] text-white flex items-center justify-center font-semibold text-xl sm:text-2xl shrink-0 shadow-sm">
                  {getInitials(user.fullName)}
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                    <h2 className="text-xl sm:text-2xl font-bold text-[#0E1422]">
                      {user.fullName}
                    </h2>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                      Active Member
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 mt-1 flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-gray-400" />
                    {user.email}
                  </p>
                </div>
              </div>

              {/* Edit Profile Button */}
              <Button
                type="button"
                variant="outline"
                onClick={handleOpenEditModal}
                className="w-full sm:w-auto border-gray-200 hover:bg-gray-50 text-gray-700 rounded-md flex items-center justify-center gap-2 cursor-pointer h-10 px-4"
              >
                <Pencil className="w-4 h-4 text-gray-500" />
                Edit Profile
              </Button>
            </div>
          </div>

          {/* Personal Information Card */}
          <div className="bg-white border border-gray-200 rounded-xl p-6 sm:p-8 shadow-xs">
            <div className="flex items-center justify-between pb-5 border-b border-gray-100">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-gray-50 text-[#0E1422]">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-[#0E1422]">
                    Personal Information
                  </h3>
                  <p className="text-xs text-gray-500">
                    Your identity and verified contact details
                  </p>
                </div>
              </div>

              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={handleOpenEditModal}
                className="text-xs text-[#0E1422] hover:bg-gray-100 font-medium cursor-pointer"
              >
                Edit
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6">
              {/* Full Name */}
              <div className="space-y-1">
                <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Full Name
                </span>
                <p className="text-sm sm:text-base font-medium text-gray-900">
                  {user.fullName}
                </p>
              </div>

              {/* Phone Number */}
              <div className="space-y-1">
                <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Phone Number
                </span>
                <p className="text-sm sm:text-base font-medium text-gray-900 flex items-center gap-2">
                  <Phone className="w-4 h-4 text-gray-400" />
                  {user.phone}
                </p>
              </div>

              {/* Email Address */}
              <div className="space-y-1 sm:col-span-2">
                <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Email Address
                </span>
                <div className="flex items-center justify-between pt-0.5">
                  <p className="text-sm sm:text-base font-medium text-gray-900 flex items-center gap-2">
                    <Mail className="w-4 h-4 text-gray-400" />
                    {user.email}
                  </p>
                  <span className="text-xs text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded font-medium">
                    Verified
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Security & Password Card */}
          <div className="bg-white border border-gray-200 rounded-xl p-6 sm:p-8 shadow-xs">
            <div className="flex items-center justify-between pb-5 border-b border-gray-100">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-gray-50 text-[#0E1422]">
                  <Lock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-[#0E1422]">
                    Security & Password
                  </h3>
                  <p className="text-xs text-gray-500">
                    Keep your account secure with a strong password
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Password
                </span>
                <p className="text-sm sm:text-base font-medium text-gray-900 tracking-widest">
                  ••••••••••••
                </p>
                <p className="text-xs text-gray-400">
                  Last changed recently
                </p>
              </div>

              <Button
                type="button"
                variant="outline"
                onClick={handleOpenPasswordModal}
                className="w-full sm:w-auto border-gray-200 hover:bg-gray-50 text-[#0E1422] rounded-md flex items-center justify-center gap-2 cursor-pointer h-10 px-4"
              >
                <KeyRound className="w-4 h-4 text-gray-500" />
                Change Password
              </Button>
            </div>
          </div>

          {/* Quick Shortcuts */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-gray-200">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate("/cart")}
              className="w-full sm:w-auto border-gray-200 hover:bg-gray-50 text-gray-700 rounded-md flex items-center justify-center gap-2 cursor-pointer h-11 px-5"
            >
              <ShoppingBag className="w-4 h-4" />
              View Cart / Orders
            </Button>

            <Button
              type="button"
              variant="ghost"
              onClick={() => {
                toast.info("Logged out successfully");
                navigate("/login");
              }}
              className="w-full sm:w-auto text-rose-600 hover:bg-rose-50 hover:text-rose-700 rounded-md flex items-center justify-center gap-2 cursor-pointer h-11 px-5"
            >
              <LogOut className="w-4 h-4" />
              Log Out
            </Button>
          </div>
        </div>
      </div>

      {/* ======================================================== */}
      {/* SHADCN MODAL 1: Edit Name & Phone Modal */}
      {/* ======================================================== */}
      <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
        <DialogContent className="w-[calc(100vw-2rem)] sm:max-w-[460px] p-0 bg-white rounded-xl border border-gray-200 shadow-xl overflow-hidden gap-0">
          <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
            <DialogHeader className="p-0 gap-1 text-left">
              <DialogTitle className="text-lg font-semibold text-[#0E1422]">
                Edit Profile Details
              </DialogTitle>
              <DialogDescription className="text-xs text-gray-500">
                Update your full name and phone number.
              </DialogDescription>
            </DialogHeader>
          </div>

          <form onSubmit={handleSaveProfile}>
            <div className="p-6 space-y-4">
              {profileError && (
                <div className="p-3 rounded-md bg-rose-50 border border-rose-200 text-xs text-rose-600 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{profileError}</span>
                </div>
              )}

              {/* Full Name */}
              <div className="space-y-1.5">
                <Label
                  htmlFor="profile-name"
                  className="text-sm font-medium text-gray-700"
                >
                  Full Name
                </Label>
                <Input
                  id="profile-name"
                  type="text"
                  required
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  className="h-11 rounded-md border-gray-200 bg-white focus:border-gray-400"
                  placeholder="e.g. Alex Morgan"
                />
              </div>

              {/* Phone Number */}
              <div className="space-y-1.5">
                <Label
                  htmlFor="profile-phone"
                  className="text-sm font-medium text-gray-700"
                >
                  Phone Number
                </Label>
                <Input
                  id="profile-phone"
                  type="tel"
                  required
                  value={phoneInput}
                  onChange={(e) => setPhoneInput(e.target.value)}
                  className="h-11 rounded-md border-gray-200 bg-white focus:border-gray-400"
                  placeholder="e.g. +1 (555) 234-5678"
                />
              </div>

              {/* Email (Read Only) */}
              <div className="space-y-1.5">
                <Label
                  htmlFor="profile-email-readonly"
                  className="text-sm font-medium text-gray-700"
                >
                  Email Address
                </Label>
                <Input
                  id="profile-email-readonly"
                  type="email"
                  disabled
                  value={user.email}
                  className="h-11 rounded-md border-gray-200 bg-gray-50 text-gray-500 cursor-not-allowed"
                />
                <p className="text-[11px] text-gray-400">
                  Email cannot be changed directly for security reasons.
                </p>
              </div>
            </div>

            <DialogFooter className="px-6 py-4 bg-gray-50/80 border-t border-gray-100 flex items-center justify-end gap-3 -mx-0 -mb-0 rounded-none sm:rounded-b-xl">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsEditModalOpen(false)}
                className="h-10 px-4 border-gray-200 hover:bg-gray-100 text-gray-700 rounded-md cursor-pointer"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="h-10 px-5 bg-[#0E1422] hover:bg-[#1f2638] text-white rounded-md font-medium text-sm transition-colors cursor-pointer"
              >
                Save Changes
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* ======================================================== */}
      {/* SHADCN MODAL 2: Change Password Modal */}
      {/* ======================================================== */}
      <Dialog open={isPasswordModalOpen} onOpenChange={setIsPasswordModalOpen}>
        <DialogContent className="w-[calc(100vw-2rem)] sm:max-w-[460px] p-0 bg-white rounded-xl border border-gray-200 shadow-xl overflow-hidden gap-0">
          <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
            <DialogHeader className="p-0 gap-1 text-left">
              <DialogTitle className="text-lg font-semibold text-[#0E1422]">
                Change Password
              </DialogTitle>
              <DialogDescription className="text-xs text-gray-500">
                Ensure your account is protected with a secure password.
              </DialogDescription>
            </DialogHeader>
          </div>

          <form onSubmit={handleSavePassword}>
            <div className="p-6 space-y-4">
              {passwordError && (
                <div className="p-3 rounded-md bg-rose-50 border border-rose-200 text-xs text-rose-600 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{passwordError}</span>
                </div>
              )}

              {/* Current Password */}
              <div className="space-y-1.5">
                <Label
                  htmlFor="current-password"
                  className="text-sm font-medium text-gray-700"
                >
                  Current Password
                </Label>
                <Input
                  id="current-password"
                  type="password"
                  required
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="h-11 rounded-md border-gray-200 bg-white focus:border-gray-400"
                  placeholder="••••••••••••"
                />
              </div>

              {/* New Password */}
              <div className="space-y-1.5">
                <Label
                  htmlFor="new-password"
                  className="text-sm font-medium text-gray-700"
                >
                  New Password
                </Label>
                <Input
                  id="new-password"
                  type="password"
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="h-11 rounded-md border-gray-200 bg-white focus:border-gray-400"
                  placeholder="At least 6 characters"
                />
              </div>

              {/* Confirm Password */}
              <div className="space-y-1.5">
                <Label
                  htmlFor="confirm-password"
                  className="text-sm font-medium text-gray-700"
                >
                  Confirm New Password
                </Label>
                <Input
                  id="confirm-password"
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="h-11 rounded-md border-gray-200 bg-white focus:border-gray-400"
                  placeholder="Repeat new password"
                />
              </div>
            </div>

            <DialogFooter className="px-6 py-4 bg-gray-50/80 border-t border-gray-100 flex items-center justify-end gap-3 -mx-0 -mb-0 rounded-none sm:rounded-b-xl">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsPasswordModalOpen(false)}
                className="h-10 px-4 border-gray-200 hover:bg-gray-100 text-gray-700 rounded-md cursor-pointer"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="h-10 px-5 bg-[#0E1422] hover:bg-[#1f2638] text-white rounded-md font-medium text-sm transition-colors cursor-pointer"
              >
                Update Password
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default ProfileSection;

