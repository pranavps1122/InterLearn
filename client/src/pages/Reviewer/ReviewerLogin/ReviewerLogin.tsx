import React, { useState } from "react";
import Logo from "../../../assets/images/logos/Interlearn.logo.png";
import { Link, useNavigate } from "react-router-dom";
import { ReviewerPortalLogin } from "../../../services/auth.service";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { loginSuccess } from "@/store/authSlice";
import { Eye, EyeOff } from "lucide-react";

interface LoginForm {
  email: string;
  password: string;
}

export default function ReviewerLogin() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [form, setForm] = useState<LoginForm>({
    email: "",
    password: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await ReviewerPortalLogin(form);

      const user = res?.user;
      const accessToken = res?.accessToken;

      if (!accessToken || !user) {
        throw new Error("Invalid login response from server");
      }

      toast.success("Logged in successfully");

      dispatch(
        loginSuccess({
          user,
          accessToken,
        })
      );

      navigate("/reviewer/dashboard", {
        replace: true,
      });
    } catch (error: any) {
      console.error("Login Error:", error);

      toast.error(
        error?.response?.data?.message ||
          error?.message ||
          "Login failed"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#030d18] flex items-center justify-center px-4">
      <div className="w-full max-w-[420px] border border-[#1d2c3c] bg-[#030c17] rounded-xl px-7 py-7 shadow-2xl">

        {/* Logo */}
        <div className="flex justify-center mb-7">
          <img
            src={Logo}
            alt="InterLearn"
            className="h-28 w-auto object-contain"
          />
        </div>

        {/* Heading */}
        <h1 className="text-white text-3xl font-semibold mb-6">
          Reviewer Sign in
        </h1>

        <form onSubmit={handleSubmit}>

          {/* Email */}
          <div className="mb-4">
            <label
              htmlFor="email"
              className="block text-[#9bb2cc] text-sm mb-1.5"
            >
              Email
            </label>

            <input
              id="email"
              type="email"
              placeholder="reviewer@email.com"
              value={form.email}
              onChange={(e) =>
                setForm({
                  ...form,
                  email: e.target.value,
                })
              }
              required
              disabled={isLoading}
              className="
                w-full
                h-11
                px-3
                rounded-lg
                bg-[#02060b]
                border
                border-[#283747]
                text-white
                text-sm
                placeholder:text-[#3d4d62]
                outline-none
                transition
                focus:border-[#087cff]
                focus:ring-2
                focus:ring-[#087cff]/30
                disabled:opacity-50
              "
            />
          </div>

          {/* Password */}
          <div className="mb-5">
            <label
              htmlFor="password"
              className="block text-[#9bb2cc] text-sm mb-1.5"
            >
              Password
            </label>

            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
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
                  pr-10
                  rounded-lg
                  bg-[#02060b]
                  border
                  border-[#283747]
                  text-white
                  text-sm
                  placeholder:text-[#45546a]
                  outline-none
                  transition
                  focus:border-[#087cff]
                  focus:ring-2
                  focus:ring-[#087cff]/30
                  disabled:opacity-50
                "
              />

              {/* Eye Button */}
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="
                  absolute
                  right-3
                  top-1/2
                  -translate-y-1/2
                  text-[#45546a]
                  hover:text-[#9bb2cc]
                  transition
                  cursor-pointer
                "
                aria-label={
                  showPassword ? "Hide password" : "Show password"
                }
              >
                {showPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>
            </div>
          </div>

          {/* Sign In Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="
              w-full
              h-11
              rounded-lg
              bg-[#f1f3f7]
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
            {isLoading ? "Signing in..." : "Sign in"}
          </button>

          {/* Forgot Password */}
          <div className="text-center mt-5">
            <Link
              to="/reviewer/forgot-password"
              className="
                text-white
                text-sm
                font-semibold
                underline
                underline-offset-4
                hover:text-[#4d8cff]
                transition
              "
            >
              Forgot Password
            </Link>
          </div>

        </form>
      </div>
    </div>
  );
}