"use client";

import Image from "next/image";
import { X, CheckCircle2, ShieldCheck, ArrowRight, Clock, FileText, Percent, Landmark } from "lucide-react";
import { useAuth } from "../context/AuthContext";

interface CategoryData {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  maxAmount: string;
  interest: string;
  tenure: string;
  features: string[];
  eligibility: string[];
  documents: string[];
}

const CATEGORY_DETAILS: Record<string, CategoryData> = {
  salaried: {
    id: "salaried",
    title: "Salaried Personal Loans",
    subtitle: "Exclusive preferential interest rates for full-time employees",
    image: "/images/loan-salaried.jpg",
    maxAmount: "Up to ₹40 Lakhs",
    interest: "10.49% - 14.50% p.a.",
    tenure: "12 - 72 Months",
    features: [
      "Zero physical paperwork with instant Aadhaar e-KYC",
      "Special discounts for MNC, IT & Public Sector employees",
      "Part-prepayment allowed with zero foreclosure fees on select banks",
      "Direct disbursal to salary bank account within 4 hours",
    ],
    eligibility: [
      "Minimum net monthly salary of ₹20,000",
      "Age between 21 and 58 years",
      "Minimum 6 months in current employment",
      "CIBIL score of 680 or above",
    ],
    documents: [
      "PAN Card & Aadhaar Card",
      "Latest 3 months salary slips",
      "Last 6 months salary bank account statement (PDF)",
      "Employee ID card or official corporate email verification",
    ],
  },
  business: {
    id: "business",
    title: "Self Employed & MSME Business Loans",
    subtitle: "Collateral-free working capital & expansion money",
    image: "/images/loan-business.jpg",
    maxAmount: "Up to ₹1.5 Crores",
    interest: "13.50% - 18.00% p.a.",
    tenure: "12 - 84 Months",
    features: [
      "100% Unsecured – No commercial or residential collateral required",
      "Flexible overdraft and term loan facilities available",
      "Quick sanction based on GST turnover & annual bank cashflow",
      "Tax benefits on interest paid under business operating expenses",
    ],
    eligibility: [
      "Minimum 1.5 years continuous business vintage",
      "Annual turnover of ₹15 Lakhs or higher",
      "GST registration or Udyam MSME certificate",
      "CIBIL commercial / individual score 670+",
    ],
    documents: [
      "Business PAN & Proprietor/Director PAN & Aadhaar",
      "GST returns for the last 12 months",
      "Current account bank statement for past 12 months",
      "Latest 2 years audited ITR & computation of income",
    ],
  },
  instant: {
    id: "instant",
    title: "Instant Cash & Micro Loans",
    subtitle: "High-speed 10-minute digital transfers for urgent personal needs",
    image: "/images/loan-instant.jpg",
    maxAmount: "Up to ₹1.5 Lakhs",
    interest: "1.25% - 2.5% per month",
    tenure: "3 - 24 Months",
    features: [
      "Fully digital loan application completed on smartphone",
      "Funds credited directly via UPI / IMPS within 10 minutes",
      "No physical verification or tedious branch visits",
      "Ideal for medical emergencies, school fees, and home repairs",
    ],
    eligibility: [
      "Indian citizen aged 21 to 55 years",
      "Active bank account with UPI & net banking enabled",
      "Regular source of verifiable income (salary or self-employed)",
      "Basic credit history or first-time borrower acceptable",
    ],
    documents: [
      "Aadhaar linked with active mobile number for OTP e-KYC",
      "PAN card copy",
      "Live selfie verification",
      "Net banking e-statement verification",
    ],
  },
  personal: {
    id: "personal",
    title: "All-Purpose Personal Loans",
    subtitle: "Flexible multi-utility personal financing with zero end-use restrictions",
    image: "/images/loan-personal.jpg",
    maxAmount: "Up to ₹25 Lakhs",
    interest: "10.99% - 16.00% p.a.",
    tenure: "12 - 60 Months",
    features: [
      "Use funds for wedding, home renovation, travel or debt consolidation",
      "Compare 38+ RBI-registered lenders side-by-side",
      "Choose from fixed or floating interest rate schemes",
      "Instant sanction letter generated online",
    ],
    eligibility: [
      "Age 21 to 60 years",
      "Minimum monthly income of ₹25,000",
      "Resident Indian citizen",
      "Satisfactory repayment track record",
    ],
    documents: [
      "Identity Proof: PAN / Passport / Driving License",
      "Address Proof: Aadhaar / Voter ID / Utility Bill",
      "Income Proof: Bank statement / ITR / Form 16",
    ],
  },
};

interface LoanCategoryModalProps {
  isOpen: boolean;
  categoryId: string | null;
  onClose: () => void;
  onProceed: (categoryId: string) => void;
}

export default function LoanCategoryModal({
  isOpen,
  categoryId,
  onClose,
  onProceed,
}: LoanCategoryModalProps) {
  const { isLoggedIn, goToDashboard } = useAuth();
  if (!isOpen || !categoryId) return null;

  const data = CATEGORY_DETAILS[categoryId] || CATEGORY_DETAILS["salaried"];

  const handleProceed = () => {
    onClose();
    if (isLoggedIn) {
      goToDashboard();
      return;
    }
    onProceed(data.id);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-3xl my-auto max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100dvh-2rem)] bg-white rounded-xl shadow-2xl overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button
          type="button"
          aria-label="Close loan details"
          onClick={onClose}
          className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-full bg-white/95 text-gray-700 hover:text-black flex items-center justify-center shadow-md hover:bg-white transition-all cursor-pointer"
        >
          <X size={18} />
        </button>

        {/* Clean Modal Banner Image (unbadged, non-clipping) */}
        <div className="relative aspect-[16/9] sm:aspect-[21/9] max-h-40 sm:max-h-48 w-full bg-slate-100 overflow-hidden flex-shrink-0">
          <Image
            src={data.image}
            alt={data.title}
            fill
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-cover object-center"
          />
        </div>

        {/* Clean Title Header & Key Parameters Row */}
        <div className="flex-shrink-0 border-b border-gray-100 bg-white">
          <div className="px-5 pt-4 pb-3 border-b border-gray-100 text-left">
            <h3 className="text-lg sm:text-2xl font-black text-gray-900 leading-tight">{data.title}</h3>
            <p className="text-xs sm:text-sm text-[#1a7a3c] font-semibold mt-0.5">{data.subtitle}</p>
          </div>
          <div className="grid grid-cols-3 divide-x divide-gray-100 bg-emerald-50/50 text-center py-3 px-2">
            <div>
              <span className="block text-[10px] sm:text-[11px] uppercase tracking-wider text-gray-500 font-semibold">Max Amount</span>
              <span className="text-xs sm:text-base font-extrabold text-gray-900">{data.maxAmount}</span>
            </div>
            <div>
              <span className="block text-[10px] sm:text-[11px] uppercase tracking-wider text-gray-500 font-semibold">Interest Rate</span>
              <span className="text-xs sm:text-base font-extrabold text-[#1a7a3c]">{data.interest}</span>
            </div>
            <div>
              <span className="block text-[10px] sm:text-[11px] uppercase tracking-wider text-gray-500 font-semibold">Repayment</span>
              <span className="text-xs sm:text-base font-extrabold text-gray-900">{data.tenure}</span>
            </div>
          </div>
        </div>

        {/* Scrollable Modal Body */}
        <div className="p-4 sm:p-6 space-y-5 flex-1 min-h-0 overflow-y-auto">
          
          {/* Key Features */}
          <div className="space-y-3">
            <h4 className="text-sm font-extrabold uppercase tracking-wider text-gray-900 flex items-center gap-2">
              <CheckCircle2 size={16} className="text-[#1a7a3c]" />
              Key Product Highlights
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {data.features.map((feat, idx) => (
                <div key={idx} className="p-3 rounded-lg bg-gray-50 border border-gray-100 text-xs text-gray-700 flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1a7a3c] mt-1.5 flex-shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Eligibility & Documents Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            
            {/* Eligibility */}
            <div className="space-y-3">
              <h4 className="text-sm font-extrabold uppercase tracking-wider text-gray-900 flex items-center gap-2">
                <Clock size={16} className="text-blue-600" />
                Eligibility Criteria
              </h4>
              <ul className="space-y-2 text-xs text-gray-600">
                {data.eligibility.map((el, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className="text-blue-600 font-bold">&#x2713;</span>
                    <span>{el}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Documents */}
            <div className="space-y-3">
              <h4 className="text-sm font-extrabold uppercase tracking-wider text-gray-900 flex items-center gap-2">
                <FileText size={16} className="text-amber-600" />
                Required Documents
              </h4>
              <ul className="space-y-2 text-xs text-gray-600">
                {data.documents.map((doc, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className="text-amber-600 font-bold">&#x2022;</span>
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* Trust strip */}
          <div className="p-4 rounded-lg bg-green-50/80 border border-green-200 flex items-center gap-3">
            <ShieldCheck size={24} className="text-[#1a7a3c] flex-shrink-0" />
            <p className="text-xs text-green-900 font-medium">
              We match you across 38+ RBI-registered lenders without affecting your CIBIL score. Direct official bank links.
            </p>
          </div>

        </div>

        {/* Pinned Modal Footer CTA */}
        <div className="p-4 sm:px-6 sm:py-4 bg-gray-50 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-3 flex-shrink-0">
          <div className="text-center sm:text-left">
            <span className="text-[11px] text-gray-500 block">Assessment Fee</span>
            <span className="text-sm sm:text-base font-black text-gray-900">₹99 One-Time (Instant Match)</span>
          </div>
          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            <button
              type="button"
              onClick={onClose}
              className="w-1/2 sm:w-auto px-5 py-3 rounded-lg bg-[#1a7a3c] hover:bg-[#156330] text-white font-bold text-xs shadow-sm transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleProceed}
              className="btn-shine group relative w-1/2 sm:w-auto px-6 sm:px-8 py-3 rounded-lg text-white font-bold text-xs bg-gradient-to-r from-[#1a7a3c] via-[#1e8a44] to-[#156330] hover:from-[#156330] hover:via-[#1a7a3c] hover:to-[#0f4a24] shadow-[0_4px_14px_rgba(26,122,60,0.4)] hover:shadow-[0_6px_20px_rgba(26,122,60,0.55)] ring-1 ring-white/20 hover:ring-white/35 transition-all transform hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer overflow-hidden"
            >
              <span className="relative z-10 font-bold">Check My Eligibility</span>
              <ArrowRight size={14} className="relative z-10 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
