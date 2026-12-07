"use client";

import { X, ShieldCheck } from "lucide-react";

interface LegalModalProps {
  isOpen: boolean;
  type: "privacy" | "terms";
  onClose: () => void;
}

export default function LegalModal({ isOpen, type, onClose }: LegalModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm overflow-y-auto animate-fade-in-up">
      <div className="relative w-full max-w-[620px] my-auto bg-white rounded-xl shadow-2xl p-5 sm:p-7 border border-gray-100 overflow-hidden max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100dvh-2rem)] flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-gray-100 flex-shrink-0">
          <div className="flex items-center gap-2">
            <ShieldCheck size={22} className="text-green-700" />
            <h3 className="text-lg font-bold text-gray-900">
              {type === "privacy" ? "Privacy Policy" : "Terms & Conditions"}
            </h3>
          </div>
          <button
            type="button"
            aria-label="Close legal modal"
            onClick={onClose}
            className="p-1.5 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content body */}
        <div className="flex-1 min-h-0 overflow-y-auto py-4 text-xs sm:text-sm text-gray-600 space-y-4 leading-relaxed pr-2">
          {type === "privacy" ? (
            <>
              <p>
                <strong>Effective Date:</strong> January 1, 2025. Last Updated: October 2026.
              </p>
              <h4 className="font-bold text-gray-900">1. Data Collection & Purpose</h4>
              <p>
                MYST collects only essential borrower information including Name, Mobile Number, PAN, Aadhaar number, Income bracket, and Address solely for the purpose of matching your credit profile with pre-qualified lending partners registered with the Reserve Bank of India (RBI).
              </p>
              <h4 className="font-bold text-gray-900">2. Bank-Grade Encryption</h4>
              <p>
                All data transmission is encrypted via 256-bit TLS/SSL certificates. We adhere to the RBI Guidelines on Digital Lending (2022) and the Digital Personal Data Protection Act (DPDPA 2023).
              </p>
              <h4 className="font-bold text-gray-900">3. No Unsolicited Telemarketing</h4>
              <p>
                We maintain a strict zero-spam pledge. Your contact number is never sold to third-party telemarketing lead-farms.
              </p>
              <h4 className="font-bold text-gray-900">4. Data Deletion Rights</h4>
              <p>
                You may request immediate erasure of your profile and data by emailing contact@mystmoney.in at any time.
              </p>
            </>
          ) : (
            <>
              <p>
                <strong>Effective Date:</strong> January 1, 2025. Last Updated: October 2026.
              </p>
              <h4 className="font-bold text-gray-900">1. Nature of Platform Services</h4>
              <p>
                MYST is an independent loan discovery & financial technology intermediary. MYST does not sanction, disburse, or underwrite loans directly. All loan sanctions are at the sole discretion of our partner RBI-registered banks and NBFCs.
              </p>
              <h4 className="font-bold text-gray-900">2. Assessment Fee & Refund Policy</h4>
              <p>
                The ₹99 assessment fee provides access to the proprietary lender matching engine and curated list of 38+ RBI-registered lenders. If zero lenders match your profile criteria, you are eligible for a 100% refund within 7 working days.
              </p>
              <h4 className="font-bold text-gray-900">3. User Representation</h4>
              <p>
                You warrant that the information provided (including PAN and income details) is true and accurate. Submission of fraudulent information is strictly prohibited.
              </p>
              <h4 className="font-bold text-gray-900">4. Grievance Redressal Officer</h4>
              <p>
                In compliance with Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, contact: Grievance Officer, 167, Rattakhera, PO Kuttabadh, Sirsa, Haryana, 125055, India. Email: contact@mystmoney.in | Phone: +91 9467101648.
              </p>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-gray-100 flex items-center justify-end gap-2.5 flex-shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 bg-[#1a7a3c] hover:bg-[#156330] text-white text-xs font-bold rounded-lg shadow-sm transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 bg-[#1a7a3c] hover:bg-[#156330] text-white text-xs font-bold rounded-lg shadow-sm transition-colors cursor-pointer"
          >
            I Understand & Agree
          </button>
        </div>

      </div>
    </div>
  );
}
