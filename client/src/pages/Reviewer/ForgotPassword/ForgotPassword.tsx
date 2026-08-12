import React, { useState } from "react";
import Logo from "../../../assets/images/logos/Interlearn.logo.png";
import {requestForgotPasswordOtp} from '../../../services/auth.service'
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
interface ForgotPasswordForm {
  email: string;
}



const ReviewerForgotPassword = () => {
    const navigate = useNavigate()
  const [form, setForm] = useState<ForgotPasswordForm>({
      email: "",
    });
  const [isLoading, setIsLoading] = useState(false);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true)

    try {
       const res = await requestForgotPasswordOtp(form)
        toast.success(res.message)
        navigate("/reviewer/reset-password/verify-otp", {
        state: { email: form.email },
      }); 
    } catch (error:any) {
         toast.error(error.response?.data?.message || "Something went wrong");
    }finally{
        setIsLoading(false)
    }

 
    

    
  };

  return (
    <div className="min-h-screen bg-[#030D18] flex items-center justify-center px-4">
      {/* Card */}
      <div className="w-full max-w-[380px] border border-[#1D2C3C] bg-[#030C17] rounded-xl px-9 py-7 shadow-2xl">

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
          Forgot your password?
        </h1>

        {/* Description */}
        <p className="text-[#9BB2CC] text-sm leading-6 mb-6">
          Enter your reviewer account email and we'll send you
          a password reset link.
        </p>

        <form onSubmit={handleSubmit}>

          {/* Email */}
          <div className="mb-6">
            <label
              htmlFor="email"
              className="block text-[#9BB2CC] text-sm mb-1.5"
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
                bg-[#02060B]
                border
                border-[#283747]
                text-white
                text-sm
                placeholder:text-[#3D4D62]
                outline-none
                transition
                focus:border-[#087CFF]
                focus:ring-2
                focus:ring-[#087CFF]/30
                 
              "
            />
          </div>

          {/* Send Reset Link */}
            
           <button
            type="submit"
            disabled={isLoading}
            className="flex w-full h-11 items-center justify-center gap-2 rounded-lg bg-[#F1F3F7] text-sm font-medium text-black transition-all duration-200 hover:bg-white active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
            >
            {isLoading ? (
                <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-black/30 border-t-black" />
                Sending...
                </>
            ) : (
                "Send OTP"
            )}
            </button>

          
          
          

          {/* Back to Sign In */}
          <div className="text-center mt-5">
            <button
              type="button"
              onClick={() => window.history.back()}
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

export default ReviewerForgotPassword;