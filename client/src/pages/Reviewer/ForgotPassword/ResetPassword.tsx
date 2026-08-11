import React, { useState } from "react";
import Logo from "../../../assets/images/logos/Interlearn.logo.png";
import { useNavigate, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import { ResetForgotPassword } from "../../../services/auth.service";

interface ResetPasswordForm {
  password: string;
  confirmPassword: string;
}

const ReviewerResetPassword = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email;
  const otp = location.state?.otp;

  const [form, setForm] = useState<ResetPasswordForm>({
    password: "",
    confirmPassword: "",
  });

  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !otp) {
      toast.error("Invalid reset session. Please request OTP again.");
      navigate("/reviewer/forgot-password");
      return;
    }

    if (form.password !== form.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    setIsLoading(true);

    try {
      const res = await ResetForgotPassword({
        email,
        newPassword: form.password,
        confirmPassword: form.confirmPassword,
      });

      toast.success(res.message || "Password reset successfully");

      navigate("/reviewer/login", {
        replace: true,
      });
    } catch (error: any) {
      toast.error(
        error?.response?.data?.message ||
          error?.message ||
          "Something went wrong"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#030D18] flex items-center justify-center px-4">
      {/* Card */}
      <div className="w-full max-w-[420px] border border-[#1D2C3C] bg-[#030C17] rounded-xl px-7 py-7 shadow-2xl">

        {/* Logo */}
        <div className="flex justify-center mb-2">
          <img
            src={Logo}
            alt="InterLearn"
            className="h-38 w-auto object-contain"
          />
        </div>

        {/* Heading */}
        <h1 className="text-white text-2xl font-semibold mb-3">
          Reset your password
        </h1>

        {/* Description */}
        <p className="text-[#9BB2CC] text-sm leading-6 mb-6">
          Create a new password for your reviewer account.
        </p>

        <form onSubmit={handleSubmit}>

          {/* New Password */}
          <div className="mb-5">
            <label
              htmlFor="password"
              className="block text-[#9BB2CC] text-sm mb-1.5"
            >
              New Password
            </label>

            <input
              id="password"
              type="password"
              placeholder="••••••••"
              value={form.password}
              onChange={(e) =>
                setForm({
                  ...form,
                  password: e.target.value,
                })
              }
              required
              disabled={isLoading}
              className="
                w-full
                h-11
                px-3
                rounded-lg
                bg-[#02060B]
                border
                border-[#283747]
                text-white
                text-sm
                placeholder:text-[#45546A]
                outline-none
                transition
                focus:border-[#087CFF]
                focus:ring-2
                focus:ring-[#087CFF]/30
                disabled:opacity-50
              "
            />
          </div>

          {/* Confirm Password */}
          <div className="mb-6">
            <label
              htmlFor="confirmPassword"
              className="block text-[#9BB2CC] text-sm mb-1.5"
            >
              Confirm Password
            </label>

            <input
              id="confirmPassword"
              type="password"
              placeholder="••••••••"
              value={form.confirmPassword}
              onChange={(e) =>
                setForm({
                  ...form,
                  confirmPassword: e.target.value,
                })
              }
              required
              disabled={isLoading}
              className="
                w-full
                h-11
                px-3
                rounded-lg
                bg-[#02060B]
                border
                border-[#283747]
                text-white
                text-sm
                placeholder:text-[#45546A]
                outline-none
                transition
                focus:border-[#087CFF]
                focus:ring-2
                focus:ring-[#087CFF]/30
                disabled:opacity-50
              "
            />
          </div>

          {/* Reset Password */}
          <button
            type="submit"
            disabled={isLoading}
            className="
              w-full
              h-11
              rounded-lg
              bg-[#F1F3F7]
              text-black
              text-sm
              font-medium
              hover:bg-white
              transition
              active:scale-[0.99]
              cursor-pointer
              disabled:opacity-60
              disabled:cursor-not-allowed
            "
          >
            {isLoading ? "Resetting..." : "Reset Password"}
          </button>

          {/* Back to Sign In */}
          <div className="text-center mt-5">
            <button
              type="button"
              onClick={() => navigate("/reviewer/login")}
              className="
                text-white
                text-sm
                font-semibold
                underline
                underline-offset-4
                hover:text-[#4D8CFF]
                transition
              "
            >
              Back to sign in
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default ReviewerResetPassword;