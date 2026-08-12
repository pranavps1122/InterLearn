import React, { useEffect, useState } from "react";
import Logo from "../../../assets/images/logos/Interlearn.logo.png";
import { ResendOtpForgotPassword, VerifyForgotPasswordOtp } from "../../../services/auth.service";
import { toast } from "react-toastify";
import { useLocation, useNavigate } from "react-router-dom";


const ReviewerVerifyOtp = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email;

  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [timer,setTimer]= useState(60)  
  const [canResend,setCanResend]=useState(false)
  const [isResending,setIsResending] = useState(false)


useEffect(()=>{
    if(timer===0){
        setCanResend(true)
        return
    }
const interval = setInterval(()=>{
    setTimer(prev=>prev-1)
},1000)
return ()=>clearInterval(interval)
},[timer])


const handleResendOtp = async () =>{
    if(isResending){
        return
    }
    setIsResending(true)
    
    try {
        const res = await ResendOtpForgotPassword({email})
        toast.success(res.message)
        setTimer(60)
        setCanResend(false);
        setOtp('')
        
    } catch (error) {
         toast.error(error.response?.data?.message || "Failed to resend OTP");
         setCanResend(true)
    } finally {
        setIsResending(false)
    }
}




  


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email) {
      toast.error("Email not found. Please request OTP again.");
      navigate("/reviewer/forgot-password");
      return;
    }

    if (otp.length !== 6) {
      toast.error("Please enter a valid 6-digit OTP");
      return;
    }

    setIsLoading(true);

    try {
      const res = await VerifyForgotPasswordOtp({
        email,
        otp,
      });

      toast.success(res.message);

      navigate("/reviewer/reset-password", {
        state: {
          email,
          otp,
        },
      });
    } catch (error: any) {
      toast.error(
        error.response?.data?.message ||
          error.message ||
          "Invalid OTP"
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
          Verify OTP
        </h1>

        {/* Description */}
        <p className="text-[#9BB2CC] text-sm leading-6 mb-6">
          Enter the 6-digit OTP sent to your reviewer account email.
        </p>

        {/* Email */}
        {email && (
          <p className="text-white text-sm mb-5">
            OTP sent to{" "}
            <span className="text-[#4D8CFF]">{email}</span>
          </p>
        )}

        <form onSubmit={handleSubmit}>

          {/* OTP */}
          <div className="mb-6">
            <label
              htmlFor="otp"
              className="block text-[#9BB2CC] text-sm mb-1.5"
            >
              OTP
            </label>

            <input
              id="otp"
              type="text"
              inputMode="numeric"
              maxLength={6}
              placeholder="Enter 6-digit OTP"
              value={otp}
              onChange={(e) =>
                setOtp(e.target.value.replace(/\D/g, ""))
              }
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
                tracking-[0.3em]
              "
            />
          </div>

          <div className="text-center mt-5">
              {canResend?(
                <button type="button"
                 className="cursor-pointer text-sm"
                
                onClick={handleResendOtp}
                >
                    {isResending?(
                        <span className="text-white opacity-50 text-sm">
                            Sending...
                        </span>
                
                    ):
                    <>
                     <span className="text-white opacity-50 text-sm">Didn't receive the OTP?{" "}</span>
                      <span className="text-[#4D8CFF] hover:text-white transition">Resend</span>
                    </>
                    }
                </button>
              ):
              <span
              className="text-white opacity-50 text-sm"
              >
               Didn't receive the OTP? Resend in {timer}
              </span>
              }
          </div>

          {/* Verify OTP */}
          <button
            type="submit"
            disabled={isLoading}
            className="
              w-full
              h-11
              mt-5
              rounded-lg
              bg-[#F1F3F7]
              text-black
              text-sm
              font-medium
              hover:bg-white
              transition
              active:scale-[0.99]
              cursor-pointer
              disabled:opacity-50
              disabled:cursor-not-allowed
            "
          >
            {isLoading ? "Verifying..." : "Verify OTP"}
          </button>

          {/* Back */}
          <div className="text-center mt-5">
            <button
              type="button"
              onClick={() => navigate("/reviewer/forgot-password")}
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
              Back to forgot password
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default ReviewerVerifyOtp;