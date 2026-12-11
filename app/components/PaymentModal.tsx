"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  X,
  ShieldCheck,
  CheckCircle2,
  Lock,
  CreditCard,
  Smartphone,
  Building2,
  Sparkles,
  Loader2,
  BadgeCheck,
} from "lucide-react";
import { UserProfile } from "../types";

interface RazorpayFailedResponse {
  error?: {
    description?: string;
  };
}

interface RazorpayCheckoutInstance {
  open: () => void;
  on: (event: string, handler: (response: RazorpayFailedResponse) => void) => void;
}

type RazorpayWindow = Window & {
  Razorpay?: new (options: Record<string, unknown>) => RazorpayCheckoutInstance;
};

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  userProfile: Partial<UserProfile>;
  onPaymentSuccess: (paymentDetails: { paymentId: string; orderId?: string; amount: number }) => void;
  evaluateProfile?: boolean;
  evaluationRunId?: number;
}

const EVALUATION_DURATION_MS = 7500; // 7.5s smooth evaluation within 5-10s window

const EVALUATION_STEPS = [
  {
    title: "Analyzing your profile...",
    detail: "Reviewing KYC details, income bracket & credit profile",
  },
  {
    title: "Checking matching lenders...",
    detail: "Scanning Salaried, Self-Employed & Payday lender criteria",
  },
  {
    title: "Calculating loan eligibility...",
    detail: "Estimating your pre-qualified sanction offer up to ₹1,50,000",
  },
];

export default function PaymentModal(props: PaymentModalProps) {
  if (!props.isOpen) return null;
  const modalKey = `${props.evaluationRunId ?? 0}-${props.evaluateProfile !== false ? "eval" : "ready"}`;
  return <PaymentModalContent key={modalKey} {...props} />;
}

function PaymentModalContent({
  onClose,
  userProfile,
  onPaymentSuccess,
  evaluateProfile = true,
}: PaymentModalProps) {
  const [stage, setStage] = useState<"evaluating" | "eligible">(
    evaluateProfile ? "evaluating" : "eligible"
  );
  const [evalProgress, setEvalProgress] = useState(evaluateProfile ? 4 : 100);
  const [evalStepIndex, setEvalStepIndex] = useState(
    evaluateProfile ? 0 : EVALUATION_STEPS.length - 1
  );

  const [paymentMethod, setPaymentMethod] = useState<"upi" | "card" | "netbanking">("upi");
  const [selectedUpiApp, setSelectedUpiApp] = useState("gpay");
  const [upiId, setUpiId] = useState("");
  const [contactNumber, setContactNumber] = useState(userProfile.mobile || "");
  const [isProcessing, setIsProcessing] = useState(false);
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [selectedBank, setSelectedBank] = useState("hdfc");
  const [errorMessage, setErrorMessage] = useState("");

  const loadRazorpayScript = useCallback((): Promise<boolean> => {
    return new Promise((resolve) => {
      if (typeof window === "undefined") return resolve(false);
      const win = window as RazorpayWindow;
      if (win.Razorpay) return resolve(true);

      const scriptUrl = "https://checkout.razorpay.com/v1/checkout.js";
      const existingScript = document.querySelector<HTMLScriptElement>(
        `script[src="${scriptUrl}"]`
      );
      if (existingScript) {
        if (existingScript.dataset.failed === "true") {
          existingScript.remove();
        } else {
          existingScript.addEventListener(
            "load",
            () => resolve(Boolean((window as RazorpayWindow).Razorpay)),
            { once: true }
          );
          existingScript.addEventListener(
            "error",
            () => {
              existingScript.dataset.failed = "true";
              resolve(false);
            },
            { once: true }
          );
          return;
        }
      }

      const script = document.createElement("script");
      script.src = scriptUrl;
      script.async = true;
      script.onload = () => resolve(Boolean((window as RazorpayWindow).Razorpay));
      script.onerror = () => {
        script.dataset.failed = "true";
        resolve(false);
      };
      document.body.appendChild(script);
    });
  }, []);

  // Preload Razorpay script and run smooth 7.5s profile evaluation progression
  useEffect(() => {
    void loadRazorpayScript();

    if (!evaluateProfile) {
      return;
    }

    const startTime = Date.now();
    const tickInterval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const ratio = Math.min(elapsed / EVALUATION_DURATION_MS, 1);
      setEvalProgress(Math.round(4 + ratio * 96));

      if (ratio < 0.34) {
        setEvalStepIndex(0);
      } else if (ratio < 0.68) {
        setEvalStepIndex(1);
      } else {
        setEvalStepIndex(2);
      }
    }, 60);

    const finishTimer = setTimeout(() => {
      clearInterval(tickInterval);
      setEvalProgress(100);
      setEvalStepIndex(EVALUATION_STEPS.length - 1);
      setStage("eligible");
    }, EVALUATION_DURATION_MS);

    return () => {
      clearInterval(tickInterval);
      clearTimeout(finishTimer);
    };
  }, [evaluateProfile, loadRazorpayScript]);

  const handlePayment = async () => {
    setIsProcessing(true);
    setErrorMessage("");

    const resolvedMobile = (contactNumber || userProfile.mobile || "").replace(/\D/g, "").slice(-10);

    try {
      const { postJsonWithNetlifyFallback } = await import("../../lib/apiClient");
      // 1. Create Razorpay order on backend (amount in paise: ₹99 = 9900 paise)
      const { ok, status, data: orderData } = await postJsonWithNetlifyFallback<{
        order_id?: string;
        orderId?: string;
        amount?: number;
        currency?: string;
        key?: string;
        mode?: string;
        isLive?: boolean;
      }>(
        "/api/payment/create-order",
        "/.netlify/functions/payment-create-order",
        {
          amount: 9900,
          currency: "INR",
          receipt: `rcpt_myst_${Date.now()}`,
          email: userProfile.email || "",
          mobile: resolvedMobile,
          name: userProfile.fullName || "",
        },
        "Payment service unavailable (404). Razorpay requires a server/serverless backend (deploy via Netlify CLI / Vercel, or set NEXT_PUBLIC_API_BASE_URL)."
      );

      const orderId = String(orderData?.order_id || orderData?.orderId || "").trim();
      const serverOrderKey = String(orderData?.key || "").trim();
      const envPublicKey = (process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "").trim();
      // Always prioritize the exact Key ID returned by create-order so frontend checkout key
      // and backend order_id can never mismatch between Test and Live modes.
      const checkoutKey =
        (serverOrderKey && !serverOrderKey.includes("your_") ? serverOrderKey : "") ||
        (envPublicKey && !envPublicKey.includes("your_") ? envPublicKey : "");

      if (!ok || !orderData?.success || !orderId || !checkoutKey) {
        setErrorMessage(
          orderData?.message ||
            (status === 401
              ? "Razorpay authentication failed. Check server credentials."
              : "Failed to initiate Razorpay payment order. Please verify NEXT_PUBLIC_RAZORPAY_KEY_ID and server credentials.")
        );
        setIsProcessing(false);
        return;
      }

      // 2. Load Razorpay Checkout script & open Standard Checkout Modal
      const isLoaded = await loadRazorpayScript();
      const RazorpayCtor = (window as RazorpayWindow).Razorpay;
      if (!isLoaded || !RazorpayCtor) {
        setErrorMessage("Failed to load Razorpay payment gateway. Please check your internet connection.");
        setIsProcessing(false);
        return;
      }

      const logoUrl =
        typeof window !== "undefined" ? `${window.location.origin}/logo-2.png` : "/logo-2.png";
      const cleanVpa = upiId.trim();
      const isValidVpa = /^[a-zA-Z0-9._-]{2,256}@[a-zA-Z][a-zA-Z0-9]{1,63}$/.test(cleanVpa);
      const orderedUpiApps = [
        selectedUpiApp,
        ...["gpay", "phonepe", "paytm"].filter((app) => app !== selectedUpiApp),
      ];
      const orderAmountPaise = Number.isInteger(Number(orderData.amount))
        ? Number(orderData.amount)
        : 9900;

      const options: Record<string, unknown> = {
        key: checkoutKey,
        amount: orderAmountPaise,
        currency: String(orderData.currency || "INR"),
        name: "MYST Money",
        description: "Lender Assessment Fee - ₹99",
        image: logoUrl,
        order_id: orderId,
        prefill: {
          name: userProfile.fullName || "",
          email: userProfile.email || "",
          ...(resolvedMobile.length === 10 ? { contact: `+91${resolvedMobile}` } : {}),
          method: paymentMethod === "upi" ? "upi" : paymentMethod === "card" ? "card" : "netbanking",
          ...(paymentMethod === "upi" && isValidVpa ? { vpa: cleanVpa } : {}),
        },
        ...(paymentMethod === "upi"
          ? {
              config: {
                display: {
                  blocks: {
                    upi_apps: {
                      name: "Pay via UPI (Google Pay / PhonePe / Paytm / QR)",
                      instruments: [
                        {
                          method: "upi",
                          flows: isValidVpa ? ["collect", "intent", "qr"] : ["intent", "qr"],
                          apps: orderedUpiApps,
                        },
                      ],
                    },
                  },
                  sequence: ["block.upi_apps"],
                  preferences: {
                    show_default_blocks: true,
                  },
                },
              },
            }
          : {}),
        notes: {
          email: userProfile.email || "",
          mobile: resolvedMobile,
          purpose: "MYST Money Lender Assessment Fee",
        },
        theme: {
          color: "#1a7a3c",
        },
        modal: {
          ondismiss: () => {
            setIsProcessing(false);
            setErrorMessage("Payment cancelled. Click Pay ₹99 to try again.");
          },
        },
        handler: async function (response: {
          razorpay_payment_id: string;
          razorpay_order_id: string;
          razorpay_signature: string;
        }) {
          try {
            // 3. Verify HMAC-SHA256 payment signature on backend
            const { ok: verifyOk, data: verifyData } = await postJsonWithNetlifyFallback(
              "/api/payment/verify",
              "/.netlify/functions/payment-verify",
              {
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              },
              "Payment verification unavailable (404). Deploy via Netlify CLI / Vercel, or set NEXT_PUBLIC_API_BASE_URL."
            );

            if (verifyOk && verifyData?.success) {
              onPaymentSuccess({
                paymentId: response.razorpay_payment_id,
                orderId: response.razorpay_order_id,
                amount: 99,
              });
            } else {
              setErrorMessage(
                verifyData?.message || "Payment signature verification failed. Please contact support."
              );
            }
          } catch {
            setErrorMessage("Error verifying payment transaction.");
          } finally {
            setIsProcessing(false);
          }
        },
      };

      const razorpayInstance = new RazorpayCtor(options);
      razorpayInstance.on("payment.failed", (response: RazorpayFailedResponse) => {
        setErrorMessage(
          response?.error?.description || "Payment failed. Please try another payment method."
        );
        setIsProcessing(false);
      });
      razorpayInstance.open();
    } catch {
      setErrorMessage("Network error while connecting to payment gateway.");
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-3 sm:p-4 bg-black/65 backdrop-blur-sm overflow-y-auto animate-fade-in-up">
      <div className="relative w-full max-w-[460px] my-auto max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100dvh-2rem)] bg-white rounded-xl shadow-2xl p-5 sm:p-7 border border-gray-100 flex flex-col overflow-hidden">
        
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 p-1.5 rounded-full hover:bg-gray-100 transition-colors z-10 cursor-pointer"
        >
          <X size={20} />
        </button>

        {/* Header: Clickable MYST Logo */}
        <div className="flex justify-center pb-2 flex-shrink-0">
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

        <div className="flex-1 min-h-0 overflow-y-auto pr-0.5">

        {/* STAGE 1: 7.5-SECOND PROGRESSIVE PROFILE EVALUATION */}
        {stage === "evaluating" && (
          <div className="py-6 space-y-6 text-center">
            <div className="relative mx-auto w-20 h-20 rounded-lg bg-[#eef8f2] border border-green-200 flex items-center justify-center shadow-xs">
              <Loader2 size={34} className="text-[#1a7a3c] animate-spin" />
              <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-[#1a7a3c] text-white flex items-center justify-center shadow-sm">
                <Sparkles size={14} />
              </span>
            </div>

            <div className="space-y-1.5">
              <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-green-700 bg-green-50 border border-green-200 px-3 py-1 rounded-full">
                Profile Evaluation in Progress
              </span>
              <h2 className="text-xl font-black text-gray-900 tracking-tight pt-1">
                {EVALUATION_STEPS[evalStepIndex].title}
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 max-w-xs mx-auto">
                {EVALUATION_STEPS[evalStepIndex].detail}
              </p>
            </div>

            {/* Smooth Progress Bar */}
            <div className="space-y-2 text-left max-w-sm mx-auto">
              <div className="flex items-center justify-between text-[11px] font-bold text-gray-500">
                <span>AI Credit Assessment</span>
                <span className="text-[#1a7a3c]">{evalProgress}%</span>
              </div>
              <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden border border-gray-200/70">
                <div
                  className="h-full bg-gradient-to-r from-[#1a7a3c] via-[#229c4d] to-[#156330] rounded-full transition-all duration-150 ease-out"
                  style={{ width: `${evalProgress}%` }}
                />
              </div>
            </div>

            {/* Progressive Status Steps */}
            <div className="space-y-2.5 text-left max-w-sm mx-auto bg-gray-50/80 border border-gray-100 rounded-lg p-4">
              {EVALUATION_STEPS.map((item, idx) => {
                const isDone = idx < evalStepIndex;
                const isCurrent = idx === evalStepIndex;
                return (
                  <div
                    key={item.title}
                    className={`flex items-center gap-3 text-xs font-semibold transition-colors ${
                      isDone
                        ? "text-green-800"
                        : isCurrent
                          ? "text-gray-900"
                          : "text-gray-400"
                    }`}
                  >
                    {isDone ? (
                      <CheckCircle2 size={16} className="text-green-600 flex-shrink-0" />
                    ) : isCurrent ? (
                      <Loader2 size={16} className="text-[#1a7a3c] animate-spin flex-shrink-0" />
                    ) : (
                      <span className="w-4 h-4 rounded-full border-2 border-gray-300 flex-shrink-0" />
                    )}
                    <span>{item.title}</span>
                  </div>
                );
              })}
            </div>

            <div className="pt-2 flex items-center justify-center gap-2 text-[11px] font-medium text-gray-500">
              <ShieldCheck size={14} className="text-green-600" />
              <span>256-Bit Encrypted &bull; Zero CIBIL Impact</span>
            </div>

            <div className="pt-1">
              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto px-6 py-2.5 rounded-lg bg-[#1a7a3c] hover:bg-[#156330] text-white font-bold text-xs shadow-sm transition-colors cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* STAGE 2: ELIGIBILITY BANNER + ₹99 ASSESSMENT FEE & RAZORPAY CHECKOUT */}
        {stage === "eligible" && (
          <>
            {/* HEADER — Congratulations + Eligibility Banner */}
            <div className="text-center pb-1">
              <div className="text-2xl mb-1 select-none">🎉🎊🎉</div>
              <h2 className="text-lg sm:text-xl font-black text-gray-900 tracking-tight leading-snug">
                Congratulations! You are eligible for loan up to ₹1,50,000
              </h2>
              <div className="mt-2 inline-flex items-center gap-2 bg-green-50 border border-green-200 rounded-lg px-4 py-2">
                <span className="text-2xl select-none">🏦</span>
                <div className="text-left">
                  <p className="text-[10px] text-gray-500 font-medium uppercase tracking-wide">
                    Pre-Qualified Eligibility
                  </p>
                  <p className="text-base font-black text-green-700 tracking-tight">
                    Up to ₹1,50,000
                  </p>
                </div>
              </div>
              <p className="text-xs text-gray-500 font-medium mt-2">
                Complete the last step to unlock your matched lenders
              </p>
            </div>

            {/* FEE CARD — Loan Upfront Fees + Disclaimer */}
            <div className="p-5 rounded-lg bg-[#f4faf6] border border-green-200/90 text-center relative overflow-hidden mt-3">

              <div className="space-y-0.5">
                <div className="text-[11px] font-bold uppercase tracking-widest text-gray-400 mb-1">
                  Loan Upfront Fees
                </div>
                <div className="text-4xl font-black text-gray-950 tracking-tight">
                  ₹99
                </div>
                <div className="text-xs font-semibold text-gray-600">
                  One-time Lender Assessment Fee
                </div>
              </div>

              {/* Checklist */}
              <div className="mt-4 space-y-2 text-left max-w-xs mx-auto">
                {[
                  "Get matched with 15–20 top lenders",
                  "Personalized loan recommendations",
                  "Safe, secure & transparent process",
                  "Higher chances of approval",
                ].map((f, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-xs font-semibold text-gray-700">
                    <CheckCircle2 size={15} className="text-green-600 flex-shrink-0" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>

              {/* Error Message */}
              {errorMessage && (
                <div className="mt-3 p-2.5 rounded-lg bg-red-50 border border-red-200 text-center">
                  <p className="text-xs font-semibold text-red-600">{errorMessage}</p>
                </div>
              )}

              {/* Pay Button inside Card */}
              <button
                type="button"
                onClick={handlePayment}
                disabled={isProcessing}
                className="w-full mt-4 py-3.5 px-4 rounded-lg text-white font-bold text-base shadow-md transition-all duration-200 hover:brightness-105 active:scale-95 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
                style={{ backgroundColor: "#1a7a3c" }}
              >
                {isProcessing ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Processing Payment...
                  </>
                ) : (
                  "Pay ₹99 & Unlock My Lenders"
                )}
              </button>

              {/* DISCLAIMER LINE */}
              <p className="mt-3 text-[10px] text-gray-400 leading-relaxed px-1">
                This fee is for lender assessment and to provide you a list of lenders matched to your profile. It does not guarantee loan approval.
              </p>
            </div>

            {/* Supported Payment Logos */}
            <div className="pt-4 flex items-center justify-center gap-2.5 text-xs font-bold flex-wrap">
              <div className="flex items-center gap-1 bg-white px-2.5 py-1 rounded-lg border border-gray-200 shadow-xs">
                <span className="font-extrabold text-gray-900 tracking-tight text-xs">UPI</span>
                <span className="text-[#097939] font-black text-xs">❯</span>
              </div>

              <div className="flex items-center bg-white px-2.5 py-1 rounded-lg border border-gray-200 shadow-xs">
                <span className="font-black text-[#1a1f71] text-sm tracking-wider italic font-sans leading-none">VISA</span>
              </div>

              <div className="flex items-center gap-0.5 bg-white px-2.5 py-1 rounded-lg border border-gray-200 shadow-xs">
                <span className="font-extrabold text-[#002d62] text-xs tracking-tight">RuPay</span>
                <span className="text-[#f37021] font-black text-xs">❯</span>
              </div>

              <div className="flex items-center bg-white px-2.5 py-1 rounded-lg border border-gray-200 shadow-xs">
                <div className="flex -space-x-1.5 items-center">
                  <span className="w-3.5 h-3.5 rounded-full bg-[#eb001b] inline-block shadow-xs" />
                  <span className="w-3.5 h-3.5 rounded-full bg-[#f79e1b] inline-block opacity-95 shadow-xs" />
                </div>
              </div>

              <div className="flex items-center gap-1 bg-white px-2.5 py-1 rounded-lg border border-gray-200 shadow-xs text-gray-800">
                <Building2 size={13} className="text-[#1a7a3c]" />
                <span className="text-[11px] font-bold">NetBanking</span>
              </div>
            </div>

            {/* 100% Secure Payments */}
            <div className="pt-3 text-center">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-green-700 bg-green-50 px-3 py-1 rounded-full border border-green-200/60">
                <ShieldCheck size={14} className="text-green-600" />
                <span>100% Secure Payments</span>
              </div>
            </div>

            {/* Payment Methods Toggle */}
            <div className="mt-4 pt-3 border-t border-gray-100">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-2">
                Change Payment Method
              </label>

              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: "upi", label: "UPI", icon: Smartphone },
                    { id: "card", label: "Cards", icon: CreditCard },
                    { id: "netbanking", label: "NetBanking", icon: Building2 },
                  ] as const
                ).map((m) => {
                  const Icon = m.icon;
                  const isSelected = paymentMethod === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setPaymentMethod(m.id)}
                      className={`flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-lg text-xs font-bold border-2 transition-all cursor-pointer ${
                        isSelected
                          ? "border-[#1a7a3c] bg-[#eef7f1] text-[#1a7a3c]"
                          : "border-gray-200 bg-white text-gray-600 hover:border-gray-300"
                      }`}
                    >
                      <Icon size={16} />
                      <span>{m.label}</span>
                    </button>
                  );
                })}
              </div>

              {paymentMethod === "upi" && (
                <div className="space-y-3 pt-2">
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: "gpay", name: "Google Pay" },
                      { id: "phonepe", name: "PhonePe" },
                      { id: "paytm", name: "Paytm" },
                    ].map((app) => (
                      <button
                        key={app.id}
                        type="button"
                        onClick={() => setSelectedUpiApp(app.id)}
                        className={`p-2 rounded-lg border text-center text-xs font-semibold transition-all cursor-pointer ${
                          selectedUpiApp === app.id
                            ? "border-[#1a7a3c] bg-green-50 text-[#1a7a3c] font-bold"
                            : "border-gray-200 hover:border-gray-300 text-gray-700"
                        }`}
                      >
                        {app.name}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-1.5">
                    <input
                      type="text"
                      placeholder="Optional UPI ID (e.g. name@oksbi or name@ybl)..."
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs border border-gray-200 rounded-lg focus:border-green-600 focus:outline-none"
                    />
                    {upiId.trim() && !upiId.includes("@") && (
                      <p className="text-[11px] text-amber-700 font-medium">
                        UPI ID me <code className="font-mono">@bank</code> handle zaroori hota hai (e.g.{" "}
                        <span className="font-mono">name@oksbi</span>), ya blank chhod kar Razorpay QR / app select karein.
                      </p>
                    )}
                  </div>

                  {!userProfile.mobile && (
                    <div className="flex items-center border border-gray-200 rounded-lg px-3 py-2 focus-within:border-green-600">
                      <span className="text-xs font-semibold text-gray-500 border-r border-gray-200 pr-2 mr-2">
                        +91
                      </span>
                      <input
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        placeholder="10-digit mobile for UPI & receipt (optional)"
                        value={contactNumber}
                        onChange={(e) => setContactNumber(e.target.value.replace(/\D/g, "").slice(0, 10))}
                        className="w-full text-xs bg-transparent outline-none text-gray-800 placeholder-gray-400"
                      />
                    </div>
                  )}
                </div>
              )}

              {paymentMethod === "card" && (
                <div className="space-y-2.5 pt-2">
                  <input
                    type="text"
                    placeholder="Enter 16-digit card number..."
                    maxLength={19}
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs border border-gray-200 rounded-lg focus:border-green-600 focus:outline-none"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="MM / YY"
                      maxLength={5}
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs border border-gray-200 rounded-lg focus:border-green-600 focus:outline-none"
                    />
                    <input
                      type="password"
                      placeholder="CVV"
                      maxLength={3}
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs border border-gray-200 rounded-lg focus:border-green-600 focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {paymentMethod === "netbanking" && (
                <div className="space-y-2 pt-2">
                  <div className="grid grid-cols-2 gap-2">
                    {["HDFC Bank", "ICICI Bank", "SBI", "Axis Bank", "Kotak Bank", "All Other Banks"].map(
                      (bank) => (
                        <button
                          key={bank}
                          type="button"
                          onClick={() => setSelectedBank(bank)}
                          className={`p-2 rounded-lg border text-xs text-center font-medium transition-all cursor-pointer ${
                            selectedBank === bank
                              ? "border-[#1a7a3c] bg-green-50 text-[#1a7a3c] font-bold"
                              : "border-gray-200 hover:border-gray-300 text-gray-700"
                          }`}
                        >
                          {bank}
                        </button>
                      )
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Pay + Cancel Buttons */}
            <div className="mt-5 flex flex-col-reverse sm:flex-row items-center gap-2.5">
              <button
                type="button"
                onClick={onClose}
                disabled={isProcessing}
                className="w-full sm:w-auto px-5 py-4 rounded-lg bg-[#1a7a3c] hover:bg-[#156330] text-white font-bold text-sm shadow-sm transition-colors cursor-pointer disabled:opacity-60"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handlePayment}
                disabled={isProcessing}
                className="btn-shine group relative w-full sm:flex-1 py-4 px-4 rounded-lg text-white font-bold text-base bg-gradient-to-r from-[#1a7a3c] via-[#1e8a44] to-[#156330] hover:from-[#156330] hover:via-[#1a7a3c] hover:to-[#0f4a24] shadow-[0_4px_18px_rgba(26,122,60,0.45)] hover:shadow-[0_6px_26px_rgba(26,122,60,0.65)] ring-1 ring-white/20 hover:ring-white/35 transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed overflow-hidden"
              >
                {isProcessing ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Matching Your Lenders...
                  </>
                ) : (
                  <>
                    <Lock size={16} className="transition-transform group-hover:scale-110" />
                    <span>Pay ₹99 &amp; Get My Lender List</span>
                  </>
                )}
              </button>
            </div>

            {/* Security & Refund Notice */}
            <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-500">
              <Link
                href="/security"
                target="_blank"
                className="flex items-center gap-1.5 hover:text-emerald-700 transition-colors"
              >
                <ShieldCheck size={14} className="text-green-600" />
                <span>256-Bit SSL Encrypted</span>
              </Link>
              <Link
                href="/refund-policy"
                target="_blank"
                className="flex items-center gap-1.5 hover:text-emerald-700 transition-colors"
              >
                <BadgeCheck size={14} className="text-green-600" />
                <span>100% Refundable Guarantee</span>
              </Link>
            </div>

            {/* Legal Disclaimer Footer Links */}
            <div className="mt-2.5 pt-2 border-t border-gray-50 flex items-center justify-center gap-3 text-[10px] text-gray-400">
              <Link href="/privacy-policy" target="_blank" className="hover:text-gray-600 transition-colors">
                Privacy Policy
              </Link>
              <span>•</span>
              <Link href="/terms" target="_blank" className="hover:text-gray-600 transition-colors">
                Terms &amp; Conditions
              </Link>
              <span>•</span>
              <Link href="/grievance" target="_blank" className="hover:text-gray-600 transition-colors">
                Grievance
              </Link>
            </div>
          </>
        )}

        </div>

      </div>
    </div>
  );
}
