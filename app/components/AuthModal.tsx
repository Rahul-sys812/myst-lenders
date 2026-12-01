"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, ShieldCheck, Lock, CheckCircle, ArrowLeft, Loader2 } from "lucide-react";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMobile?: string;
  onSuccess: (mobile: string) => void;
}

export default function AuthModal({
  isOpen,
  onClose,
  initialMobile = "",
  onSuccess,
}: AuthModalProps) {
  const [step, setStep] = useState<"mobile" | "otp">("mobile");
  const [mobile, setMobile] = useState(initialMobile);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [timer, setTimer] = useState(28);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [otpToken, setOtpToken] = useState("");
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Reset modal state cleanly when opened
  useEffect(() => {
    if (isOpen) {
      setStep("mobile");
      setOtp(["", "", "", "", "", ""]);
      setOtpToken("");
      setErrorMsg("");
      setTimer(0);
      if (initialMobile) {
        setMobile(initialMobile.replace(/\D/g, "").slice(-10));
      }
    }
  }, [isOpen, initialMobile]);

  // Countdown timer for OTP
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (step === "otp" && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [step, timer]);

  // Focus first OTP box on entering OTP step
  useEffect(() => {
    if (step === "otp" && inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, [step]);

  if (!isOpen) return null;

  const handleSendOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setErrorMsg("");

    const cleanMobile = mobile.replace(/\D/g, "").slice(-10);
    if (!cleanMobile) {
      setErrorMsg("Mobile number is mandatory.");
      return;
    }
    if (cleanMobile.length !== 10 || !/^[6-9]\d{9}$/.test(cleanMobile)) {
      setErrorMsg("Please enter a valid 10-digit Indian mobile number (starting with 6, 7, 8, or 9)");
      return;
    }

    setIsLoading(true);

    try {
      const { postJsonWithNetlifyFallback } = await import("../../lib/apiClient");
      const { ok, data } = await postJsonWithNetlifyFallback(
        "/api/otp/send",
        "/.netlify/functions/otp-send",
        { mobile: cleanMobile },
        "OTP service unavailable (404). Deploy with Next.js API routes or Netlify Functions and set server-side FAST2SMS_API_KEY."
      );

      if (!ok || !data?.success) {
        setErrorMsg(data?.message || "Failed to send OTP. Please check your mobile number.");
        setIsLoading(false);
        return;
      }

      if (data.token) {
        setOtpToken(data.token);
      }

      setStep("otp");
      setTimer(30);
      setOtp(["", "", "", "", "", ""]);
    } catch {
      setErrorMsg("Network connection error. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    // Support paste of complete OTP (e.g. 6 digits)
    if (value.length > 1) {
      const pasted = value.replace(/\D/g, "").slice(0, 6);
      if (pasted) {
        const newOtp = [...otp];
        for (let i = 0; i < 6; i++) {
          newOtp[i] = pasted[i] || "";
        }
        setOtp(newOtp);
        const nextFocus = Math.min(pasted.length, 5);
        inputRefs.current[nextFocus]?.focus();
        return;
      }
    }

    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5 && inputRefs.current[index + 1]) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    const enteredOtp = otp.join("");

    if (enteredOtp.length !== 6 || !/^\d{6}$/.test(enteredOtp)) {
      setErrorMsg("Please enter the complete 6-digit OTP");
      return;
    }

    const cleanMobile = mobile.replace(/\D/g, "").slice(-10);
    setIsLoading(true);

    try {
      const { postJsonWithNetlifyFallback } = await import("../../lib/apiClient");
      const { ok, data } = await postJsonWithNetlifyFallback(
        "/api/otp/verify",
        "/.netlify/functions/otp-verify",
        { mobile: cleanMobile, otp: enteredOtp, token: otpToken },
        "OTP verification unavailable (404). Deploy with Next.js API routes or Netlify Functions enabled."
      );

      if (!ok || !data?.success) {
        setErrorMsg(data?.message || "Invalid OTP. Please check and try again.");
        setIsLoading(false);
        return;
      }

      onSuccess(cleanMobile);
    } catch {
      setErrorMsg("Network error verifying OTP. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (timer === 0 && !isLoading) {
      await handleSendOtp();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in-up">
      <div className="relative w-full max-w-[400px] bg-white rounded-3xl shadow-2xl p-6 sm:p-8 border border-gray-100 overflow-hidden">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-gray-400 hover:text-gray-600 p-1.5 rounded-full hover:bg-gray-100 transition-colors"
        >
          <X size={20} />
        </button>

        {/* STEP 1: MOBILE LOGIN (Matching Image 2) */}
        {step === "mobile" && (
          <div className="space-y-6 text-center">
            
            {/* Header: MYST logo */}
            <div className="flex justify-center pt-2">
              <Link href="/" onClick={onClose} className="cursor-pointer group inline-block" title="MYST Money - Home">
                <Image
                  src="/logo-2.png"
                  alt="MYST Money"
                  width={140}
                  height={46}
                  className="h-9 w-auto object-contain transition-transform group-hover:scale-105"
                  style={{ width: "auto" }}
                />
              </Link>
            </div>

            <div className="space-y-1">
              <h3 className="text-xl font-bold text-gray-900 tracking-tight">
                Welcome to MYST
              </h3>
              <p className="text-sm text-gray-500">
                Login or register to continue
              </p>
            </div>

            <form onSubmit={handleSendOtp} className="space-y-4 text-left">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">
                  Mobile Number <span className="text-red-500 font-bold ml-1">*</span>
                </label>
                <div className={`flex items-center border-2 rounded-xl px-3.5 py-3 transition-all bg-gray-50/50 ${
                  errorMsg ? "border-red-500 focus-within:border-red-500 focus-within:ring-2 focus-within:ring-red-100" : "border-gray-200 focus-within:border-green-600 focus-within:ring-2 focus-within:ring-green-100"
                }`}>
                  <span className="text-gray-600 font-semibold text-sm border-r border-gray-300 pr-2.5 mr-2.5">
                    +91
                  </span>
                  <input
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel"
                    required
                    value={mobile}
                    onChange={(e) => {
                      const rawDigits = e.target.value.replace(/\D/g, "");
                      const normalized =
                        (rawDigits.length === 12 && rawDigits.startsWith("91")) ||
                        (rawDigits.length === 11 && rawDigits.startsWith("0")) ||
                        rawDigits.length > 12
                          ? rawDigits.slice(-10)
                          : rawDigits.slice(0, 10);
                      setMobile(normalized);
                      setErrorMsg("");
                    }}
                    placeholder="Enter your 10-digit mobile number..."
                    autoFocus
                    className="w-full bg-transparent outline-none text-gray-900 font-medium text-base tracking-wider placeholder-gray-400"
                  />
                </div>
                {errorMsg && (
                  <p className="text-xs text-red-600 mt-1.5 font-medium">{errorMsg}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="btn-shine w-full py-3.5 px-4 rounded-xl text-white font-bold text-base bg-gradient-to-r from-[#1a7a3c] via-[#1e8a44] to-[#156330] hover:from-[#156330] hover:via-[#1a7a3c] hover:to-[#0f4a24] shadow-[0_4px_16px_rgba(26,122,60,0.4)] hover:shadow-[0_6px_22px_rgba(26,122,60,0.55)] ring-1 ring-white/20 hover:ring-white/35 transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Sending OTP...
                  </>
                ) : (
                  "Send OTP"
                )}
              </button>
            </form>

            <p className="text-[11px] text-gray-500 leading-relaxed px-3">
              By continuing, you agree to our{" "}
              <a
                href="/terms"
                target="_blank"
                rel="noopener noreferrer"
                className="text-green-700 font-semibold underline"
              >
                Terms &amp; Conditions
              </a>{" "}
              and{" "}
              <a
                href="/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-green-700 font-semibold underline"
              >
                Privacy Policy
              </a>
            </p>

            {/* Trust Footer */}
            <div className="pt-4 border-t border-gray-100 flex items-center justify-center gap-4 text-gray-500 text-xs font-medium">
              <div className="flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-green-600" />
                <span>Secure</span>
              </div>
              <div className="w-1 h-1 rounded-full bg-gray-300" />
              <div className="flex items-center gap-1.5">
                <Lock size={14} className="text-green-600" />
                <span>Private</span>
              </div>
              <div className="w-1 h-1 rounded-full bg-gray-300" />
              <div className="flex items-center gap-1.5">
                <CheckCircle size={14} className="text-green-600" />
                <span>Trusted</span>
              </div>
            </div>

          </div>
        )}

        {/* STEP 2: OTP VERIFICATION (Matching Image 3) */}
        {step === "otp" && (
          <div className="space-y-6 text-center">
            
            {/* Header: MYST logo */}
            <div className="flex justify-center pt-2">
              <Link href="/" onClick={onClose} className="cursor-pointer group inline-block" title="MYST Money - Home">
                <Image
                  src="/logo-2.png"
                  alt="MYST Money"
                  width={140}
                  height={46}
                  className="h-9 w-auto object-contain transition-transform group-hover:scale-105"
                  style={{ width: "auto" }}
                />
              </Link>
            </div>

            <div className="space-y-1">
              <h3 className="text-xl font-bold text-gray-900 tracking-tight">
                Enter OTP
              </h3>
              <p className="text-sm text-gray-500">
                We have sent an OTP to <br />
                <span className="font-semibold text-gray-800">+91 {mobile || "98765 43210"}</span>
              </p>
            </div>

            <form onSubmit={handleVerifyOtp} className="space-y-5">
              
              {/* 6 Individual Digit Boxes */}
              <div className="flex justify-between gap-2 max-w-[280px] mx-auto">
                {otp.map((digit, idx) => (
                  <input
                    key={idx}
                    ref={(el) => {
                      inputRefs.current[idx] = el;
                    }}
                    type="text"
                    inputMode="numeric"
                    autoComplete={idx === 0 ? "one-time-code" : "off"}
                    maxLength={idx === 0 ? 6 : 1}
                    value={digit}
                    onPaste={(e) => {
                      const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
                      if (pasted.length > 1) {
                        e.preventDefault();
                        const nextOtp = Array.from({ length: 6 }, (_, i) => pasted[i] || "");
                        setOtp(nextOtp);
                        setErrorMsg("");
                        const focusIdx = Math.min(pasted.length - 1, 5);
                        inputRefs.current[focusIdx]?.focus();
                      }
                    }}
                    onChange={(e) => {
                      const digits = e.target.value.replace(/\D/g, "");
                      if (digits.length > 1) {
                        const pasted = digits.slice(0, 6);
                        const nextOtp = Array.from({ length: 6 }, (_, i) => pasted[i] || "");
                        setOtp(nextOtp);
                        setErrorMsg("");
                        const focusIdx = Math.min(pasted.length - 1, 5);
                        inputRefs.current[focusIdx]?.focus();
                        return;
                      }
                      handleOtpChange(idx, e.target.value);
                    }}
                    onKeyDown={(e) => handleKeyDown(idx, e)}
                    className="w-10 h-12 sm:w-11 sm:h-13 text-center text-lg sm:text-xl font-bold border-2 border-gray-200 rounded-xl focus:border-green-600 focus:ring-2 focus:ring-green-100 outline-none transition-all bg-gray-50/50"
                  />
                ))}
              </div>

              {errorMsg && (
                <p className="text-xs text-red-600 font-medium">{errorMsg}</p>
              )}

              {/* Countdown Timer */}
              <div className="text-xs text-gray-500 font-medium">
                {timer > 0 ? (
                  <span>
                    Resend OTP in <span className="font-semibold text-gray-700">00:{timer < 10 ? `0${timer}` : timer}</span>
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={handleResendOtp}
                    className="text-green-700 font-bold hover:underline"
                  >
                    Resend OTP
                  </button>
                )}
              </div>

              {/* Verify & Continue Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="btn-shine w-full py-3.5 px-4 rounded-xl text-white font-bold text-base bg-gradient-to-r from-[#1a7a3c] via-[#1e8a44] to-[#156330] hover:from-[#156330] hover:via-[#1a7a3c] hover:to-[#0f4a24] shadow-[0_4px_16px_rgba(26,122,60,0.4)] hover:shadow-[0_6px_22px_rgba(26,122,60,0.55)] ring-1 ring-white/20 hover:ring-white/35 transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Verifying...
                  </>
                ) : (
                  "Verify & Continue"
                )}
              </button>

              {/* Change Mobile Number */}
              <button
                type="button"
                onClick={() => {
                  setStep("mobile");
                  setErrorMsg("");
                }}
                className="text-xs text-green-700 font-semibold hover:underline block mx-auto"
              >
                Change Mobile Number
              </button>
            </form>

            {/* Trust Footer */}
            <div className="pt-4 border-t border-gray-100 flex items-center justify-center gap-4 text-gray-500 text-xs font-medium">
              <div className="flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-green-600" />
                <span>Secure</span>
              </div>
              <div className="w-1 h-1 rounded-full bg-gray-300" />
              <div className="flex items-center gap-1.5">
                <Lock size={14} className="text-green-600" />
                <span>Private</span>
              </div>
              <div className="w-1 h-1 rounded-full bg-gray-300" />
              <div className="flex items-center gap-1.5">
                <CheckCircle size={14} className="text-green-600" />
                <span>Trusted</span>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
