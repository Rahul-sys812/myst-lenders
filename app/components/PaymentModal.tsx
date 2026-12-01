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
  QrCode,
  Smartphone,
  Building2,
  Sparkles,
  Loader2,
  ArrowRight,
  BadgeCheck,
} from "lucide-react";
import { UserProfile } from "../types";

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  userProfile: Partial<UserProfile>;
  onPaymentSuccess: (paymentDetails: { paymentId: string; amount: number }) => void;
}

export default function PaymentModal({
  isOpen,
  onClose,
  userProfile,
  onPaymentSuccess,
}: PaymentModalProps) {
  const [paymentMethod, setPaymentMethod] = useState<"upi" | "card" | "netbanking">("upi");
  const [selectedUpiApp, setSelectedUpiApp] = useState("gpay");
  const [upiId, setUpiId] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [selectedBank, setSelectedBank] = useState("hdfc");
  const [errorMessage, setErrorMessage] = useState("");

  const loadRazorpayScript = useCallback((): Promise<boolean> => {
    return new Promise((resolve) => {
      if (typeof window === "undefined") return resolve(false);
      if ((window as any).Razorpay) return resolve(true);

      const existingScript = document.querySelector<HTMLScriptElement>(
        'script[src="https://checkout.razorpay.com/v1/checkout.js"]'
      );
      if (existingScript) {
        existingScript.addEventListener("load", () => resolve(Boolean((window as any).Razorpay)), {
          once: true,
        });
        existingScript.addEventListener("error", () => resolve(false), { once: true });
        return;
      }

      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.async = true;
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  }, []);

  useEffect(() => {
    if (isOpen) {
      void loadRazorpayScript();
    }
  }, [isOpen, loadRazorpayScript]);

  if (!isOpen) return null;

  const handlePayment = async () => {
    setIsProcessing(true);
    setErrorMessage("");

    try {
      const { postJsonWithNetlifyFallback } = await import("../../lib/apiClient");
      // 1. Create Razorpay order on backend (amount in paise: ₹99 = 9900 paise)
      const { ok, status, data: orderData } = await postJsonWithNetlifyFallback(
        "/api/payment/create-order",
        "/.netlify/functions/payment-create-order",
        {
          amount: 9900,
          currency: "INR",
          receipt: `rcpt_myst_${Date.now()}`,
          mobile: userProfile.mobile,
          name: userProfile.fullName,
        },
        "Payment service unavailable (404). Razorpay requires a server/serverless backend (deploy via Netlify CLI / Vercel, or set NEXT_PUBLIC_API_BASE_URL)."
      );

      const orderId = orderData?.order_id || orderData?.orderId;
      const checkoutKey = orderData?.key || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "";

      if (!ok || !orderData?.success || !orderId || !checkoutKey) {
        setErrorMessage(
          orderData?.message ||
            (status === 401
              ? "Razorpay authentication failed. Check server credentials."
              : "Failed to initiate Razorpay payment order. Please try again.")
        );
        setIsProcessing(false);
        return;
      }

      // 2. Load Razorpay Checkout script & open Standard Checkout Modal
      const isLoaded = await loadRazorpayScript();
      if (!isLoaded || !(window as any).Razorpay) {
        setErrorMessage("Failed to load Razorpay payment gateway. Please check internet connection.");
        setIsProcessing(false);
        return;
      }

      const options = {
        key: checkoutKey,
        amount: orderData.amount,
        currency: orderData.currency || "INR",
        name: "MYST Money",
        description: "Lender Assessment Fee - ₹99",
        image: "/logo-2.png",
        order_id: orderId,
        prefill: {
          name: userProfile.fullName || "",
          contact: userProfile.mobile || "",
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

      const razorpayInstance = new (window as any).Razorpay(options);
      razorpayInstance.on("payment.failed", function (response: any) {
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm animate-fade-in-up">
      <div className="relative w-full max-w-[460px] bg-white rounded-3xl shadow-2xl p-6 sm:p-7 border border-gray-100 overflow-hidden max-h-[92vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-gray-400 hover:text-gray-600 p-1.5 rounded-full hover:bg-gray-100 transition-colors z-10"
        >
          <X size={20} />
        </button>

        {/* Header: Clickable MYST Logo */}
        <div className="flex justify-center pb-2">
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

        {/* ✅ HEADER — Congratulations + Eligibility Banner */}
        <div className="text-center pb-1">
          {/* Celebration emoji row */}
          <div className="text-2xl mb-1 select-none">🎉🎊🎉</div>
          <h2 className="text-lg sm:text-xl font-black text-gray-900 tracking-tight leading-snug">
            Congratulations! You Are Eligible
          </h2>
          <div className="mt-2 inline-flex items-center gap-2 bg-green-50 border border-green-200 rounded-xl px-4 py-2">
            <span className="text-2xl select-none">🏦</span>
            <div className="text-left">
              <p className="text-[10px] text-gray-500 font-medium uppercase tracking-wide">Loan Eligibility</p>
              <p className="text-base font-black text-green-700 tracking-tight">Up to ₹1,50,000</p>
            </div>
          </div>
          <p className="text-xs text-gray-500 font-medium mt-2">
            Complete the last step to unlock your matched lenders
          </p>
        </div>

        {/* ✅ FEE CARD — Loan Upfront Fees + Disclaimer */}
        <div className="p-5 rounded-2xl bg-[#f4faf6] border border-green-200/90 text-center relative overflow-hidden">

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
            <div className="mt-3 p-2.5 rounded-xl bg-red-50 border border-red-200 text-center">
              <p className="text-xs font-semibold text-red-600">{errorMessage}</p>
            </div>
          )}

          {/* Pay Button inside Card */}
          <button
            type="button"
            onClick={handlePayment}
            disabled={isProcessing}
            className="w-full mt-4 py-3.5 px-4 rounded-xl text-white font-bold text-base shadow-md transition-all duration-200 hover:brightness-105 active:scale-95 flex items-center justify-center gap-2"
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

          {/* ✅ DISCLAIMER LINE — required by client */}
          <p className="mt-3 text-[10px] text-gray-400 leading-relaxed px-1">
            This fee is for lender assessment and to provide you a list of lenders matched to your profile. It does not guarantee loan approval.
          </p>
        </div>

        {/* Supported Payment Logos (Filter removed - authentic, colorful badges) */}
        <div className="pt-4 flex items-center justify-center gap-2.5 text-xs font-bold flex-wrap">
          {/* UPI */}
          <div className="flex items-center gap-1 bg-white px-2.5 py-1 rounded-lg border border-gray-200 shadow-xs">
            <span className="font-extrabold text-gray-900 tracking-tight text-xs">UPI</span>
            <span className="text-[#097939] font-black text-xs">❯</span>
          </div>

          {/* VISA */}
          <div className="flex items-center bg-white px-2.5 py-1 rounded-lg border border-gray-200 shadow-xs">
            <span className="font-black text-[#1a1f71] text-sm tracking-wider italic font-sans leading-none">VISA</span>
          </div>

          {/* RuPay */}
          <div className="flex items-center gap-0.5 bg-white px-2.5 py-1 rounded-lg border border-gray-200 shadow-xs">
            <span className="font-extrabold text-[#002d62] text-xs tracking-tight">RuPay</span>
            <span className="text-[#f37021] font-black text-xs">❯</span>
          </div>

          {/* Mastercard */}
          <div className="flex items-center bg-white px-2.5 py-1 rounded-lg border border-gray-200 shadow-xs">
            <div className="flex -space-x-1.5 items-center">
              <span className="w-3.5 h-3.5 rounded-full bg-[#eb001b] inline-block shadow-xs" />
              <span className="w-3.5 h-3.5 rounded-full bg-[#f79e1b] inline-block opacity-95 shadow-xs" />
            </div>
          </div>

          {/* NetBanking */}
          <div className="flex items-center gap-1 bg-white px-2.5 py-1 rounded-lg border border-gray-200 shadow-xs text-gray-800">
            <Building2 size={13} className="text-[#1a7a3c]" />
            <span className="text-[11px] font-bold">NetBanking</span>
          </div>
        </div>

        {/* 100% Secure Payments matching Image 08 */}
        <div className="pt-3 text-center">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-green-700 bg-green-50 px-3 py-1 rounded-full border border-green-200/60">
            <ShieldCheck size={14} className="text-green-600" />
            <span>100% Secure Payments</span>
          </div>
        </div>

        {/* Payment Methods Dropdown / Toggle for advanced options */}
        <div className="mt-4 pt-3 border-t border-gray-100">
          <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-2">
            Change Payment Method
          </label>

          {/* Method Tabs */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: "upi", label: "UPI", icon: Smartphone },
              { id: "card", label: "Cards", icon: CreditCard },
              { id: "netbanking", label: "NetBanking", icon: Building2 },
            ].map((m) => {
              const Icon = m.icon;
              const isSelected = paymentMethod === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setPaymentMethod(m.id as any)}
                  className={`flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl text-xs font-bold border-2 transition-all ${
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

          {/* UPI View */}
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
                    className={`p-2 rounded-xl border text-center text-xs font-semibold transition-all ${
                      selectedUpiApp === app.id
                        ? "border-[#1a7a3c] bg-green-50 text-[#1a7a3c] font-bold"
                        : "border-gray-200 hover:border-gray-300 text-gray-700"
                    }`}
                  >
                    {app.name}
                  </button>
                ))}
              </div>

              <div className="relative">
                <input
                  type="text"
                  placeholder="Enter your UPI ID (e.g. mobile@upi)..."
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs border border-gray-200 rounded-xl focus:border-green-600 focus:outline-none"
                />
              </div>
            </div>
          )}

          {/* Cards View */}
          {paymentMethod === "card" && (
            <div className="space-y-2.5 pt-2">
              <input
                type="text"
                placeholder="Enter 16-digit card number..."
                maxLength={19}
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs border border-gray-200 rounded-xl focus:border-green-600 focus:outline-none"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="MM / YY"
                  maxLength={5}
                  value={cardExpiry}
                  onChange={(e) => setCardExpiry(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs border border-gray-200 rounded-xl focus:border-green-600 focus:outline-none"
                />
                <input
                  type="password"
                  placeholder="CVV"
                  maxLength={3}
                  value={cardCvv}
                  onChange={(e) => setCardCvv(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs border border-gray-200 rounded-xl focus:border-green-600 focus:outline-none"
                />
              </div>
            </div>
          )}

          {/* NetBanking View */}
          {paymentMethod === "netbanking" && (
            <div className="space-y-2 pt-2">
              <div className="grid grid-cols-2 gap-2">
                {["HDFC Bank", "ICICI Bank", "SBI", "Axis Bank", "Kotak Bank", "All Other Banks"].map(
                  (bank) => (
                    <button
                      key={bank}
                      type="button"
                      onClick={() => setSelectedBank(bank)}
                      className={`p-2 rounded-xl border text-xs text-center font-medium transition-all ${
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

        {/* Pay Button — bottom (after payment method selection) */}
        <button
          type="button"
          onClick={handlePayment}
          disabled={isProcessing}
          className="btn-shine group relative w-full mt-5 py-4 px-4 rounded-xl text-white font-bold text-base bg-gradient-to-r from-[#1a7a3c] via-[#1e8a44] to-[#156330] hover:from-[#156330] hover:via-[#1a7a3c] hover:to-[#0f4a24] shadow-[0_4px_18px_rgba(26,122,60,0.45)] hover:shadow-[0_6px_26px_rgba(26,122,60,0.65)] ring-1 ring-white/20 hover:ring-white/35 transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed overflow-hidden"
        >
          {isProcessing ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              Matching Your Lenders...
            </>
          ) : (
            <>
              <Lock size={16} className="transition-transform group-hover:scale-110" />
              <span>Pay ₹99 & Get My Lender List</span>
            </>
          )}
        </button>

        {/* Security & Money-Back Notice */}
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

        {/* Legal Disclaimer footer links */}
        <div className="mt-2.5 pt-2 border-t border-gray-50 flex items-center justify-center gap-3 text-[10px] text-gray-400">
          <Link href="/privacy-policy" target="_blank" className="hover:text-gray-600 transition-colors">
            Privacy Policy
          </Link>
          <span>•</span>
          <Link href="/terms" target="_blank" className="hover:text-gray-600 transition-colors">
            Terms & Conditions
          </Link>
          <span>•</span>
          <Link href="/grievance" target="_blank" className="hover:text-gray-600 transition-colors">
            Grievance
          </Link>
        </div>

      </div>
    </div>
  );
}
