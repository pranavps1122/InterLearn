import React, { useState } from "react";
import Logo from "../../../assets/images/logos/Interlearn.logo.png";
import { Link } from "react-router-dom";
import {ReviewerPortalLogin} from '../../../services/auth.service'
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginSuccess } from "@/store/authSlice";
interface LoginForm {
  email: string;
  password: string;
}


export default function ReviewerLogin ()  {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [form, setForm] = useState<LoginForm>({
      email: "",
      password: "",
    });

  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

 


   const handleSubmit = async (e:React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {

      const res = await ReviewerPortalLogin(form)
      const user = res?.user
      const accessToken = res.accessToken

      if (!accessToken || !user) {
        throw new Error("Invalid login response from server");
      }
      toast.success("Logged in successfully");

      dispatch(
        loginSuccess({
          user,
          accessToken,
        })
        
      )
      navigate("/reviewer/dashboard",{replace:true})
    } catch (error:any){
       console.error("Login Error:", error);
      toast.error(error?.response?.data?.message ?? error.message ?? "Login failed");
    }finally{
      setIsLoading(false);
    }

  }

  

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
              onChange={(e) => setForm({...form,email:e.target.value})}
              required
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

            <input
              id="password"
              type="password"
              placeholder="••••••••"
              value={form.password}
              onChange={(e) => setForm({...form,password:e.target.value})}
              required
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
                placeholder:text-[#45546a]
                outline-none
                transition
                focus:border-[#087cff]
                focus:ring-2
                focus:ring-[#087cff]/30
              "
            />
          </div>

          {/* Remember Me */}
          <div className="flex items-center gap-2 mb-6">
            <input
              id="remember"
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="
                appearance-none
                w-4
                h-4
                rounded
                bg-[#02060b]
                border
                border-[#334456]
                cursor-pointer
                checked:bg-[#087cff]
                checked:border-[#087cff]
                relative
                after:content-['✓']
                after:absolute
                after:text-white
                after:text-[10px]
                after:font-bold
                after:left-[3px]
                after:top-[-1px]
                after:hidden
                checked:after:block
              "
            />

            <label
              htmlFor="remember"
              className="text-white text-sm cursor-pointer"
            >
              Remember me
            </label>
          </div>

          {/* Sign In Button */}
          <button
            type="submit"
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
            "
          >
            Sign in
          </button>

          {/* Forgot Password */}
          <div className="text-center mt-5">
            <button
              type="button"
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
            <Link to="/reviewer/forgot-password" className="forgotPasswordLink">
            Forgot Password
          </Link>
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};
