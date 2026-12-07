"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, ShieldCheck, Lock, CheckCircle, Loader2, Mail } from "lucide-react";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialEmail?: string;
  onSuccess: (email: string) => void;
}

const EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

function validateEmailAddress(raw: string): { valid: true; normalized: string } | { valid: false; message: string } {
  const normalized = raw.trim().toLowerCase();
  if (!normalized) {
    return { valid: false, message: "Email address is mandatory." };
  }
  const [localPart, domainPart] = normalized.split("@");
  const tld = domainPart?.split(".").pop() || "";
  if (
    normalized.length > 254 ||
    !localPart ||
    !domainPart ||
    localPart.length > 64 ||
    !EMAIL_REGEX.test(normalized) ||
    tld.length < 2 ||
    !/^[a-z]+$/.test(tld)
  ) {
    return { valid: false, message: "Please enter a valid email address (e.g. name@example.com)." };
  }
  return { valid: true, normalized };
}

export default function AuthModal({
  isOpen,
  onClose,
  initialEmail = "",
  onSuccess,
}: AuthModalProps) {
  const [step, setStep] = useState<"email" | "otp">("email");
  const [email, setEmail] = useState(initialEmail);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [timer, setTimer] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [otpToken, setOtpToken] = useState("");
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Reset modal state cleanly when opened
  useEffect(() => {
    if (isOpen) {
      setStep("email");
      setOtp(["", "", "", "", "", ""]);
      setOtpToken("");
      setErrorMsg("");
      setTimer(0);
      if (initialEmail) {
        setEmail(initialEmail.trim().toLowerCase());
      }
    }
  }, [isOpen, initialEmail]);

  // Countdown timer for resend OTP
  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined;
    if (step === "otp" && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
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

    const check = validateEmailAddress(email);
    if (!check.valid) {
      setErrorMsg(check.message);
      return;
    }

    const normalizedEmail = check.normalized;
    setEmail(normalizedEmail);
    setIsLoading(true);

    try {
      const { postJsonWithNetlifyFallback } = await import("../../lib/apiClient");
      const { ok, data } = await postJsonWithNetlifyFallback(
        "/api/otp/send",
        "/.netlify/functions/otp-send",
        { email: normalizedEmail },
        "OTP service unavailable (404). Deploy with Next.js API routes or Netlify Functions and set server-side SMTP_USER and SMTP_PASS."
      );

      if (!ok || !data?.success) {
        setErrorMsg(data?.message || "Failed to send OTP email. Please check your email address.");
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
    if (errorMsg) setErrorMsg("");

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
      setErrorMsg("Please enter the complete 6-digit OTP.");
      return;
    }

    const check = validateEmailAddress(email);
    if (!check.valid) {
      setErrorMsg(check.message);
      setStep("email");
      return;
    }

    const normalizedEmail = check.normalized;
    setIsLoading(true);

    try {
      const { postJsonWithNetlifyFallback } = await import("../../lib/apiClient");
      const { ok, data } = await postJsonWithNetlifyFallback(
        "/api/otp/verify",
        "/.netlify/functions/otp-verify",
        { email: normalizedEmail, otp: enteredOtp, token: otpToken },
        "OTP verification unavailable (404). Deploy with Next.js API routes or Netlify Functions enabled."
      );

      if (!ok || !data?.success) {
        setErrorMsg(data?.message || "Invalid or expired OTP. Please check and try again.");
        setIsLoading(false);
        return;
      }

      onSuccess(data.email || normalizedEmail);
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
    <div className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm overflow-y-auto animate-fade-in-up">
      <div className="relative w-full max-w-[400px] my-auto max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100dvh-2rem)] bg-white rounded-xl shadow-2xl p-5 sm:p-7 border border-gray-100 flex flex-col overflow-hidden">
        
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 p-1.5 rounded-full hover:bg-gray-100 transition-colors z-10 cursor-pointer"
        >
          <X size={20} />
        </button>

        <div className="flex-1 min-h-0 overflow-y-auto pr-0.5">

        {/* STEP 1: EMAIL LOGIN / REGISTER */}
        {step === "email" && (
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
                Enter your email address to login or register
              </p>
            </div>

            <form onSubmit={handleSendOtp} noValidate className="space-y-4 text-left">
              <div>
                <label htmlFor="auth-email-input" className="block text-xs font-semibold text-gray-700 mb-2">
                  Email Address <span className="text-red-500 font-bold ml-1">*</span>
                </label>
                <div
                  className={`flex items-center border-2 rounded-lg px-3.5 py-3 transition-all bg-gray-50/50 ${
                    errorMsg
                      ? "border-red-500 focus-within:border-red-500 focus-within:ring-2 focus-within:ring-red-100"
                      : "border-gray-200 focus-within:border-green-600 focus-within:ring-2 focus-within:ring-green-100"
                  }`}
                >
                  <Mail size={18} className="text-gray-400 mr-2.5 flex-shrink-0" />
                  <input
                    id="auth-email-input"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errorMsg) setErrorMsg("");
                    }}
                    placeholder="name@example.com"
                    autoFocus
                    className="w-full bg-transparent outline-none text-gray-900 font-medium text-sm sm:text-base placeholder-gray-400"
                  />
                </div>
                {errorMsg && (
                  <p className="text-xs text-red-600 mt-1.5 font-medium">{errorMsg}</p>
                )}
              </div>

              <div className="flex flex-col-reverse sm:flex-row items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto px-5 py-3.5 rounded-lg bg-[#1a7a3c] hover:bg-[#156330] text-white font-bold text-sm shadow-sm transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="btn-shine w-full sm:flex-1 py-3.5 px-4 rounded-lg text-white font-bold text-base bg-gradient-to-r from-[#1a7a3c] via-[#1e8a44] to-[#156330] hover:from-[#156330] hover:via-[#1a7a3c] hover:to-[#0f4a24] shadow-[0_4px_16px_rgba(26,122,60,0.4)] hover:shadow-[0_6px_22px_rgba(26,122,60,0.55)] ring-1 ring-white/20 hover:ring-white/35 transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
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
              </div>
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

        {/* STEP 2: 6-DIGIT EMAIL OTP VERIFICATION */}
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

            <div className="space-y-1.5">
              <h3 className="text-xl font-bold text-gray-900 tracking-tight">
                Enter Verification Code
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                We have sent a 6-digit OTP to <br />
                <span className="font-semibold text-gray-800 break-all">{email}</span>
              </p>
              <p className="text-[11px] text-gray-400">
                Expires in 5 minutes &bull; Check Spam/Promotions if not in Inbox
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
                    aria-label={`OTP digit ${idx + 1}`}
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
                    className="w-10 h-12 sm:w-11 sm:h-13 text-center text-lg sm:text-xl font-bold border-2 border-gray-200 rounded-lg focus:border-green-600 focus:ring-2 focus:ring-green-100 outline-none transition-all bg-gray-50/50"
                  />
                ))}
              </div>

              {errorMsg && (
                <p className="text-xs text-red-600 font-medium">{errorMsg}</p>
              )}

              {/* Countdown Timer / Resend */}
              <div className="text-xs text-gray-500 font-medium">
                {timer > 0 ? (
                  <span>
                    Resend OTP in{" "}
                    <span className="font-semibold text-gray-700">
                      00:{timer < 10 ? `0${timer}` : timer}
                    </span>
                  </span>
                ) : (
                  <button
                    type="button"
                    disabled={isLoading}
                    onClick={handleResendOtp}
                    className="text-green-700 font-bold hover:underline cursor-pointer disabled:opacity-50"
                  >
                    Resend OTP
                  </button>
                )}
              </div>

              {/* Verify & Continue + Cancel Buttons */}
              <div className="flex flex-col-reverse sm:flex-row items-center gap-2.5">
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto px-5 py-3.5 rounded-lg bg-[#1a7a3c] hover:bg-[#156330] text-white font-bold text-sm shadow-sm transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="btn-shine w-full sm:flex-1 py-3.5 px-4 rounded-lg text-white font-bold text-base bg-gradient-to-r from-[#1a7a3c] via-[#1e8a44] to-[#156330] hover:from-[#156330] hover:via-[#1a7a3c] hover:to-[#0f4a24] shadow-[0_4px_16px_rgba(26,122,60,0.4)] hover:shadow-[0_6px_22px_rgba(26,122,60,0.55)] ring-1 ring-white/20 hover:ring-white/35 transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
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
              </div>

              {/* Change Email Address */}
              <button
                type="button"
                onClick={() => {
                  setStep("email");
                  setOtp(["", "", "", "", "", ""]);
                  setErrorMsg("");
                }}
                className="text-xs text-green-700 font-semibold hover:underline block mx-auto cursor-pointer"
              >
                Change Email Address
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
    </div>
  );
}
