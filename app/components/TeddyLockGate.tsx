"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  CreditCard,
  KeyRound,
  Landmark,
  Lock,
  ShieldCheck,
  Sparkles,
  Unlock,
  UserCheck,
} from "lucide-react";
import type { UnlockStep } from "@/lib/accessControl";

interface TeddyLockGateProps {
  otpDone: boolean;
  profileDone: boolean;
  paymentDone: boolean;
  nextStep: UnlockStep;
  onUnlockAction: () => void;
}

export default function TeddyLockGate({
  otpDone,
  profileDone,
  paymentDone,
  nextStep,
  onUnlockAction,
}: TeddyLockGateProps) {
  const completedStepsCount = (otpDone ? 1 : 0) + (profileDone ? 1 : 0) + (paymentDone ? 1 : 0);
  const unlockProgressPercent = otpDone && profileDone ? 78 : otpDone ? 42 : 12;

  const speechMessage = !otpDone
    ? "Locked! Login with OTP → Fill Details → AI Match → Pay ₹99 to turn this key & open all 38+ lenders!"
    : !profileDone
      ? "Step 1 Login Done! Fill your KYC details next so I can run AI Matching & unlock lenders!"
      : "Profile & AI Match Ready! Pay ₹99 now to turn the golden key & open all banks!";

  const ctaLabel =
    nextStep === "auth"
      ? "Step 1: Login with OTP to Start Unlock"
      : nextStep === "profile"
        ? "Step 2: Fill KYC Details & Continue"
        : "Final Step: Pay ₹99 & Open All Lenders";

  const pipelineStages = [
    {
      id: "login",
      stepLabel: "01",
      title: "OTP Login",
      subtitle: "Email verification",
      icon: Lock,
      status: otpDone ? ("done" as const) : ("active" as const),
    },
    {
      id: "details",
      stepLabel: "02",
      title: "Fill Details",
      subtitle: "KYC, PAN & Income",
      icon: UserCheck,
      status: profileDone
        ? ("done" as const)
        : otpDone
          ? ("active" as const)
          : ("locked" as const),
    },
    {
      id: "matching",
      stepLabel: "03",
      title: "AI Matching",
      subtitle: "Soft check • 0 CIBIL hit",
      icon: Cpu,
      status:
        otpDone && profileDone
          ? ("done" as const)
          : otpDone
            ? ("upcoming" as const)
            : ("locked" as const),
    },
    {
      id: "payment",
      stepLabel: "04",
      title: "Pay ₹99",
      subtitle: "100% refundable fee",
      icon: CreditCard,
      status: paymentDone
        ? ("done" as const)
        : otpDone && profileDone
          ? ("active" as const)
          : ("locked" as const),
    },
    {
      id: "open",
      stepLabel: "05",
      title: "Open Lenders",
      subtitle: "38+ Banks & Direct Links",
      icon: Landmark,
      status: paymentDone ? ("done" as const) : ("locked" as const),
    },
  ];

  return (
    <div className="relative rounded-xl border border-slate-200/90 bg-white shadow-[0_20px_50px_-15px_rgba(15,23,42,0.12)] overflow-hidden p-5 sm:p-8 lg:p-10">
      {/* Subtle MYST Architectural Hairline Grid & Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 50% 0%, rgba(26, 122, 60, 0.08), transparent 65%), radial-gradient(ellipse 50% 45% at 85% 95%, rgba(16, 185, 129, 0.07), transparent 60%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035] bg-[radial-gradient(#0f172a_1px,transparent_1px)] [background-size:22px_22px]"
      />

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center text-center space-y-6">
        {/* Top Live Vault Status Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/90 text-[#1a7a3c] text-xs font-extrabold tracking-wide uppercase shadow-2xs">
          <span className="w-2 h-2 rounded-full bg-[#1a7a3c] animate-pulse" />
          <span>
            Vault Locked • {completedStepsCount} of 3 Unlock Steps Completed ({unlockProgressPercent}%)
          </span>
        </div>

        {/* Speech Bubble */}
        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          className="relative max-w-xl bg-slate-950 text-white rounded-xl px-5 py-3.5 shadow-lg border border-slate-800"
        >
          <p className="text-xs sm:text-sm font-semibold leading-relaxed">
            &ldquo;{speechMessage}&rdquo;
          </p>
          <span
            aria-hidden="true"
            className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rotate-45 bg-slate-950 border-r border-b border-slate-800"
          />
        </motion.div>

        {/* Centerpiece Animation Stage: Jumping Plush Teddy Bear + Key Beam + Interactive Bank Vault Lock */}
        <div className="relative w-full max-w-xl rounded-xl border border-emerald-100 bg-gradient-to-b from-[#f8fcf9] to-[#eef8f1] p-5 sm:p-7 shadow-inner overflow-hidden">
          {/* Scanning light sweep across vault stage */}
          <motion.div
            aria-hidden="true"
            animate={{ x: ["-120%", "220%"] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut", repeatDelay: 1 }}
            className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-emerald-300/15 to-transparent -skew-x-12"
          />

          <div className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10">
            {/* LEFT: Plush 3D-Shaded Jumping Teddy Bear holding Unlock Key */}
            <div className="relative flex flex-col items-center">
              {/* Soft rotating dotted orbit behind teddy */}
              <motion.div
                aria-hidden="true"
                animate={{ rotate: 360 }}
                transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 m-auto w-44 h-44 rounded-full border border-dashed border-emerald-400/50 pointer-events-none"
              />

              <motion.button
                type="button"
                onClick={onUnlockAction}
                aria-label="Unlock MYST Lenders"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                animate={{
                  y: [0, -16, 0, -7, 0],
                  scaleY: [0.97, 1.04, 0.95, 1.02, 1],
                  scaleX: [1.03, 0.97, 1.04, 0.98, 1],
                }}
                transition={{
                  duration: 2.1,
                  repeat: Infinity,
                  repeatDelay: 0.35,
                  ease: "easeInOut",
                }}
                className="relative z-10 cursor-pointer focus:outline-none"
                title="Click to continue unlock steps"
              >
                <svg
                  width="166"
                  height="172"
                  viewBox="0 0 200 206"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <radialGradient id="teddyFurGrad" cx="42%" cy="32%" r="68%">
                      <stop offset="0%" stopColor="#DDA166" />
                      <stop offset="60%" stopColor="#BC773B" />
                      <stop offset="100%" stopColor="#8F5322" />
                    </radialGradient>
                    <radialGradient id="teddyBellyGrad" cx="50%" cy="35%" r="65%">
                      <stop offset="0%" stopColor="#FFF5E8" />
                      <stop offset="100%" stopColor="#F3D6B4" />
                    </radialGradient>
                    <linearGradient id="mystCollarGrad" x1="65" y1="106" x2="135" y2="118" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#229C4D" />
                      <stop offset="100%" stopColor="#145E2E" />
                    </linearGradient>
                    <linearGradient id="goldKeyGrad" x1="146" y1="74" x2="184" y2="112" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#FDE047" />
                      <stop offset="55%" stopColor="#F59E0B" />
                      <stop offset="100%" stopColor="#B45309" />
                    </linearGradient>
                  </defs>

                  {/* Rounded Ears with soft plush depth */}
                  <circle cx="58" cy="44" r="22" fill="url(#teddyFurGrad)" />
                  <circle cx="58" cy="44" r="12.5" fill="url(#teddyBellyGrad)" />
                  <circle cx="142" cy="44" r="22" fill="url(#teddyFurGrad)" />
                  <circle cx="142" cy="44" r="12.5" fill="url(#teddyBellyGrad)" />

                  {/* Chubby Plush Body */}
                  <ellipse cx="100" cy="136" rx="48" ry="45" fill="url(#teddyFurGrad)" />
                  <ellipse cx="100" cy="138" rx="30" ry="29" fill="url(#teddyBellyGrad)" />

                  {/* MYST Green Vest Ribbon & M Badge */}
                  <path
                    d="M66 106C80 114 120 114 134 106"
                    stroke="url(#mystCollarGrad)"
                    strokeWidth="9"
                    strokeLinecap="round"
                  />
                  <circle cx="100" cy="116" r="11" fill="#1A7A3C" stroke="#FFFFFF" strokeWidth="2.2" />
                  <path
                    d="M95 120V112L100 116.5L105 112V120"
                    stroke="#FFFFFF"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {/* Left Waving Paw */}
                  <motion.g
                    style={{ originX: "60px", originY: "118px" }}
                    animate={{ rotate: [0, -14, 5, -10, 0] }}
                    transition={{ duration: 2.1, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <ellipse
                      cx="44"
                      cy="112"
                      rx="15"
                      ry="24"
                      transform="rotate(34 44 112)"
                      fill="url(#teddyFurGrad)"
                    />
                    <ellipse
                      cx="35"
                      cy="99"
                      rx="8.5"
                      ry="9.5"
                      transform="rotate(34 35 99)"
                      fill="url(#teddyBellyGrad)"
                    />
                  </motion.g>

                  {/* Right Paw Reaching Out with Animated Golden Key */}
                  <motion.g
                    style={{ originX: "140px", originY: "118px" }}
                    animate={
                      otpDone
                        ? { rotate: [-4, 12, -4], x: [0, 4, 0] }
                        : { rotate: [-6, 4, -6] }
                    }
                    transition={{ duration: 1.7, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <ellipse
                      cx="154"
                      cy="118"
                      rx="15"
                      ry="24"
                      transform="rotate(-38 154 118)"
                      fill="url(#teddyFurGrad)"
                    />
                    <ellipse
                      cx="164"
                      cy="106"
                      rx="8.5"
                      ry="9.5"
                      transform="rotate(-38 164 106)"
                      fill="url(#teddyBellyGrad)"
                    />

                    {/* Shining Golden Unlock Key held toward Vault */}
                    <circle cx="168" cy="87" r="11" fill="url(#goldKeyGrad)" stroke="#78350F" strokeWidth="1.5" />
                    <circle cx="168" cy="87" r="4.5" fill="#FEF3C7" />
                    <rect x="177" y="84.5" width="16" height="5" rx="2.5" fill="url(#goldKeyGrad)" stroke="#78350F" strokeWidth="1.2" />
                    <rect x="184" y="89" width="3" height="5" rx="1" fill="#F59E0B" />
                    <rect x="189" y="89" width="3" height="6" rx="1" fill="#F59E0B" />
                  </motion.g>

                  {/* Plush Feet with Cream Paw Pads */}
                  <ellipse cx="72" cy="179" rx="19" ry="14" fill="url(#teddyFurGrad)" />
                  <ellipse cx="72" cy="180" rx="11.5" ry="8" fill="url(#teddyBellyGrad)" />
                  <ellipse cx="128" cy="179" rx="19" ry="14" fill="url(#teddyFurGrad)" />
                  <ellipse cx="128" cy="180" rx="11.5" ry="8" fill="url(#teddyBellyGrad)" />

                  {/* Cute Round Teddy Head */}
                  <circle cx="100" cy="72" r="41" fill="url(#teddyFurGrad)" />
                  {/* Eyebrows */}
                  <path d="M77 54C80 51.5 85 51.5 88 53.5" stroke="#5A3214" strokeWidth="2.4" strokeLinecap="round" />
                  <path d="M112 53.5C115 51.5 120 51.5 123 54" stroke="#5A3214" strokeWidth="2.4" strokeLinecap="round" />
                  {/* Cream Muzzle */}
                  <ellipse cx="100" cy="83" rx="20" ry="15" fill="url(#teddyBellyGrad)" />
                  {/* Rosy Cheeks */}
                  <ellipse cx="71" cy="79" rx="7" ry="4.5" fill="#F29B9B" opacity="0.7" />
                  <ellipse cx="129" cy="79" rx="7" ry="4.5" fill="#F29B9B" opacity="0.7" />
                  {/* Glossy Eyes */}
                  <circle cx="82" cy="64" r="5.5" fill="#1D1612" />
                  <circle cx="84" cy="62" r="2" fill="#FFFFFF" />
                  <circle cx="80.5" cy="65.5" r="0.9" fill="#FFFFFF" opacity="0.7" />
                  <circle cx="118" cy="64" r="5.5" fill="#1D1612" />
                  <circle cx="120" cy="62" r="2" fill="#FFFFFF" />
                  <circle cx="116.5" cy="65.5" r="0.9" fill="#FFFFFF" opacity="0.7" />
                  {/* Nose & Smile */}
                  <ellipse cx="100" cy="76.5" rx="6.8" ry="4.8" fill="#3B2314" />
                  <ellipse cx="98.3" cy="75.3" rx="2" ry="1.1" fill="#8C6248" />
                  <path d="M100 81.3V84.5" stroke="#3B2314" strokeWidth="2.2" strokeLinecap="round" />
                  <path
                    d="M91 84.5C94 88.5 97.5 88.5 100 85.5C102.5 88.5 106 88.5 109 84.5"
                    stroke="#3B2314"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </motion.button>

              {/* Synced Jump Contact Shadow */}
              <motion.div
                aria-hidden="true"
                animate={{
                  scaleX: [1.08, 0.72, 1.08, 0.85, 1.08],
                  opacity: [0.22, 0.09, 0.22, 0.14, 0.22],
                }}
                transition={{
                  duration: 2.1,
                  repeat: Infinity,
                  repeatDelay: 0.35,
                  ease: "easeInOut",
                }}
                className="w-28 h-3.5 -mt-2.5 rounded-full bg-slate-900/25 blur-[2px]"
              />
            </div>

            {/* Animated Key-to-Vault Connector Pulse (Desktop) */}
            <div className="hidden sm:flex flex-col items-center gap-1.5" aria-hidden="true">
              <div className="relative w-16 h-1.5 rounded-full bg-emerald-200/80 overflow-hidden">
                <motion.div
                  animate={{ x: ["-100%", "150%"] }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
                  className="w-1/2 h-full rounded-full bg-gradient-to-r from-[#1a7a3c] via-amber-400 to-[#1a7a3c]"
                />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#1a7a3c]">
                {otpDone && profileDone ? "Ready" : otpDone ? "42%" : "Locked"}
              </span>
            </div>

            {/* RIGHT: MYST Bank Vault Padlock Card */}
            <motion.div
              onClick={onUnlockAction}
              whileHover={{ y: -3 }}
              className="relative cursor-pointer rounded-xl bg-white border border-emerald-200/90 p-5 shadow-md w-full max-w-[230px] flex flex-col items-center gap-3"
            >
              {/* Animated Shackle / Lock Icon with Progress Ring */}
              <div className="relative w-16 h-16 flex items-center justify-center">
                <motion.div
                  animate={{ scale: [1, 1.16, 1], opacity: [0.35, 0.75, 0.35] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className={`absolute inset-0 rounded-full ${
                    otpDone && profileDone ? "bg-amber-300/40" : "bg-emerald-300/35"
                  }`}
                />
                <div className="relative w-13 h-13 rounded-xl bg-gradient-to-br from-[#1a7a3c] to-[#145e2e] text-white flex items-center justify-center shadow-md">
                  {otpDone && profileDone ? (
                    <motion.div
                      animate={{ rotate: [-6, 8, -6] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                    >
                      <Unlock size={24} className="text-amber-300" />
                    </motion.div>
                  ) : (
                    <Lock size={24} className="text-white" />
                  )}
                </div>
              </div>

              <div className="space-y-0.5 text-center">
                <p className="text-xs font-extrabold text-slate-950">
                  38+ RBI Lender Vault
                </p>
                <p className="text-[11px] font-semibold text-[#1a7a3c]">
                  {otpDone && profileDone
                    ? "Key Ready — Pay ₹99 to Open"
                    : otpDone
                      ? "Step 1 Verified • Fill Details"
                      : "Locked Until Verification"}
                </p>
              </div>

              {/* Vault Progress Bar */}
              <div className="w-full space-y-1">
                <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden border border-slate-200/70">
                  <motion.div
                    initial={{ width: "12%" }}
                    animate={{ width: `${unlockProgressPercent}%` }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="h-full rounded-full bg-gradient-to-r from-[#1a7a3c] to-emerald-500"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Heading (H2 under SubpageHeader H1) */}
        <div className="space-y-2 max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
            Complete Process to Unlock All 38+ Banks &amp; Rates
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
            Follow MYST Money&apos;s automated 5-stage unlock workflow below. Zero bank names, interest rates, or portal links appear until verification and payment finish.
          </p>
        </div>

        {/* Step-by-Step Animated Process Pipeline (Login -> Details -> Matching -> Pay ₹99 -> Open Lenders) */}
        <div className="relative w-full">
          {/* Desktop Animated Flow Beam Behind Cards */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-8 left-10 right-10 h-1 bg-slate-100 rounded-full overflow-hidden"
          >
            <motion.div
              animate={{ x: ["-40%", "140%"] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "linear" }}
              className="w-1/3 h-full bg-gradient-to-r from-transparent via-[#1a7a3c] to-transparent"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 relative z-10 text-left">
            {pipelineStages.map((stage) => {
              const Icon = stage.icon;
              const isDone = stage.status === "done";
              const isActive = stage.status === "active";

              return (
                <motion.div
                  key={stage.id}
                  animate={isActive ? { y: [0, -3, 0] } : undefined}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className={`p-3.5 rounded-lg border transition-all flex flex-col justify-between gap-2.5 ${
                    isDone
                      ? "bg-emerald-50/90 border-emerald-300 shadow-2xs"
                      : isActive
                        ? "bg-white border-[#1a7a3c] ring-2 ring-emerald-100 shadow-md"
                        : "bg-slate-50/80 border-slate-200/90 opacity-85"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        isDone
                          ? "bg-[#1a7a3c] text-white"
                          : isActive
                            ? "bg-emerald-100 text-[#1a7a3c]"
                            : "bg-white border border-slate-200 text-slate-500"
                      }`}
                    >
                      {isDone ? <CheckCircle2 size={18} /> : <Icon size={17} />}
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${
                        isDone
                          ? "bg-emerald-100 text-[#1a7a3c]"
                          : isActive
                            ? "bg-amber-50 text-amber-700 border border-amber-200"
                            : "bg-slate-200/70 text-slate-600"
                      }`}
                    >
                      {isDone ? "Done" : isActive ? "Next" : stage.stepLabel}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xs font-extrabold text-slate-950">{stage.title}</h3>
                    <p className="text-[11px] text-slate-600 font-medium mt-0.5">
                      {stage.subtitle}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Primary Action CTA + Trust Footer */}
        <div className="space-y-3 pt-1">
          <button
            type="button"
            onClick={onUnlockAction}
            className="btn-shine group w-full sm:w-auto px-8 py-4 rounded-lg bg-gradient-to-r from-[#1a7a3c] via-[#1e8a44] to-[#156330] hover:from-[#156330] hover:to-[#0f4a24] text-white font-bold text-sm shadow-[0_6px_20px_rgba(26,122,60,0.35)] hover:shadow-[0_10px_26px_rgba(26,122,60,0.48)] ring-1 ring-white/20 transform hover:-translate-y-0.5 active:scale-95 transition-all inline-flex items-center justify-center gap-2.5 cursor-pointer"
          >
            <KeyRound size={17} className="text-amber-200 transition-transform group-hover:rotate-12" />
            <span>{ctaLabel}</span>
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </button>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-[11px] font-semibold text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck size={14} className="text-[#1a7a3c]" />
              100% RBI Regulated Partners
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Sparkles size={14} className="text-[#1a7a3c]" />
              Zero CIBIL Impact
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 size={14} className="text-[#1a7a3c]" />
              100% Refund Guarantee
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
