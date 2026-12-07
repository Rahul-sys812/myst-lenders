"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  X,
  Briefcase,
  UserCheck,
  Sparkles,
  Calendar,
  CreditCard,
  FileText,
  MapPin,
  Building,
  ShieldCheck,
  Lock,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  ChevronDown,
} from "lucide-react";
import { UserProfile, ProfileStep } from "../types";

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  email?: string;
  mobile?: string;
  initialProfile?: Partial<UserProfile>;
  onComplete: (profile: Partial<UserProfile>) => void;
}

const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
  "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram",
  "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
  "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Delhi (NCT)", "Chandigarh"
];

export default function ProfileModal({
  isOpen,
  onClose,
  email = "",
  mobile = "",
  initialProfile,
  onComplete,
}: ProfileModalProps) {
  const [step, setStep] = useState<ProfileStep>("personal");

  // Step 1: Personal Details
  const [fullName, setFullName] = useState("");
  const [dob, setDob] = useState("");
  const [panNumber, setPanNumber] = useState("");
  const [aadhaarNumber, setAadhaarNumber] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Step 2: Employment Details (matching screenshot)
  const [employmentType, setEmploymentType] = useState<"salaried" | "self-employed" | "freelancer">("salaried");
  const [monthlyIncome, setMonthlyIncome] = useState("₹50,000 – ₹1,00,000");
  const [workExperience, setWorkExperience] = useState("2 – 5 Years");

  // Step 3: Address Details
  const [addressLine1, setAddressLine1] = useState("");
  const [addressLine2, setAddressLine2] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("Maharashtra");
  const [pincode, setPincode] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    setStep("personal");
    setErrors({});
    if (initialProfile) {
      setFullName(initialProfile.fullName || "");
      setDob(initialProfile.dob || "");
      setPanNumber(initialProfile.panNumber || "");
      setAadhaarNumber(initialProfile.aadhaarNumber || "");
      setEmploymentType(initialProfile.employmentType || "salaried");
      setMonthlyIncome(initialProfile.monthlyIncome || "₹50,000 – ₹1,00,000");
      setWorkExperience(initialProfile.workExperience || "2 – 5 Years");
      setAddressLine1(initialProfile.addressLine1 || "");
      setAddressLine2(initialProfile.addressLine2 || "");
      setCity(initialProfile.city || "");
      setState(initialProfile.state || "Maharashtra");
      setPincode(initialProfile.pincode || "");
    }
  }, [isOpen, initialProfile]);

  if (!isOpen) return null;

  // Formatting Aadhaar with spaces
  const handleAadhaarChange = (val: string) => {
    const raw = val.replace(/\D/g, "").slice(0, 12);
    const parts = raw.match(/.{1,4}/g);
    setAadhaarNumber(parts ? parts.join(" ") : raw);
  };

  const validatePersonal = () => {
    const err: Record<string, string> = {};
    const trimmedName = fullName.trim();
    if (!trimmedName) {
      err.fullName = "Full name is mandatory.";
    } else if (trimmedName.length < 3) {
      err.fullName = "Full name must be at least 3 characters.";
    } else if (!/^[a-zA-Z\s.]+$/.test(trimmedName)) {
      err.fullName = "Full name can only contain letters, spaces and dots.";
    }

    if (!dob) {
      err.dob = "Date of birth is mandatory.";
    } else {
      const birthDate = new Date(dob);
      const today = new Date();
      let age = today.getFullYear() - birthDate.getFullYear();
      const m = today.getMonth() - birthDate.getMonth();
      if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
      }
      if (birthDate > today) {
        err.dob = "Date of birth cannot be in the future.";
      } else if (age < 18) {
        err.dob = "Applicant must be at least 18 years old to apply.";
      } else if (age > 80) {
        err.dob = "Please enter a valid date of birth.";
      }
    }

    const trimmedPan = panNumber.trim().toUpperCase();
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    if (!trimmedPan) {
      err.panNumber = "PAN Card number is mandatory.";
    } else if (!panRegex.test(trimmedPan)) {
      err.panNumber = "Valid 10-character PAN required (e.g. ABCDE1234F).";
    }

    const cleanAadhaar = aadhaarNumber.replace(/\D/g, "");
    if (!cleanAadhaar) {
      err.aadhaarNumber = "Aadhaar number is mandatory.";
    } else if (cleanAadhaar.length !== 12) {
      err.aadhaarNumber = "Aadhaar must be exactly 12 numeric digits.";
    }

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handlePersonalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validatePersonal()) {
      setStep("employment");
    }
  };

  const handleEmploymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("address");
  };

  const validateAddress = () => {
    const err: Record<string, string> = {};
    if (!addressLine1.trim() || addressLine1.trim().length < 3) {
      err.addressLine1 = "Address Line 1 is mandatory (min 3 characters).";
    }
    if (!addressLine2.trim() || addressLine2.trim().length < 3) {
      err.addressLine2 = "Address Line 2 is mandatory (min 3 characters).";
    }
    const trimmedCity = city.trim();
    if (!trimmedCity || trimmedCity.length < 2) {
      err.city = "City name is mandatory.";
    } else if (!/^[a-zA-Z\s]+$/.test(trimmedCity)) {
      err.city = "City can only contain letters and spaces.";
    }
    if (!state.trim()) {
      err.state = "Please select your state.";
    }
    const cleanPin = pincode.replace(/\D/g, "");
    const pinRegex = /^[1-9][0-9]{5}$/;
    if (!cleanPin) {
      err.pincode = "Pincode is mandatory.";
    } else if (!pinRegex.test(cleanPin)) {
      err.pincode = "Enter a valid 6-digit Indian PIN code (cannot start with 0).";
    }

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateAddress()) {
      return;
    }
    onComplete({
      ...(email ? { email } : {}),
      ...(mobile ? { mobile } : {}),
      fullName: fullName.trim(),
      dob,
      panNumber: panNumber.trim().toUpperCase(),
      aadhaarNumber: aadhaarNumber.trim(),
      employmentType,
      monthlyIncome,
      workExperience,
      addressLine1: addressLine1.trim(),
      addressLine2: addressLine2.trim(),
      city: city.trim(),
      state,
      pincode: pincode.trim(),
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm overflow-y-auto animate-fade-in-up">
      <div className="relative w-full max-w-[430px] my-auto max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100dvh-2rem)] bg-white rounded-xl shadow-2xl p-5 sm:p-7 border border-gray-100 flex flex-col overflow-hidden">
        
        {/* Close Button */}
        <button
          type="button"
          aria-label="Close profile modal"
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 p-1.5 rounded-full hover:bg-gray-100 transition-colors z-10 cursor-pointer"
        >
          <X size={20} />
        </button>

        {/* Pinned Header: Step Indicator Progress Bar + MYST Logo */}
        <div className="flex-shrink-0">
          <div className="mb-3 pr-8">
            <div className="flex items-center justify-between text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-1.5">
              <span>
                {step === "personal" && "Step 1 of 3"}
                {step === "employment" && "Step 2 of 3"}
                {step === "address" && "Step 3 of 3"}
              </span>
              <span className="text-green-700 font-bold">
                {step === "personal" && "Personal Info"}
                {step === "employment" && "Employment"}
                {step === "address" && "Address"}
              </span>
            </div>
            <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-green-600 h-full rounded-full transition-all duration-300"
                style={{
                  width: step === "personal" ? "33%" : step === "employment" ? "66%" : "100%",
                }}
              />
            </div>
          </div>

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
        </div>

        {/* Scrollable Steps Container */}
        <div className="flex-1 min-h-0 overflow-y-auto pr-0.5">

        {/* ================= STEP 1: PERSONAL DETAILS (Image 4) ================= */}
        {step === "personal" && (
          <div className="space-y-5">
            <div className="text-left">
              <h3 className="text-xl font-bold text-gray-900 tracking-tight">
                Personal Details
              </h3>
              <p className="text-xs text-gray-500">
                Please enter your details as per your PAN card
              </p>
            </div>

            <form onSubmit={handlePersonalSubmit} className="space-y-4">
              {/* Full Name */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Full Name <span className="text-red-500 font-bold ml-1">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value.replace(/[^a-zA-Z\s.]/g, ""));
                    if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: "" }));
                  }}
                  placeholder="Enter your full name..."
                  className={`w-full px-3.5 py-3 border rounded-lg text-sm font-medium text-gray-900 focus:outline-none focus:ring-2 transition-all bg-gray-50/50 ${
                    errors.fullName ? "border-red-500 focus:border-red-500 focus:ring-red-100" : "border-gray-200 focus:border-green-600 focus:ring-green-100"
                  }`}
                />
                {errors.fullName && (
                  <p className="text-[11px] text-red-600 mt-1 font-medium">{errors.fullName}</p>
                )}
              </div>

              {/* Date of Birth */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Date of Birth <span className="text-red-500 font-bold ml-1">*</span>
                </label>
                <div className="relative">
                  <input
                    type="date"
                    required
                    value={dob}
                    max={new Date().toISOString().split("T")[0]}
                    onChange={(e) => {
                      setDob(e.target.value);
                      if (errors.dob) setErrors((prev) => ({ ...prev, dob: "" }));
                    }}
                    className={`w-full px-3.5 py-3 border rounded-lg text-sm font-medium text-gray-900 focus:outline-none focus:ring-2 transition-all bg-gray-50/50 ${
                      errors.dob ? "border-red-500 focus:border-red-500 focus:ring-red-100" : "border-gray-200 focus:border-green-600 focus:ring-green-100"
                    }`}
                  />
                </div>
                {errors.dob && (
                  <p className="text-[11px] text-red-600 mt-1 font-medium">{errors.dob}</p>
                )}
              </div>

              {/* PAN Card Number */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  PAN Card Number <span className="text-red-500 font-bold ml-1">*</span>
                </label>
                <input
                  type="text"
                  required
                  maxLength={10}
                  value={panNumber}
                  onChange={(e) => {
                    const val = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 10);
                    setPanNumber(val);
                    if (errors.panNumber) setErrors((prev) => ({ ...prev, panNumber: "" }));
                  }}
                  placeholder="Enter your 10-digit PAN number (e.g. ABCDE1234F)..."
                  className={`w-full px-3.5 py-3 border rounded-lg text-sm font-semibold tracking-wider text-gray-900 uppercase focus:outline-none focus:ring-2 transition-all bg-gray-50/50 ${
                    errors.panNumber ? "border-red-500 focus:border-red-500 focus:ring-red-100" : "border-gray-200 focus:border-green-600 focus:ring-green-100"
                  }`}
                />
                {errors.panNumber && (
                  <p className="text-[11px] text-red-600 mt-1 font-medium">{errors.panNumber}</p>
                )}
              </div>

              {/* Aadhaar Number */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Aadhaar Number <span className="text-red-500 font-bold ml-1">*</span>
                </label>
                <input
                  type="text"
                  required
                  maxLength={14}
                  value={aadhaarNumber}
                  onChange={(e) => {
                    handleAadhaarChange(e.target.value);
                    if (errors.aadhaarNumber) setErrors((prev) => ({ ...prev, aadhaarNumber: "" }));
                  }}
                  placeholder="Enter your 12-digit Aadhaar number..."
                  className={`w-full px-3.5 py-3 border rounded-lg text-sm font-semibold tracking-wider text-gray-900 focus:outline-none focus:ring-2 transition-all bg-gray-50/50 ${
                    errors.aadhaarNumber ? "border-red-500 focus:border-red-500 focus:ring-red-100" : "border-gray-200 focus:border-green-600 focus:ring-green-100"
                  }`}
                />
                {errors.aadhaarNumber && (
                  <p className="text-[11px] text-red-600 mt-1 font-medium">{errors.aadhaarNumber}</p>
                )}
              </div>

              {/* Save & Continue + Cancel Buttons */}
              <div className="flex flex-col-reverse sm:flex-row items-center gap-2.5 mt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto px-5 py-3.5 rounded-lg bg-[#1a7a3c] hover:bg-[#156330] text-white font-bold text-sm shadow-sm transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-shine w-full sm:flex-1 py-3.5 px-4 rounded-lg text-white font-bold text-base bg-gradient-to-r from-[#1a7a3c] via-[#1e8a44] to-[#156330] hover:from-[#156330] hover:via-[#1a7a3c] hover:to-[#0f4a24] shadow-[0_4px_16px_rgba(26,122,60,0.4)] hover:shadow-[0_6px_22px_rgba(26,122,60,0.55)] ring-1 ring-white/20 hover:ring-white/35 transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer"
                >
                  Save &amp; Continue
                </button>
              </div>
            </form>
          </div>
        )}

        {/* ================= STEP 2: EMPLOYMENT DETAILS (Image 5) ================= */}
        {step === "employment" && (
          <div className="space-y-5">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setStep("personal")}
                className="p-1 rounded-lg text-gray-400 hover:text-gray-700"
              >
                <ArrowLeft size={18} />
              </button>
              <div>
                <h3 className="text-xl font-bold text-gray-900 tracking-tight">
                  Employment Details
                </h3>
              </div>
            </div>

            <form onSubmit={handleEmploymentSubmit} className="space-y-5">
              {/* What do you do? */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2.5">
                  What do you do? <span className="text-red-500 font-bold ml-1">*</span>
                </label>
                
                {/* 3 Cards: Salaried, Self Employed, Freelancer */}
                <div className="grid grid-cols-3 gap-2.5">
                  
                  {/* Salaried Card */}
                  <button
                    type="button"
                    onClick={() => setEmploymentType("salaried")}
                    className={`flex flex-col items-center justify-center p-3 rounded-lg border-2 transition-all ${
                      employmentType === "salaried"
                        ? "border-[#1a7a3c] bg-[#eef7f1] text-[#1a7a3c] shadow-sm font-bold"
                        : "border-gray-200 bg-white text-gray-700 hover:border-gray-300"
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center mb-1.5 ${
                        employmentType === "salaried"
                          ? "bg-[#1a7a3c] text-white"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      <Briefcase size={18} />
                    </div>
                    <span className="text-xs text-center leading-tight">Salaried</span>
                  </button>

                  {/* Self Employed Card */}
                  <button
                    type="button"
                    onClick={() => setEmploymentType("self-employed")}
                    className={`flex flex-col items-center justify-center p-3 rounded-lg border-2 transition-all ${
                      employmentType === "self-employed"
                        ? "border-[#1a7a3c] bg-[#eef7f1] text-[#1a7a3c] shadow-sm font-bold"
                        : "border-gray-200 bg-white text-gray-700 hover:border-gray-300"
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center mb-1.5 ${
                        employmentType === "self-employed"
                          ? "bg-[#1a7a3c] text-white"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      <UserCheck size={18} />
                    </div>
                    <span className="text-xs text-center leading-tight">Self Employed</span>
                  </button>

                  {/* Freelancer Card */}
                  <button
                    type="button"
                    onClick={() => setEmploymentType("freelancer")}
                    className={`flex flex-col items-center justify-center p-3 rounded-lg border-2 transition-all ${
                      employmentType === "freelancer"
                        ? "border-[#1a7a3c] bg-[#eef7f1] text-[#1a7a3c] shadow-sm font-bold"
                        : "border-gray-200 bg-white text-gray-700 hover:border-gray-300"
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center mb-1.5 ${
                        employmentType === "freelancer"
                          ? "bg-[#1a7a3c] text-white"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      <Sparkles size={18} />
                    </div>
                    <span className="text-xs text-center leading-tight">Freelancer</span>
                  </button>

                </div>
              </div>

              {/* Monthly Income Dropdown */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Monthly Income <span className="text-red-500 font-bold ml-1">*</span>
                </label>
                <div className="relative">
                  <select
                    value={monthlyIncome}
                    onChange={(e) => setMonthlyIncome(e.target.value)}
                    className="w-full px-3.5 py-3 border border-gray-200 rounded-lg text-sm font-medium text-gray-900 appearance-none bg-gray-50/50 focus:outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100 transition-all pr-10"
                  >
                    <option value="Less than ₹25,000">Less than ₹25,000</option>
                    <option value="₹25,000 – ₹50,000">₹25,000 – ₹50,000</option>
                    <option value="₹50,000 – ₹1,00,000">₹50,000 – ₹1,00,000</option>
                    <option value="₹1,00,000 – ₹2,50,000">₹1,00,000 – ₹2,50,000</option>
                    <option value="₹2,50,000+">₹2,50,000+</option>
                  </select>
                  <ChevronDown
                    size={16}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
                  />
                </div>
              </div>

              {/* Work Experience Dropdown */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Work Experience <span className="text-red-500 font-bold ml-1">*</span>
                </label>
                <div className="relative">
                  <select
                    value={workExperience}
                    onChange={(e) => setWorkExperience(e.target.value)}
                    className="w-full px-3.5 py-3 border border-gray-200 rounded-lg text-sm font-medium text-gray-900 appearance-none bg-gray-50/50 focus:outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100 transition-all pr-10"
                  >
                    <option value="Less than 1 Year">Less than 1 Year</option>
                    <option value="1 – 2 Years">1 – 2 Years</option>
                    <option value="2 – 5 Years">2 – 5 Years</option>
                    <option value="5 – 10 Years">5 – 10 Years</option>
                    <option value="10+ Years">10+ Years</option>
                  </select>
                  <ChevronDown
                    size={16}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
                  />
                </div>
              </div>

              {/* Save & Continue + Cancel Buttons */}
              <div className="flex flex-col-reverse sm:flex-row items-center gap-2.5 mt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto px-5 py-3.5 rounded-lg bg-[#1a7a3c] hover:bg-[#156330] text-white font-bold text-sm shadow-sm transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-shine w-full sm:flex-1 py-3.5 px-4 rounded-lg text-white font-bold text-base bg-gradient-to-r from-[#1a7a3c] via-[#1e8a44] to-[#156330] hover:from-[#156330] hover:via-[#1a7a3c] hover:to-[#0f4a24] shadow-[0_4px_16px_rgba(26,122,60,0.4)] hover:shadow-[0_6px_22px_rgba(26,122,60,0.55)] ring-1 ring-white/20 hover:ring-white/35 transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer"
                >
                  Save &amp; Continue
                </button>
              </div>
            </form>
          </div>
        )}

        {/* ================= STEP 3: ADDRESS DETAILS ================= */}
        {step === "address" && (
          <div className="space-y-5">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setStep("employment")}
                className="p-1 rounded-lg text-gray-400 hover:text-gray-700"
              >
                <ArrowLeft size={18} />
              </button>
              <div>
                <h3 className="text-xl font-bold text-gray-900 tracking-tight">
                  Address Details
                </h3>
                <p className="text-xs text-gray-500">
                  Where do you currently reside?
                </p>
              </div>
            </div>

            <form onSubmit={handleAddressSubmit} className="space-y-4">
              {/* Address Line 1 */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Address Line 1 (Flat / House / Building) <span className="text-red-500 font-bold ml-1">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={addressLine1}
                  onChange={(e) => {
                    setAddressLine1(e.target.value);
                    if (errors.addressLine1) setErrors((prev) => ({ ...prev, addressLine1: "" }));
                  }}
                  placeholder="Enter house / flat / building name..."
                  className={`w-full px-3.5 py-3 border rounded-lg text-sm font-medium text-gray-900 focus:outline-none focus:ring-2 transition-all bg-gray-50/50 ${
                    errors.addressLine1 ? "border-red-500 focus:border-red-500 focus:ring-red-100" : "border-gray-200 focus:border-green-600 focus:ring-green-100"
                  }`}
                />
                {errors.addressLine1 && (
                  <p className="text-[11px] text-red-600 mt-1 font-medium">{errors.addressLine1}</p>
                )}
              </div>

              {/* Address Line 2 */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Address Line 2 (Street / Area / Locality) <span className="text-red-500 font-bold ml-1">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={addressLine2}
                  onChange={(e) => {
                    setAddressLine2(e.target.value);
                    if (errors.addressLine2) setErrors((prev) => ({ ...prev, addressLine2: "" }));
                  }}
                  placeholder="Enter street, area, or landmark..."
                  className={`w-full px-3.5 py-3 border rounded-lg text-sm font-medium text-gray-900 focus:outline-none focus:ring-2 transition-all bg-gray-50/50 ${
                    errors.addressLine2 ? "border-red-500 focus:border-red-500 focus:ring-red-100" : "border-gray-200 focus:border-green-600 focus:ring-green-100"
                  }`}
                />
                {errors.addressLine2 && (
                  <p className="text-[11px] text-red-600 mt-1 font-medium">{errors.addressLine2}</p>
                )}
              </div>

              {/* City (full width as in Image 06) */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  City <span className="text-red-500 font-bold ml-1">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => {
                    setCity(e.target.value.replace(/[^a-zA-Z\s]/g, ""));
                    if (errors.city) setErrors((prev) => ({ ...prev, city: "" }));
                  }}
                  placeholder="Enter your city name..."
                  className={`w-full px-3.5 py-3 border rounded-lg text-sm font-medium text-gray-900 focus:outline-none focus:ring-2 transition-all bg-gray-50/50 ${
                    errors.city ? "border-red-500 focus:border-red-500 focus:ring-red-100" : "border-gray-200 focus:border-green-600 focus:ring-green-100"
                  }`}
                />
                {errors.city && (
                  <p className="text-[11px] text-red-600 mt-1 font-medium">{errors.city}</p>
                )}
              </div>

              {/* State & Pincode side-by-side matching Image 06 */}
              <div className="grid grid-cols-2 gap-3">
                {/* State */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    State <span className="text-red-500 font-bold ml-1">*</span>
                  </label>
                  <div className="relative">
                    <select
                      value={state}
                      onChange={(e) => {
                        setState(e.target.value);
                        if (errors.state) setErrors((prev) => ({ ...prev, state: "" }));
                      }}
                      className="w-full px-3.5 py-3 border border-gray-200 rounded-lg text-sm font-medium text-gray-900 appearance-none bg-gray-50/50 focus:outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100 transition-all pr-8"
                    >
                      {INDIAN_STATES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      size={16}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
                    />
                  </div>
                  {errors.state && (
                    <p className="text-[11px] text-red-600 mt-1 font-medium">{errors.state}</p>
                  )}
                </div>

                {/* Pincode */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Pincode <span className="text-red-500 font-bold ml-1">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    value={pincode}
                    onChange={(e) => {
                      setPincode(e.target.value.replace(/\D/g, "").slice(0, 6));
                      if (errors.pincode) setErrors((prev) => ({ ...prev, pincode: "" }));
                    }}
                    placeholder="Enter 6-digit pincode..."
                    className={`w-full px-3.5 py-3 border rounded-lg text-sm font-medium text-gray-900 focus:outline-none focus:ring-2 transition-all bg-gray-50/50 ${
                      errors.pincode ? "border-red-500 focus:border-red-500 focus:ring-red-100" : "border-gray-200 focus:border-green-600 focus:ring-green-100"
                    }`}
                  />
                  {errors.pincode && (
                    <p className="text-[11px] text-red-600 mt-1 font-medium">{errors.pincode}</p>
                  )}
                </div>
              </div>

              {errors.address && (
                <p className="text-xs text-red-600 font-medium">{errors.address}</p>
              )}

              {/* Save & Continue + Cancel Buttons matching Step 3 */}
              <div className="flex flex-col-reverse sm:flex-row items-center gap-2.5 mt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto px-5 py-3.5 rounded-lg bg-[#1a7a3c] hover:bg-[#156330] text-white font-bold text-sm shadow-sm transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-shine w-full sm:flex-1 py-3.5 px-4 rounded-lg text-white font-bold text-base bg-gradient-to-r from-[#1a7a3c] via-[#1e8a44] to-[#156330] hover:from-[#156330] hover:via-[#1a7a3c] hover:to-[#0f4a24] shadow-[0_4px_16px_rgba(26,122,60,0.4)] hover:shadow-[0_6px_22px_rgba(26,122,60,0.55)] ring-1 ring-white/20 hover:ring-white/35 transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer"
                >
                  Save &amp; Continue
                </button>
              </div>
            </form>
          </div>
        )}

        </div>

        {/* Trust Footer */}
        <div className="pt-3 mt-3 border-t border-gray-100 flex items-center justify-center gap-4 text-gray-500 text-xs font-medium flex-shrink-0">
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
    </div>
  );
}
