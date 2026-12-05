"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Calculator, ArrowRight, CheckCircle2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { SectionHeading, ScrollReveal } from "./MotionPrimitives";

interface EmiCalculatorProps {
  onApply?: () => void;
}

export default function EmiCalculator({ onApply }: EmiCalculatorProps) {
  const { isLoggedIn, goToDashboard } = useAuth();
  const [loanAmount, setLoanAmount] = useState(500000);
  const [interestRate, setInterestRate] = useState(10.75);
  const [tenureYears, setTenureYears] = useState(3);

  const handleApply = () => {
    if (isLoggedIn) {
      goToDashboard();
      return;
    }
    if (onApply) {
      onApply();
    }
  };

  // EMI formula: P * r * (1 + r)^n / ((1 + r)^n - 1)
  const { monthlyEmi, totalInterest, totalPayment, principalPercent, interestPercent } = useMemo(() => {
    const p = loanAmount;
    const monthlyRate = interestRate / 12 / 100;
    const months = tenureYears * 12;

    if (monthlyRate === 0) {
      const emi = p / months;
      return {
        monthlyEmi: Math.round(emi),
        totalInterest: 0,
        totalPayment: Math.round(p),
        principalPercent: 100,
        interestPercent: 0,
      };
    }

    const emi = (p * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
    const total = emi * months;
    const interest = total - p;

    const pPct = Math.round((p / total) * 100);
    const iPct = 100 - pPct;

    return {
      monthlyEmi: Math.round(emi),
      totalInterest: Math.round(interest),
      totalPayment: Math.round(total),
      principalPercent: pPct,
      interestPercent: iPct,
    };
  }, [loanAmount, interestRate, tenureYears]);

  const presets = [
    { label: "₹1 Lakh", value: 100000 },
    { label: "₹5 Lakhs", value: 500000 },
    { label: "₹10 Lakhs", value: 1000000 },
    { label: "₹25 Lakhs", value: 2500000 },
  ];

  return (
    <section id="emi-calculator" className="py-20 lg:py-28 bg-gray-50 relative overflow-hidden border-t border-gray-100">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Upgraded Animated Dual-Tone Section Header */}
        <SectionHeading
          eyebrow="Financial Engineering Engine"
          eyebrowIcon={<Calculator size={14} />}
          accent="emerald"
          titlePrefix="Personal Loan "
          titleHighlight="EMI Calculator"
          subtitle="Simulate your monthly outflows, evaluate interest savings across tenures, and discover matching institutional lenders."
        />

        {/* Calculator Card with Framer Motion Reveal & Floating Depth Shadow */}
        <ScrollReveal className="rounded-3xl bg-white border border-slate-200/90 shadow-[0_8px_32px_-8px_rgba(0,0,0,0.08)] p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

            {/* Left: Sliders */}
            <div className="lg:col-span-7 space-y-8">

              {/* Presets */}
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-xs font-mono text-slate-700 font-bold uppercase tracking-wider mr-2">
                  Quick Amount:
                </span>
                {presets.map((preset) => (
                  <button
                    key={preset.value}
                    onClick={() => setLoanAmount(preset.value)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-all border ${
                      loanAmount === preset.value
                        ? "bg-[#1a7a3c] text-white border-[#1a7a3c] shadow-sm"
                        : "bg-white border-gray-200 text-slate-800 hover:border-emerald-400 hover:text-[#1a7a3c]"
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              {/* Slider 1: Loan Amount */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label htmlFor="emi-loan-amount" className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                    Loan Amount Required
                  </label>
                  <span className="text-xl sm:text-2xl font-black text-slate-950 font-mono bg-gray-50 px-4 py-1 rounded-xl border border-gray-200">
                    ₹{loanAmount.toLocaleString("en-IN")}
                  </span>
                </div>
                <input
                  id="emi-loan-amount"
                  type="range"
                  min={25000}
                  max={4000000}
                  step={25000}
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                />
                <div className="flex justify-between text-[11px] font-mono text-slate-600 font-medium">
                  <span>₹25,000 (Min)</span>
                  <span>₹40,00,000 (Max)</span>
                </div>
              </div>

              {/* Slider 2: Interest Rate */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label htmlFor="emi-interest-rate" className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                    Interest Rate (% p.a.)
                  </label>
                  <span className="text-xl sm:text-2xl font-black text-[#1a7a3c] font-mono bg-gray-50 px-4 py-1 rounded-xl border border-gray-200">
                    {interestRate}%
                  </span>
                </div>
                <input
                  id="emi-interest-rate"
                  type="range"
                  min={9.5}
                  max={24.0}
                  step={0.25}
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                />
                <div className="flex justify-between text-[11px] font-mono text-slate-600 font-medium">
                  <span>9.50% (Prime Bank)</span>
                  <span>24.00% (NBFC Peak)</span>
                </div>
              </div>

              {/* Slider 3: Tenure */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label htmlFor="emi-tenure-years" className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                    Repayment Tenure
                  </label>
                  <span className="text-xl sm:text-2xl font-black text-slate-950 font-mono bg-gray-50 px-4 py-1 rounded-xl border border-gray-200">
                    {tenureYears} Yr ({tenureYears * 12} Mos)
                  </span>
                </div>
                <input
                  id="emi-tenure-years"
                  type="range"
                  min={1}
                  max={7}
                  step={1}
                  value={tenureYears}
                  onChange={(e) => setTenureYears(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                />
                <div className="flex justify-between text-[11px] font-mono text-slate-600 font-medium">
                  <span>1 Year (12 Mos)</span>
                  <span>7 Years (84 Mos)</span>
                </div>
              </div>

            </div>

            {/* Right: Result Card */}
            <div className="lg:col-span-5 bg-gray-50 p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-sm space-y-6">

              <div className="text-center space-y-1 pb-4 border-b border-gray-200">
                <span className="text-xs font-bold text-slate-700 uppercase tracking-widest block">
                  MONTHLY INSTALLMENT (EMI)
                </span>
                <div className="text-3xl sm:text-4xl lg:text-5xl font-black font-mono tracking-tight text-[#1a7a3c]">
                  ₹{monthlyEmi.toLocaleString("en-IN")}
                </div>
                <span className="text-xs text-slate-700 font-semibold">per month for {tenureYears * 12} months</span>
              </div>

              {/* Split Bar */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-mono font-bold">
                  <span className="text-[#1a7a3c]">Principal: {principalPercent}%</span>
                  <span className="text-slate-700">Interest: {interestPercent}%</span>
                </div>
                <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden flex">
                  <div
                    style={{ width: `${principalPercent}%` }}
                    className="h-full bg-gradient-to-r from-[#145e2e] to-[#1a7a3c] transition-all duration-300"
                  />
                  <div
                    style={{ width: `${interestPercent}%` }}
                    className="h-full bg-gradient-to-r from-slate-500 to-slate-400 transition-all duration-300"
                  />
                </div>
              </div>

              {/* Breakdown Rows */}
              <div className="space-y-0 font-mono text-xs divide-y divide-gray-100">
                <div className="flex justify-between py-2.5">
                  <span className="text-slate-700 font-semibold">Principal Amount:</span>
                  <span className="font-extrabold text-slate-950">₹{loanAmount.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between py-2.5">
                  <span className="text-slate-700 font-semibold">Total Interest Payable:</span>
                  <span className="font-extrabold text-slate-900">₹{totalInterest.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between py-2.5 text-sm font-bold">
                  <span className="text-slate-900 font-bold">Total Amount Payable:</span>
                  <span className="text-slate-950 font-black">₹{totalPayment.toLocaleString("en-IN")}</span>
                </div>
              </div>

              {/* CTA */}
              <motion.button
                type="button"
                onClick={handleApply}
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                className="btn-shine group relative w-full py-4 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-[#1a7a3c] via-[#1e8a44] to-[#156330] hover:from-[#156330] hover:via-[#1a7a3c] hover:to-[#0f4a24] shadow-[0_4px_16px_rgba(26,122,60,0.4)] hover:shadow-[0_6px_22px_rgba(26,122,60,0.55)] ring-1 ring-white/20 hover:ring-white/35 transition-all flex items-center justify-center gap-2 cursor-pointer overflow-hidden"
              >
                <span className="relative z-10 font-bold">Find Lenders for ₹{loanAmount.toLocaleString("en-IN")}</span>
                <ArrowRight size={16} className="relative z-10 transition-transform duration-200 group-hover:translate-x-1" />
              </motion.button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-slate-700 font-semibold font-mono">
                <CheckCircle2 size={13} className="text-[#1a7a3c]" />
                <span>Zero Bureau Impact • Instant ₹99 Match</span>
              </div>

            </div>

          </div>
        </ScrollReveal>

      </div>

    </section>
  );
}
