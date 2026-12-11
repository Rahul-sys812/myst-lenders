"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import PageWrapper from "../components/PageWrapper";
import SubpageHeader from "../components/SubpageHeader";
import {
  LENDERS_DATABASE,
  LENDER_SECTIONS,
  normalizeLenderCategory,
} from "../data/lenders";
import { LENDERS_PAGE_FAQS } from "../data/faqs";
import {
  Search,
  ArrowRight,
  ExternalLink,
  Star,
  Lock,
  Unlock,
  ChevronDown,
  HelpCircle,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { getNextUnlockStep, hasVerifiedPayment, isOtpVerified, isProfileComplete } from "@/lib/accessControl";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { motion } from "framer-motion";
import AuthModal from "../components/AuthModal";
import ProfileModal from "../components/ProfileModal";
import PaymentModal from "../components/PaymentModal";
import TeddyLockGate from "../components/TeddyLockGate";
import { Lender, LenderCategory, UserProfile } from "../types";
import { ScrollReveal } from "../components/MotionPrimitives";

export default function LendersClient() {
  const {
    userProfile,
    hasOtpSession,
    isProfileCompleted,
    isLoggedIn,
    loginSuccess,
    completeProfile,
    completePayment,
    goToDashboard,
  } = useAuth();

  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState<"all" | LenderCategory>("all");
  const [liveLenders, setLiveLenders] = useState<Lender[]>([]);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const isUnlocked = Boolean(isLoggedIn);
  const nextStep = getNextUnlockStep(userProfile);

  useEffect(() => {
    if (!isUnlocked) {
      return;
    }
    async function loadLiveLenders() {
      if (isSupabaseConfigured()) {
        try {
          const { data, error } = await supabase
            .from("lenders")
            .select("*")
            .order("rating", { ascending: false });

          if (!error && Array.isArray(data) && data.length > 0) {
            setLiveLenders(
              data.map((row: Lender) => ({
                ...row,
                category: normalizeLenderCategory(row?.category, row?.id),
              }))
            );
          }
        } catch {
          // silently fallback to LENDERS_DATABASE
        }
      }
    }
    loadLiveLenders();
  }, [isUnlocked]);

  const lendersList = useMemo(
    () => (isUnlocked ? (liveLenders.length > 0 ? liveLenders : LENDERS_DATABASE) : []),
    [isUnlocked, liveLenders]
  );

  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [evaluateOnPaymentOpen, setEvaluateOnPaymentOpen] = useState(true);
  const [evaluationRunId, setEvaluationRunId] = useState(0);
  const initialEmail = "";

  const handleStartUnlock = () => {
    const step = getNextUnlockStep(userProfile);
    if (step === "unlocked") {
      goToDashboard();
      return;
    }
    if (step === "auth") {
      setIsAuthOpen(true);
      return;
    }
    if (step === "profile") {
      setIsProfileOpen(true);
      return;
    }
    setEvaluateOnPaymentOpen(false);
    setIsPaymentOpen(true);
  };

  const handleAuthSuccess = (verifiedEmail: string) => {
    loginSuccess(verifiedEmail);
    setIsAuthOpen(false);
    const updatedProfile: Partial<UserProfile> = {
      ...userProfile,
      email: (verifiedEmail || "").trim().toLowerCase(),
      isVerified: true,
    };
    const nextStep = getNextUnlockStep(updatedProfile);
    if (nextStep === "unlocked") {
      goToDashboard();
    } else if (nextStep === "payment") {
      setEvaluateOnPaymentOpen(true);
      setEvaluationRunId((prev) => prev + 1);
      setIsPaymentOpen(true);
    } else {
      setIsProfileOpen(true);
    }
  };

  const handleProfileComplete = (updatedDetails: Partial<UserProfile>) => {
    completeProfile(updatedDetails);
    setIsProfileOpen(false);
    const nextProfile: Partial<UserProfile> = { ...userProfile, ...updatedDetails };
    if (!isOtpVerified(nextProfile)) {
      setIsAuthOpen(true);
      return;
    }
    if (!isProfileComplete(nextProfile)) {
      setIsProfileOpen(true);
      return;
    }
    if (hasVerifiedPayment(nextProfile)) {
      goToDashboard();
      return;
    }
    setEvaluateOnPaymentOpen(true);
    setEvaluationRunId((prev) => prev + 1);
    setIsPaymentOpen(true);
  };

  const handlePaymentSuccess = ({
    paymentId,
    orderId,
  }: {
    paymentId: string;
    orderId?: string;
    amount: number;
  }) => {
    completePayment(paymentId, orderId);
    setIsPaymentOpen(false);
  };

  const categoryCounts = useMemo(() => {
    const counts: Record<LenderCategory, number> = {
      salaried: 0,
      self_employed: 0,
      payday: 0,
    };
    if (!isUnlocked) {
      return counts;
    }
    for (const lender of lendersList) {
      counts[normalizeLenderCategory(lender.category, lender.id)] += 1;
    }
    return counts;
  }, [isUnlocked, lendersList]);

  const sectionsToRender = useMemo(() => {
    if (!isUnlocked) {
      return [];
    }
    const q = searchTerm.trim().toLowerCase();
    const targetSections =
      filterCategory === "all"
        ? LENDER_SECTIONS
        : LENDER_SECTIONS.filter((sec) => sec.id === filterCategory);

    return targetSections
      .map((section) => {
        const matched = lendersList.filter((lender) => {
          if (normalizeLenderCategory(lender.category, lender.id) !== section.id) return false;
          if (!q) return true;
          return (
            lender.name.toLowerCase().includes(q) ||
            lender.loanType.toLowerCase().includes(q)
          );
        });
        return {
          ...section,
          lenders: matched,
        };
      })
      .filter((sec) => filterCategory !== "all" || sec.lenders.length > 0);
  }, [isUnlocked, lendersList, filterCategory, searchTerm]);

  const renderLenderCard = (lender: Lender, idx: number) => (
    <motion.div
      key={lender.id}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.04 }}
      transition={{ duration: 0.4, delay: Math.min(idx % 6, 5) * 0.05 }}
      whileHover={{ y: isUnlocked ? -5 : -2 }}
      className={`p-6 rounded-xl bg-white border transition-shadow duration-300 flex flex-col justify-between space-y-5 group ${
        isUnlocked
          ? "border-slate-200/90 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.06)] hover:shadow-xl hover:border-emerald-300"
          : "border-slate-200/80 shadow-[0_2px_12px_rgba(0,0,0,0.04)] hover:border-slate-300"
      }`}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg bg-white border border-gray-200 p-1.5 flex items-center justify-center shadow-xs overflow-hidden flex-shrink-0 relative">
              {lender.logo ? (
                <img
                  src={lender.logo}
                  alt={`${lender.name} official logo`}
                  width={48}
                  height={48}
                  loading="lazy"
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                    const fallback = e.currentTarget.nextElementSibling as HTMLElement;
                    if (fallback) fallback.style.display = "flex";
                  }}
                />
              ) : null}
              <div
                style={{ display: lender.logo ? "none" : "flex" }}
                className="w-full h-full rounded-lg bg-[#031109] text-emerald-400 font-black text-sm items-center justify-center font-mono"
              >
                {lender.name.substring(0, 2).toUpperCase()}
              </div>
            </div>
            <div>
              <h3 className="text-base font-extrabold text-slate-950 group-hover:text-[#1a7a3c] transition-colors leading-snug">
                {lender.name}
              </h3>
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-600 font-bold">
                {lender.badge || lender.loanType}
              </span>
            </div>
          </div>

          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-50 text-[#1a7a3c] font-bold border border-emerald-200">
            RBI Verified
          </span>
        </div>

        <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-100 grid grid-cols-2 gap-3 font-mono text-xs relative overflow-hidden">
          {isUnlocked ? (
            <>
              <div>
                <span className="text-[10px] text-slate-700 font-bold uppercase tracking-wider block">
                  Interest Rate
                </span>
                <span className="font-black text-[#1a7a3c] text-sm">
                  {lender.interestRateDisplay}
                </span>
              </div>
              <div>
                <span className="text-[10px] text-slate-700 font-bold uppercase tracking-wider block">
                  Max Amount
                </span>
                <span className="font-black text-slate-950 text-sm">
                  ₹{(lender.maxAmount / 100000).toFixed(1)} Lakhs
                </span>
              </div>
              <div>
                <span className="text-[10px] text-slate-700 font-bold uppercase tracking-wider block">
                  Tenure
                </span>
                <span className="font-bold text-slate-900">{lender.tenureMonths}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-700 font-bold uppercase tracking-wider block">
                  Disbursal
                </span>
                <span className="font-bold text-slate-900">{lender.approvalTime}</span>
              </div>
            </>
          ) : (
            <>
              <div>
                <span className="text-[10px] text-slate-700 font-bold uppercase tracking-wider block">
                  Interest Rate
                </span>
                <span className="font-extrabold text-slate-700 text-sm tracking-wider flex items-center gap-1 select-none">
                  <Lock size={11} className="text-emerald-700" />
                  •••• p.a.
                </span>
              </div>
              <div>
                <span className="text-[10px] text-slate-700 font-bold uppercase tracking-wider block">
                  Max Amount
                </span>
                <span className="font-extrabold text-slate-700 text-sm tracking-wider flex items-center gap-1 select-none">
                  <Lock size={11} className="text-emerald-700" />
                  ₹••• Lakhs
                </span>
              </div>
              <div>
                <span className="text-[10px] text-slate-700 font-bold uppercase tracking-wider block">
                  Tenure
                </span>
                <span className="font-bold text-slate-700 select-none">•• to •• Months</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-700 font-bold uppercase tracking-wider block">
                  Disbursal
                </span>
                <span className="font-bold text-slate-700 select-none">•• Mins/Hours</span>
              </div>
            </>
          )}
        </div>

        <div className="flex items-center gap-1.5 text-xs text-amber-500 font-bold">
          <Star size={13} className="fill-amber-400 text-amber-400" />
          <span>{lender.rating}</span>
          <span className="text-slate-700 font-semibold">
            ({lender.reviewsCount.toLocaleString("en-IN")} reviews)
          </span>
        </div>
      </div>

      <div className="pt-2 border-t border-gray-100">
        {isUnlocked ? (
          <a
            href={lender.applyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2.5 px-4 rounded-lg bg-gradient-to-r from-[#1a7a3c] to-[#156330] hover:from-[#156330] hover:to-[#0f4a24] text-white font-bold text-xs transition-all flex items-center justify-center gap-1.5 shadow-sm hover:shadow-md cursor-pointer"
          >
            <span>Apply on Bank Portal</span>
            <ExternalLink size={13} />
          </a>
        ) : (
          <button
            type="button"
            onClick={handleStartUnlock}
            className="w-full py-2.5 px-4 rounded-lg bg-slate-50 hover:bg-emerald-50 text-slate-900 hover:text-[#1a7a3c] font-bold text-xs transition-all flex items-center justify-center gap-1.5 border border-slate-200 hover:border-emerald-300 cursor-pointer"
          >
            <Lock size={12} className="text-[#1a7a3c]" />
            <span>Unlock Rates &amp; Offers (₹99)</span>
          </button>
        )}
      </div>
    </motion.div>
  );

  return (
    <PageWrapper>
      <SubpageHeader
        title="38+ RBI-Registered Lenders"
        subtitle="Exclusive directory of Scheduled Commercial Banks and licensed NBFCs across India."
        tag="REGULATED FINANCIAL INSTITUTIONS"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Lenders" },
        ]}
      />

      <section className="py-16 lg:py-24 bg-[#f8fbf9] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {!isUnlocked ? (
            <TeddyLockGate
              otpDone={hasOtpSession}
              profileDone={isProfileCompleted}
              paymentDone={hasVerifiedPayment(userProfile)}
              nextStep={nextStep}
              onUnlockAction={handleStartUnlock}
            />
          ) : (
            <>
              <ScrollReveal className="p-6 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-slate-900 text-white flex items-center justify-center flex-shrink-0 shadow-sm">
                    <Unlock size={20} />
                  </div>
                  <div>
                    <h2 className="text-sm sm:text-base font-bold text-slate-950">
                      Directory Unlocked — ₹99 Assessment Fee Active
                    </h2>
                    <p className="text-xs text-slate-600 mt-0.5">
                      You have complete access to all categorized RBI-registered lenders with live interest rates, credit limits, and direct bank portal redirect links.
                    </p>
                  </div>
                </div>
                <button
                  onClick={goToDashboard}
                  className="btn-shine px-5 py-2.5 rounded-lg bg-[#1a7a3c] text-white text-xs font-bold shadow-sm hover:bg-[#156330] flex-shrink-0 flex items-center gap-1.5"
                >
                  <span>My Dashboard</span>
                  <ArrowRight size={14} />
                </button>
              </ScrollReveal>

              {/* Search & 3-Category Filter Bar */}
              <div className="p-6 rounded-xl bg-white border border-gray-200/90 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="relative w-full md:w-96">
                  <label htmlFor="lender-directory-search" className="sr-only">
                    Search RBI-registered banks or NBFCs
                  </label>
                  <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    id="lender-directory-search"
                    type="text"
                    placeholder="Search by bank name or loan type..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 rounded-lg bg-gray-50 border border-gray-200 text-sm outline-none focus:border-[#1a7a3c] focus:bg-white transition-all font-medium"
                  />
                </div>

                <div className="flex items-center gap-2 w-full md:w-auto font-mono text-xs flex-wrap">
                  {[
                    { id: "all", label: `All Sections (${lendersList.length})` },
                    { id: "salaried", label: `Salaried (${categoryCounts.salaried})` },
                    { id: "self_employed", label: `Self-Employed (${categoryCounts.self_employed})` },
                    { id: "payday", label: `Payday Loans (${categoryCounts.payday})` },
                  ].map((pill) => (
                    <button
                      key={pill.id}
                      onClick={() => setFilterCategory(pill.id as "all" | LenderCategory)}
                      className={`px-4 py-2.5 rounded-lg font-bold transition-all cursor-pointer ${
                        filterCategory === pill.id
                          ? "bg-[#1a7a3c] text-white shadow-sm"
                          : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                      }`}
                    >
                      {pill.label}
                    </button>
                  ))}
                </div>
              </div>

              {sectionsToRender.length === 0 ? (
                <div className="p-10 rounded-xl bg-white border border-gray-200 text-center text-sm text-gray-500">
                  No matching lenders found for your current search filter.
                </div>
              ) : (
                <div className="space-y-12">
                  {sectionsToRender.map((section) => (
                    <div key={section.id} className="space-y-5">
                      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b border-gray-200">
                        <div>
                          <div className="flex items-center gap-2.5 flex-wrap">
                            <h2 className="text-xl sm:text-2xl font-black text-slate-950 tracking-tight">
                              {section.title}
                            </h2>
                            <span className="px-3 py-0.5 rounded-full bg-emerald-100 text-[#1a7a3c] text-xs font-bold border border-emerald-200">
                              {section.lenders.length}{" "}
                              {section.lenders.length === 1 ? "Lender" : "Lenders"}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-gray-600 mt-1">{section.subtitle}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {section.lenders.map((lender, idx) => renderLenderCard(lender, idx))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {/* Internal Links to Loan Categories & Helpful FAQs */}
          <div className="pt-8 border-t border-gray-200 space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <HelpCircle size={20} className="text-[#1a7a3c]" />
                <h2 className="text-xl sm:text-2xl font-black text-slate-950">
                  Lender Directory Questions
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-[#1a7a3c]">
                <Link href="/loan-categories" className="hover:underline">
                  All Loan Categories
                </Link>
                <span className="text-slate-300">•</span>
                <Link href="/how-it-works" className="hover:underline">
                  How Matching Works
                </Link>
                <span className="text-slate-300">•</span>
                <Link href="/refund-policy" className="hover:underline">
                  100% Refund Guarantee
                </Link>
              </div>
            </div>

            <div className="space-y-3">
              {LENDERS_PAGE_FAQS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={faq.q}
                    className="rounded-lg border border-slate-200 bg-white overflow-hidden"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-bold text-slate-900 hover:text-[#1a7a3c] cursor-pointer"
                    >
                      <span className="text-sm sm:text-base">{faq.q}</span>
                      <ChevronDown
                        size={18}
                        className={`flex-shrink-0 text-slate-500 transition-transform ${
                          isOpen ? "rotate-180 text-[#1a7a3c]" : ""
                        }`}
                      />
                    </button>
                    <div
                      className={`px-5 pb-4 text-xs sm:text-sm text-slate-700 leading-relaxed border-t border-gray-100 pt-3 bg-slate-50/50 ${
                        isOpen ? "block" : "hidden"
                      }`}
                    >
                      {faq.a}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        initialEmail={initialEmail}
        onSuccess={handleAuthSuccess}
      />

      <ProfileModal
        isOpen={isProfileOpen && hasOtpSession}
        onClose={() => setIsProfileOpen(false)}
        email={userProfile.email || initialEmail}
        mobile={userProfile.mobile || ""}
        initialProfile={userProfile}
        onComplete={handleProfileComplete}
      />

      <PaymentModal
        isOpen={isPaymentOpen && hasOtpSession && isProfileCompleted}
        onClose={() => setIsPaymentOpen(false)}
        userProfile={userProfile}
        evaluateProfile={evaluateOnPaymentOpen}
        evaluationRunId={evaluationRunId}
        onPaymentSuccess={handlePaymentSuccess}
      />
    </PageWrapper>
  );
}
