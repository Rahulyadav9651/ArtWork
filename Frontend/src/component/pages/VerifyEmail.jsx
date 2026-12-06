import React, { useEffect, useState } from "react";
import { MailCheck, LoaderPinwheel, ArrowLeft } from "lucide-react";

import sign from "../../assets/signup.png";
import OTPInput from "react-otp-input";

import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { sendOtp, Signup } from "../../services/opertions/authAPI";

/* OTP animations (or move this CSS into index.css and delete the <style> tag below) */
const otpStyles = `
@keyframes otp-pop {
  0%   { transform: scale(0.8); }
  60%  { transform: scale(1.18); }
  100% { transform: scale(1); }
}
@keyframes otp-ring {
  0%, 100% { box-shadow: 0 0 0 0 rgba(214, 95, 39, 0.35); }
  50%      { box-shadow: 0 0 0 6px rgba(214, 95, 39, 0); }
}
@keyframes otp-shake {
  0%, 100% { transform: translateX(0); }
  20%, 60% { transform: translateX(-6px); }
  40%, 80% { transform: translateX(6px); }
}
@keyframes otp-ready {
  0%   { transform: scale(1); }
  50%  { transform: scale(1.04); }
  100% { transform: scale(1); }
}

.otp-box.is-filled {
  animation: otp-pop 0.25s ease-out;
  border-color: #d65f27;
  background-color: #fff4ed;
}
.otp-box:focus { animation: otp-ring 1.4s ease-in-out infinite; }
.otp-box.is-filled:focus {
  animation: otp-pop 0.25s ease-out, otp-ring 1.4s ease-in-out 0.25s infinite;
}

.otp-shake { animation: otp-shake 0.4s ease-in-out; }
.otp-ready { animation: otp-ready 0.35s ease-out; }

@media (prefers-reduced-motion: reduce) {
  .otp-box, .otp-box.is-filled, .otp-shake, .otp-ready { animation: none !important; }
}
`;

const VerifyEmail = () => {
  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState(false);

  const { loading, signupData } = useSelector((state) => state.auth);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Redirect if signup data is missing
  useEffect(() => {
    if (!signupData) {
      navigate("/signup", { replace: true });
    }
  }, [signupData, navigate]);

  const handleOtpChange = (value) => {
    setOtp(value);
    if (otpError) setOtpError(false);
  };

  // Verify OTP
  const handleOnsubmit = async (e) => {
    e.preventDefault();

    if (otp.length !== 6 || !signupData) return;

    const { firstName, lastName, email, password, confirmPassword } = signupData;

    try {
      const result = await dispatch(
        Signup(
          firstName,
          lastName,
          email,
          password,
          confirmPassword,
          otp,
          navigate
        )
      );

      // Make your Signup thunk `return false` (or throw) when the OTP is wrong
      if (result === false) throw new Error("Invalid OTP");
    } catch {
      setOtpError(true); // triggers the shake + red boxes
      setOtp("");
    }
  };

  // Resend OTP
  const handleResendOtp = () => {
    if (signupData?.email) {
      setOtp("");
      setOtpError(false);
      dispatch(sendOtp(signupData.email));
    }
  };

  // Prevent rendering before redirect
  if (!signupData) return null;

  // Loading screen
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f7f2e9]">
        <LoaderPinwheel size={45} className="animate-spin text-[#d65f27]" />
      </div>
    );
  }

  const isComplete = otp.length === 6;

  return (
    <div className="flex min-h-screen flex-col bg-[#f7f2e9] text-[#202629] lg:flex-row">
      <style>{otpStyles}</style>

      {/* Left Section */}
      <div className="flex w-full flex-col items-center justify-center px-6 py-10 lg:w-1/2 lg:px-12">
        <div className="max-w-md">
          <p className="mb-4 text-sm font-semibold tracking-[0.3em] text-[#d65f27]">
            ONE MORE STEP
          </p>

          <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
            Verify Your
          </h1>

          <h2 className="mt-1 font-serif text-4xl italic text-[#d65f27] sm:text-5xl">
            Email
          </h2>

          <p className="mt-6 text-lg font-medium text-gray-600">
            We've sent a 6-digit verification code to
          </p>

          <p className="mt-2 break-all text-lg font-bold text-[#d65f27]">
            {signupData.email}
          </p>

          <p className="mt-3 text-gray-600">
            Enter the code below to continue your creative journey with Artify.
          </p>

          <div className="mt-8">
            <img
              src={sign}
              alt="Email verification illustration"
              className="mx-auto w-full max-w-md object-contain"
            />
          </div>
        </div>
      </div>

      {/* Right Section - OTP Form */}
      <div className="flex w-full items-center justify-center px-5 py-12 lg:w-1/2 lg:px-12">
        <div className="w-full max-w-md rounded-2xl bg-white p-7 shadow-xl sm:p-10">
          {/* Icon */}
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#fbe9dc] text-[#d65f27]">
            <MailCheck size={38} strokeWidth={1.5} />
          </div>

          {/* Heading */}
          <h2 className="text-center font-serif text-3xl font-semibold sm:text-4xl">
            Check Your Inbox
          </h2>

          <p className="mt-4 text-center leading-relaxed text-gray-600">
            A 6-digit verification code has been sent to your email address.
            Please enter it below to verify your account.
          </p>

          {/* OTP Form */}
          <form onSubmit={handleOnsubmit} className="mt-9">
            <div className={`flex justify-center ${otpError ? "otp-shake" : ""}`}>
              <OTPInput
                value={otp}
                onChange={handleOtpChange}
                numInputs={6}
                shouldAutoFocus
                inputType="tel"
                renderInput={(props, index) => (
                  <input
                    {...props}
                    className={`otp-box !h-12 !w-10 rounded-lg border bg-[#fafafa] text-center text-lg font-semibold text-[#202629] outline-none transition-colors duration-200 focus:border-[#d65f27] sm:!h-14 sm:!w-12 ${
                      otp[index] ? "is-filled" : ""
                    } ${otpError ? "!border-red-500 !bg-red-50" : "border-gray-300"}`}
                  />
                )}
                containerStyle="flex gap-2 sm:gap-3"
              />
            </div>

            {/* Verify Button (key replays the pulse when the 6th digit is entered) */}
            <button
              key={isComplete ? "ready" : "idle"}
              type="submit"
              disabled={!isComplete}
              className={`mt-8 w-full rounded-lg bg-[#d65f27] py-3.5 font-semibold text-white transition-all duration-200 hover:scale-[0.99] hover:bg-[#bd4e1e] disabled:cursor-not-allowed disabled:opacity-50 ${
                isComplete ? "otp-ready" : ""
              }`}
            >
              Verify Email
            </button>
          </form>

          {/* Resend OTP */}
          <div className="mt-7 flex flex-col items-center gap-3 text-sm sm:flex-row sm:justify-between">
            <p className="text-gray-600">Didn't receive the code?</p>

            <button
              type="button"
              onClick={handleResendOtp}
              className="font-semibold text-[#d65f27] transition-colors hover:text-[#a9431c] hover:underline"
            >
              Resend OTP
            </button>
          </div>

          {/* Back to Signup */}
          <button
            type="button"
            onClick={() => navigate("/signup")}
            className="mt-8 flex w-full items-center justify-center gap-2 text-sm font-medium text-gray-500 transition-colors hover:text-[#d65f27]"
          >
            <ArrowLeft size={16} />
            Back to Sign Up
          </button>
        </div>
      </div>
    </div>
  );
};

export default VerifyEmail;
