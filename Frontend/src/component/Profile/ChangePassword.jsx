import React, { useState } from 'react'
import lockIcon from "../../assets/lock.png"
import {
  ShieldCheck,
  LockKeyhole,
  Sparkles,
  Eye,
  EyeOff,
} from "lucide-react"

import { changePassword } from '../../services/opertions/authAPI'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

const ChangePassword = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { token } = useSelector((state) => state.auth);

  const [showCurrent, setShowcurrent] = useState(false);
  const [showNewpassword, setNewpassword] = useState(false);
  const [showconfirmPassword, setConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const { oldPassword, newPassword, confirmPassword } = formData;

  const changeHandler = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(changePassword(oldPassword, newPassword, confirmPassword, token, navigate));
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-gradient-to-br from-[#EEDFFB] to-[#E5D2F7] px-4 py-6 sm:px-6 sm:py-10 lg:px-10">
      <div className="mx-auto flex w-full max-w-5xl flex-col overflow-hidden rounded-[24px] shadow-[0_20px_60px_rgba(65,31,103,0.18)] sm:rounded-[28px] lg:min-h-[540px] lg:flex-row">
        
        {/* Left Visual Panel */}
        <div className="relative flex w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#1F153A] via-[#3E2158] to-[#542F91] p-6 sm:p-8 lg:w-[40%] lg:p-10">
          {/* Decorative circles */}
          <div className="pointer-events-none absolute -left-16 top-10 h-44 w-44 rounded-full border border-[#C68BFF]/20 sm:h-52 sm:w-52" />
          <div className="pointer-events-none absolute -right-20 bottom-0 h-52 w-52 rounded-full border border-[#C68BFF]/20 sm:h-64 sm:w-64" />
          <div className="pointer-events-none absolute right-10 top-12 h-2 w-2 rounded-full bg-[#D9A1FF] shadow-[0_0_15px_#D9A1FF]" />

          <div className="relative z-10 flex flex-col items-center text-center">
            <div className="relative flex h-32 w-32 items-center justify-center rounded-full border border-[#C68BFF]/30 bg-[#A84AD0]/10 shadow-[0_0_50px_rgba(168,74,208,0.25)] sm:h-44 sm:w-44 lg:h-48 lg:w-48">
              <div className="absolute inset-2.5 rounded-full border border-dashed border-[#C68BFF]/40 sm:inset-3" />
              <ShieldCheck
                strokeWidth={1.1}
                className="h-20 w-20 text-[#D9B5FF] drop-shadow-[0_0_18px_rgba(190,135,255,0.7)] sm:h-28 sm:w-28 lg:h-32 lg:w-32"
              />
              <LockKeyhole className="absolute h-6 w-6 text-[#542F91] sm:h-8 sm:w-8 lg:h-9 lg:w-9" />
              <Sparkles
                size={20}
                className="absolute -right-2 top-4 text-[#D9A1FF] sm:-right-3 sm:top-5"
              />
              <Sparkles
                size={15}
                className="absolute -left-2 bottom-6 text-[#D9A1FF] sm:-left-3 sm:bottom-8"
              />
            </div>

            <h2 className="mt-6 text-xl font-bold text-white sm:mt-8 sm:text-2xl lg:text-3xl">
              Your Art. Your Space.
            </h2>

            <p className="mt-2.5 max-w-xs text-xs leading-5 text-[#D2BDEB] sm:mt-3 sm:text-sm sm:leading-6">
              Keep your creative journey protected with a strong and secure password.
            </p>

            <div className="mt-5 flex items-center gap-2 rounded-full border border-[#C68BFF]/30 bg-white/5 px-3.5 py-1.5 sm:mt-6 sm:px-4 sm:py-2">
              <ShieldCheck size={15} className="shrink-0 text-[#CBA0FF]" />
              <span className="text-xs font-medium text-[#E7D5FF]">
                Secure Your Creative World
              </span>
            </div>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="flex flex-1 flex-col justify-center bg-[#EEDFFB] px-5 py-8 sm:px-10 sm:py-10 lg:px-12">
          <h1 className="text-2xl font-bold tracking-tight text-[#19132D] sm:text-3xl">
            Change Password
          </h1>

          <p className="mt-1.5 text-xs text-[#665477] sm:mt-2 sm:text-sm">
            Keep your account secure and your creativity safe.
          </p>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4 sm:mt-6">
            {/* Current Password */}
            <div className="flex w-full items-center gap-3 rounded-xl border border-[#D0BCE8] bg-[#F4EAFC] px-4 py-3 focus-within:border-[#542A91] sm:px-6">
              <LockKeyhole size={20} className="shrink-0 text-[#49336C]" />
              <input
                type={showCurrent ? "text" : "password"}
                name="oldPassword"
                placeholder="Current Password"
                value={oldPassword}
                onChange={changeHandler}
                className="w-full min-w-0 bg-transparent text-sm text-[#19132D] placeholder-[#7C6A8E] outline-none sm:text-base"
              />
              <button
                type="button"
                aria-label="Toggle current password visibility"
                className="shrink-0 cursor-pointer text-[#49336C] transition-colors hover:text-[#9A55C7]"
                onClick={() => setShowcurrent((prev) => !prev)}
              >
                {showCurrent ? <Eye size={20} /> : <EyeOff size={20} />}
              </button>
            </div>

            {/* New Password */}
            <div className="flex w-full items-center gap-3 rounded-xl border border-[#D0BCE8] bg-[#F4EAFC] px-4 py-3 focus-within:border-[#542A91] sm:px-6">
              <LockKeyhole size={20} className="shrink-0 text-[#49336C]" />
              <input
                type={showNewpassword ? "text" : "password"}
                name="newPassword"
                placeholder="New Password"
                value={newPassword}
                onChange={changeHandler}
                className="w-full min-w-0 bg-transparent text-sm text-[#19132D] placeholder-[#7C6A8E] outline-none sm:text-base"
              />
              <button
                type="button"
                aria-label="Toggle new password visibility"
                className="shrink-0 cursor-pointer text-[#49336C] transition-colors hover:text-[#9A55C7]"
                onClick={() => setNewpassword((prev) => !prev)}
              >
                {showNewpassword ? <Eye size={20} /> : <EyeOff size={20} />}
              </button>
            </div>

            {/* Confirm Password */}
            <div className="flex w-full items-center gap-3 rounded-xl border border-[#D0BCE8] bg-[#F4EAFC] px-4 py-3 focus-within:border-[#542A91] sm:px-6">
              <LockKeyhole size={20} className="shrink-0 text-[#49336C]" />
              <input
                type={showconfirmPassword ? "text" : "password"}
                name="confirmPassword"
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={changeHandler}
                className="w-full min-w-0 bg-transparent text-sm text-[#19132D] placeholder-[#7C6A8E] outline-none sm:text-base"
              />
              <button
                type="button"
                aria-label="Toggle confirm password visibility"
                className="shrink-0 cursor-pointer text-[#49336C] transition-colors hover:text-[#9A55C7]"
                onClick={() => setConfirmPassword((prev) => !prev)}
              >
                {showconfirmPassword ? <Eye size={20} /> : <EyeOff size={20} />}
              </button>
            </div>

            <button
              type="submit"
              className="mt-2 w-full cursor-pointer rounded-full bg-[#542A91] px-6 py-3 text-sm font-medium text-[#F4EAFC] transition-colors hover:bg-[#432076] sm:text-base"
            >
              Update Password
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};

export default ChangePassword;