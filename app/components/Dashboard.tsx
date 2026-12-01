"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Search,
  Filter,
  CheckCircle,
  Star,
  ExternalLink,
  Info,
  Heart,
  Download,
  Building,
  Clock,
  Percent,
  IndianRupee,
  ShieldCheck,
  User,
  CreditCard,
  PhoneCall,
  LogOut,
  HelpCircle,
  Bookmark,
  Share2,
  FileCheck,
  ChevronDown,
  Calculator,
  LayoutDashboard,
  Grid,
  MessageSquare,
  Sparkles,
  X,
} from "lucide-react";
import {
  FaBuildingColumns,
  FaArrowRightLong,
  FaShieldHalved,
  FaWhatsapp,
} from "react-icons/fa6";
import { Lender, UserProfile } from "../types";
import { LENDERS_DATABASE } from "../data/lenders";

interface DashboardProps {
  userProfile: Partial<UserProfile>;
  onLogout: () => void;
  onEditProfile: () => void;
  onGoHome?: () => void;
}

export default function Dashboard({
  userProfile,
  onLogout,
  onEditProfile,
  onGoHome,
}: DashboardProps) {
  // Navigation tabs matching Image 09
  const [activeNav, setActiveNav] = useState<
    | "dashboard"
    | "my-profile"
    | "matched-lenders"
    | "my-applications"
    | "saved-lenders"
    | "transactions"
    | "support"
  >("dashboard");

  // Filters matching Image 09 tabs
  const [categoryTab, setCategoryTab] = useState<
    "all" | "salaried" | "self-employed" | "personal"
  >("all");
  const [sortOption, setSortOption] = useState<string>("highest-approval");

  const [searchQuery, setSearchQuery] = useState("");
  const [savedLenderIds, setSavedLenderIds] = useState<string[]>([
    "hdfc-bank",
    "bajaj-finserv",
  ]);
  const [appliedLenderIds, setAppliedLenderIds] = useState<string[]>([]);
  const [selectedLenderForDetails, setSelectedLenderForDetails] = useState<Lender | null>(null);
  const [appliedModalLender, setAppliedModalLender] = useState<Lender | null>(null);
  const [visibleCount, setVisibleCount] = useState<number>(8);

  // EMI Calculator in modal
  const [calcAmount, setCalcAmount] = useState<number>(300000);
  const [calcTenureYears, setCalcTenureYears] = useState<number>(3);

  const toggleSaveLender = (id: string) => {
    setSavedLenderIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleApplyNow = (lender: Lender) => {
    if (!appliedLenderIds.includes(lender.id)) {
      setAppliedLenderIds((prev) => [...prev, lender.id]);
    }
    setAppliedModalLender(lender);
  };

  // Filtered lenders
  const filteredLenders = useMemo(() => {
    let list = [...LENDERS_DATABASE];

    if (activeNav === "saved-lenders") {
      list = list.filter((l) => savedLenderIds.includes(l.id));
    } else if (activeNav === "my-applications") {
      list = list.filter((l) => appliedLenderIds.includes(l.id));
    } else {
      if (categoryTab === "salaried") {
        list = list.filter((l) => l.category === "salaried" || l.category === "all");
      } else if (categoryTab === "self-employed") {
        list = list.filter((l) => l.category === "self-employed" || l.category === "all");
      } else if (categoryTab === "personal") {
        list = list.filter((l) => l.loanType.toLowerCase().includes("personal"));
      }
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (l) =>
          l.name.toLowerCase().includes(q) ||
          l.loanType.toLowerCase().includes(q)
      );
    }

    if (sortOption === "lowest-rate") {
      list.sort((a, b) => a.interestRate - b.interestRate);
    } else if (sortOption === "highest-amount") {
      list.sort((a, b) => b.maxAmount - a.maxAmount);
    } else if (sortOption === "fastest-time") {
      list.sort((a, b) => a.approvalTime.localeCompare(b.approvalTime));
    }

    return list;
  }, [activeNav, categoryTab, sortOption, searchQuery, savedLenderIds, appliedLenderIds]);

  const calculateEmi = (p: number, r: number, y: number) => {
    const monthlyRate = r / 12 / 100;
    const months = y * 12;
    const emi =
      (p * monthlyRate * Math.pow(1 + monthlyRate, months)) /
      (Math.pow(1 + monthlyRate, months) - 1);
    return Math.round(emi);
  };

  // Bank Logos / Colors Helper
  const getBankBranding = (name: string) => {
    const n = name.toLowerCase();
    if (n.includes("hdfc")) return { bg: "bg-blue-900", text: "text-white", border: "border-blue-900", icon: "HDFC" };
    if (n.includes("icici")) return { bg: "bg-orange-600", text: "text-white", border: "border-orange-600", icon: "ICICI" };
    if (n.includes("bajaj")) return { bg: "bg-blue-600", text: "text-white", border: "border-blue-600", icon: "BAJAJ" };
    if (n.includes("kotak")) return { bg: "bg-red-700", text: "text-white", border: "border-red-700", icon: "KOTAK" };
    if (n.includes("axis")) return { bg: "bg-[#97144d]", text: "text-white", border: "border-[#97144d]", icon: "AXIS" };
    if (n.includes("tata")) return { bg: "bg-blue-800", text: "text-white", border: "border-blue-800", icon: "TATA" };
    if (n.includes("sbi")) return { bg: "bg-[#280071]", text: "text-white", border: "border-[#280071]", icon: "SBI" };
    return { bg: "bg-emerald-800", text: "text-white", border: "border-emerald-800", icon: name.substring(0, 4).toUpperCase() };
  };

  return (
    <div className="min-h-screen bg-[#f3f7f4] text-gray-900 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main 2-Column Dashboard Box matching Image 09 */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-200 overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[750px]">

          {/* ================= LEFT SIDEBAR (Matching Image 09) ================= */}
          <div className="lg:col-span-3 bg-white border-r border-gray-100 p-6 flex flex-col justify-between">

            <div className="space-y-6">
              {/* Logo (Clickable to Home) */}
              <div className="flex items-center pb-2">
                <Link
                  href="/"
                  onClick={() => {
                    if (onGoHome) onGoHome();
                  }}
                  className="flex items-center group cursor-pointer"
                  title="MYST Money - Home"
                >
                  <Image
                    src="/logo-2.png"
                    alt="MYST Money"
                    width={140}
                    height={46}
                    className="h-8 w-auto object-contain transition-transform group-hover:scale-105"
                    style={{ width: "auto" }}
                  />
                </Link>
              </div>

              {/* Sidebar Navigation */}
              <nav className="space-y-1.5">
                {[
                  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
                  { id: "my-profile", label: "My Profile", icon: User },
                  { id: "matched-lenders", label: "Matched Lenders", icon: Grid },
                  { id: "my-applications", label: "My Applications", icon: FileCheck },
                  { id: "saved-lenders", label: "Saved Lenders", icon: Bookmark },
                  { id: "transactions", label: "Transactions", icon: CreditCard },
                  { id: "support", label: "Support", icon: HelpCircle },
                ].map((item) => {
                  const Icon = item.icon;
                  const isActive = activeNav === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveNav(item.id as any)}
                      className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all text-left cursor-pointer ${isActive
                        ? "bg-gradient-to-r from-[#1a7a3c] to-[#156330] text-white shadow-[0_4px_12px_rgba(26,122,60,0.35)] ring-1 ring-white/20"
                        : "text-gray-600 hover:text-[#1a7a3c] hover:bg-emerald-50/80"
                        }`}
                    >
                      <Icon size={17} />
                      <span>{item.label}</span>
                    </button>
                  );
                })}

                {/* Logout Button */}
                <button
                  onClick={onLogout}
                  className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-gray-500 hover:text-red-600 hover:bg-red-50/80 transition-colors text-left pt-2 cursor-pointer"
                >
                  <LogOut size={17} />
                  <span>Logout</span>
                </button>
              </nav>
            </div>

            {/* Need Help Card at Bottom of Sidebar (Matching Image 09) */}
            <div className="mt-8 p-4 rounded-2xl bg-[#f2faf5] border border-green-200/80 text-left space-y-2">
              <h5 className="text-xs font-bold text-gray-900">Need Help?</h5>
              <p className="text-[11px] text-gray-500 leading-relaxed">
                Our support team is available 24/7
              </p>
              <a
                href="https://wa.me/919876543210?text=Hi%20MYST,%20I%20need%20help%20with%20my%20loan%20match"
                target="_blank"
                rel="noreferrer"
                className="w-full mt-2 py-2 px-3 rounded-xl bg-white border border-green-300 text-green-800 font-bold text-xs flex items-center justify-center gap-1.5 hover:bg-green-50 transition-colors shadow-xs"
              >
                <MessageSquare size={13} />
                <span>Chat with us</span>
              </a>
            </div>

          </div>

          {/* ================= RIGHT MAIN AREA (Matching Image 09) ================= */}
          <div className="lg:col-span-9 p-6 sm:p-8 flex flex-col justify-between">

            {activeNav === "dashboard" || activeNav === "matched-lenders" ? (
              <div className="space-y-6">

                {/* Header */}
                <div className="space-y-1 text-left">
                  <h1 className="text-2xl font-black text-gray-900 tracking-tight">
                    Matched Lenders
                  </h1>
                  <p className="text-xs sm:text-sm text-gray-500">
                    Here are the best lenders for you based on your profile.
                  </p>
                </div>

                {/* Filter Tabs & Sort Row matching Image 09 */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-gray-100">

                  {/* Category Pills */}
                  <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-1 sm:pb-0">
                    {[
                      { id: "all", label: `All Lenders (${LENDERS_DATABASE.length})` },
                      { id: "salaried", label: "Salaried Loans (10)" },
                      { id: "self-employed", label: "Self Employed Loans (6)" },
                      { id: "personal", label: "Personal Loans (4)" },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setCategoryTab(tab.id as any)}
                        className={`px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${categoryTab === tab.id
                          ? "bg-gradient-to-r from-[#1a7a3c] to-[#156330] text-white shadow-[0_2px_10px_rgba(26,122,60,0.35)] ring-1 ring-white/20"
                          : "bg-gray-100 text-gray-600 hover:bg-gray-200/80 hover:text-gray-900"
                          }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  {/* Sort Dropdown */}
                  <div className="relative">
                    <select
                      value={sortOption}
                      onChange={(e) => setSortOption(e.target.value)}
                      className="px-3.5 py-1.5 pr-8 rounded-xl text-xs font-semibold text-gray-700 bg-white border border-gray-200 appearance-none focus:outline-none focus:border-green-600 cursor-pointer shadow-xs"
                    >
                      <option value="highest-approval">Highest Approval</option>
                      <option value="lowest-rate">Lowest Interest Rate</option>
                      <option value="highest-amount">Highest Loan Amount</option>
                      <option value="fastest-time">Fastest Approval</option>
                    </select>
                    <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                  </div>

                </div>

                {/* Table matching Image 09 */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-gray-200 text-[11px] font-bold uppercase tracking-wider text-gray-400">
                        <th className="py-3 px-3">Lender</th>
                        <th className="py-3 px-3">Loan Amount</th>
                        <th className="py-3 px-3">Interest Rate (p.a.)</th>
                        <th className="py-3 px-3">Approval Time</th>
                        <th className="py-3 px-3 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {filteredLenders.slice(0, visibleCount).map((lender) => {
                        const brand = getBankBranding(lender.name);
                        const isApplied = appliedLenderIds.includes(lender.id);

                        return (
                          <tr
                            key={lender.id}
                            className="hover:bg-gray-50/80 transition-colors group"
                          >
                            {/* Lender Column */}
                            <td className="py-4 px-3">
                              <div className="flex items-center gap-3">
                                {/* Bank Official Logo with Fallback */}
                                <div className="w-10 h-10 rounded-xl bg-white border border-gray-200/90 shadow-xs flex items-center justify-center p-1.5 flex-shrink-0 overflow-hidden relative group-hover:border-green-400 transition-colors">
                                  {lender.logo ? (
                                    <img
                                      src={lender.logo}
                                      alt={lender.name}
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
                                    className={`w-full h-full rounded-lg items-center justify-center font-black text-xs ${brand.bg} ${brand.text}`}
                                  >
                                    {brand.icon.substring(0, 3)}
                                  </div>
                                </div>
                                <div>
                                  <div className="font-bold text-sm text-gray-900 group-hover:text-green-700 transition-colors">
                                    {lender.name}
                                  </div>
                                  <div className="text-[11px] text-gray-400 font-medium">
                                    {lender.loanType}
                                  </div>
                                </div>
                              </div>
                            </td>

                            {/* Loan Amount Column */}
                            <td className="py-4 px-3 text-xs sm:text-sm font-semibold text-gray-800 whitespace-nowrap">
                              ₹{lender.minAmount.toLocaleString()} – ₹{lender.maxAmount.toLocaleString()}
                            </td>

                            {/* Interest Rate Column */}
                            <td className="py-4 px-3 text-xs sm:text-sm font-bold text-gray-900 whitespace-nowrap">
                              {lender.interestRate}%
                            </td>

                            {/* Approval Time Column */}
                            <td className="py-4 px-3 text-xs text-gray-600 whitespace-nowrap">
                              {lender.approvalTime}
                            </td>

                            {/* Action Buttons Column */}
                            <td className="py-4 px-3 text-right whitespace-nowrap">
                              <div className="inline-flex items-center gap-2">
                                <button
                                  onClick={() => {
                                    setSelectedLenderForDetails(lender);
                                    setCalcAmount(Math.min(300000, lender.maxAmount));
                                  }}
                                  className="text-xs font-bold text-[#1a7a3c] hover:text-[#156330] hover:bg-emerald-50 px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer"
                                >
                                  View Details
                                </button>
                                <button
                                  onClick={() => handleApplyNow(lender)}
                                  className={`px-4 py-2 rounded-xl text-xs font-bold shadow-[0_2px_10px_rgba(26,122,60,0.3)] hover:shadow-[0_4px_14px_rgba(26,122,60,0.5)] ring-1 ring-white/20 transition-all transform hover:-translate-y-0.5 active:translate-y-0 active:scale-95 cursor-pointer ${isApplied
                                    ? "bg-gray-800 text-white shadow-none ring-0"
                                    : "bg-gradient-to-r from-[#1a7a3c] to-[#156330] text-white hover:from-[#156330] hover:to-[#0f4a24]"
                                    }`}
                                >
                                  {isApplied ? "Applied ✓" : "Apply Now"}
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Load More Lenders Button matching Image 09 */}
                {visibleCount < filteredLenders.length && (
                  <div className="pt-6 text-center">
                    <button
                      onClick={() => setVisibleCount((prev) => prev + 8)}
                      className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl border border-gray-300 text-gray-700 text-xs font-bold hover:bg-emerald-50 hover:border-[#1a7a3c] hover:text-[#1a7a3c] transition-all shadow-xs cursor-pointer"
                    >
                      <span>Load More Lenders</span>
                      <ChevronDown size={14} />
                    </button>
                  </div>
                )}

              </div>
            ) : null}

            {/* Profile Tab */}
            {activeNav === "my-profile" && (
              <div className="space-y-6 text-left max-w-2xl">
                <div className="flex items-center justify-between pb-4 border-b border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-green-100 text-green-800 font-black text-xl flex items-center justify-center">
                      {(userProfile.fullName || "User").charAt(0)}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">
                        {userProfile.fullName || "Rahul Sharma"}
                      </h3>
                      <p className="text-xs text-gray-500">
                        +91 {userProfile.mobile || "9876543210"} • Verified Profile
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={onEditProfile}
                    className="text-xs font-semibold text-green-700 bg-green-50 px-3 py-1.5 rounded-xl hover:bg-green-100"
                  >
                    Edit Profile
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-200">
                    <span className="text-gray-400 block mb-1">PAN Card</span>
                    <span className="font-bold text-gray-800">{userProfile.panNumber || "ABCDE1234F"}</span>
                  </div>
                  <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-200">
                    <span className="text-gray-400 block mb-1">Aadhaar</span>
                    <span className="font-bold text-gray-800">{userProfile.aadhaarNumber || "1234 5678 9012"}</span>
                  </div>
                  <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-200">
                    <span className="text-gray-400 block mb-1">Employment</span>
                    <span className="font-bold text-gray-800 capitalize">{userProfile.employmentType || "Salaried"}</span>
                  </div>
                  <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-200">
                    <span className="text-gray-400 block mb-1">Income Bracket</span>
                    <span className="font-bold text-gray-800">{userProfile.monthlyIncome || "₹50,000 – ₹1,00,000"}</span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#eef8f2] border border-green-200 text-xs flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle size={18} className="text-green-700" />
                    <span className="font-semibold text-green-900">₹99 Assessment Fee Paid (Unlocked)</span>
                  </div>
                  <span className="font-mono text-green-800 font-bold">{userProfile.paymentId || "PAY_MYST_99"}</span>
                </div>
              </div>
            )}

            {/* Transactions Tab */}
            {activeNav === "transactions" && (
              <div className="space-y-4 text-left max-w-xl">
                <h3 className="text-lg font-bold text-gray-900">Transactions & Invoices</h3>
                <div className="p-5 rounded-2xl border border-gray-200 bg-white space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] font-bold text-green-700 bg-green-50 px-2 py-0.5 rounded-full">
                        Success
                      </span>
                      <h4 className="text-sm font-bold text-gray-900 mt-1">Lender Assessment Fee</h4>
                      <p className="text-xs text-gray-400">ID: {userProfile.paymentId || "pay_myst_8839"}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-black text-gray-900">₹99.00</div>
                      <span className="text-[10px] text-gray-400">Paid via UPI</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Support Tab */}
            {activeNav === "support" && (
              <div className="space-y-4 text-left max-w-xl">
                <h3 className="text-lg font-bold text-gray-900">Help & Support</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl border border-gray-200 bg-white text-center space-y-2">
                    <PhoneCall size={20} className="mx-auto text-green-700" />
                    <div className="text-xs font-bold text-gray-900">1800-419-MYST</div>
                    <p className="text-[11px] text-gray-500">Toll-free customer care</p>
                  </div>
                  <div className="p-4 rounded-2xl border border-gray-200 bg-white text-center space-y-2">
                    <FaWhatsapp size={22} className="mx-auto text-green-600" />
                    <div className="text-xs font-bold text-gray-900">WhatsApp Help</div>
                    <p className="text-[11px] text-gray-500">Instant chat advisor</p>
                  </div>
                </div>
              </div>
            )}

          </div>

        </div>

      </div>

      {/* ================= VIEW DETAILS MODAL ================= */}
      {selectedLenderForDetails && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in-up">
          <div className="relative w-full max-w-[540px] bg-white rounded-3xl shadow-2xl p-6 sm:p-7 border border-gray-100 overflow-hidden max-h-[90vh] overflow-y-auto">

            <button
              onClick={() => setSelectedLenderForDetails(null)}
              className="absolute top-5 right-5 text-gray-400 hover:text-gray-600 p-1.5 rounded-full hover:bg-gray-100 transition-colors"
            >
              <X size={20} />
            </button>

            <div className="flex items-center gap-3.5 pb-4 border-b border-gray-100">
              <div className="w-12 h-12 rounded-xl bg-white border border-gray-200 p-1.5 flex items-center justify-center overflow-hidden flex-shrink-0 shadow-xs relative">
                {selectedLenderForDetails.logo ? (
                  <img
                    src={selectedLenderForDetails.logo}
                    alt={selectedLenderForDetails.name}
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                      const fallback = e.currentTarget.nextElementSibling as HTMLElement;
                      if (fallback) fallback.style.display = "flex";
                    }}
                  />
                ) : null}
                <div
                  style={{ display: selectedLenderForDetails.logo ? "none" : "flex" }}
                  className="w-full h-full rounded-lg bg-green-50 text-green-800 font-black text-sm items-center justify-center"
                >
                  {selectedLenderForDetails.name.substring(0, 3).toUpperCase()}
                </div>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">{selectedLenderForDetails.name}</h3>
                <p className="text-xs text-gray-500">{selectedLenderForDetails.loanType} • RBI Regulated</p>
              </div>
            </div>

            <div className="space-y-4 pt-4">
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 bg-gray-50 rounded-xl border border-gray-200">
                  <span className="text-gray-400 block mb-0.5">Interest Rate</span>
                  <span className="font-extrabold text-[#1a7a3c] text-sm">{selectedLenderForDetails.interestRateDisplay}</span>
                </div>
                <div className="p-3 bg-gray-50 rounded-xl border border-gray-200">
                  <span className="text-gray-400 block mb-0.5">Processing Fee</span>
                  <span className="font-bold text-gray-800 text-sm">{selectedLenderForDetails.processingFee}</span>
                </div>
              </div>

              {/* EMI Calculator */}
              <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-gray-700">Estimated EMI</span>
                  <span className="font-black text-green-700">
                    ₹{calculateEmi(calcAmount, selectedLenderForDetails.interestRate, calcTenureYears).toLocaleString()} / month
                  </span>
                </div>
                <input
                  type="range"
                  min={selectedLenderForDetails.minAmount}
                  max={selectedLenderForDetails.maxAmount}
                  step={10000}
                  value={calcAmount}
                  onChange={(e) => setCalcAmount(Number(e.target.value))}
                  className="w-full accent-green-600 h-1.5 bg-gray-200 rounded-lg cursor-pointer"
                />
              </div>

              <button
                onClick={() => {
                  handleApplyNow(selectedLenderForDetails);
                  setSelectedLenderForDetails(null);
                }}
                className="btn-shine w-full py-3.5 px-4 rounded-xl text-white font-bold text-xs bg-gradient-to-r from-[#1a7a3c] via-[#1e8a44] to-[#156330] hover:from-[#156330] hover:to-[#0f4a24] shadow-[0_4px_14px_rgba(26,122,60,0.35)] ring-1 ring-white/20 transform hover:-translate-y-0.5 active:scale-95 transition-all cursor-pointer"
              >
                Apply Directly at {selectedLenderForDetails.name} &rarr;
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ================= APPLICATION MODAL ================= */}
      {appliedModalLender && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in-up">
          <div className="relative w-full max-w-[420px] bg-white rounded-3xl shadow-2xl p-6 sm:p-7 border border-gray-100 text-center space-y-4">
            <div className="w-12 h-12 bg-green-100 text-green-800 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle size={28} />
            </div>
            <h3 className="text-lg font-bold text-gray-900">Application Initiated!</h3>
            <p className="text-xs text-gray-600">
              Your profile has been forwarded to <strong>{appliedModalLender.name}</strong> under MYST Fast-Track protocol.
            </p>
            <a
              href={appliedModalLender.applyUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-shine w-full py-3.5 px-4 rounded-xl text-white font-bold text-xs bg-gradient-to-r from-[#1a7a3c] via-[#1e8a44] to-[#156330] hover:from-[#156330] hover:to-[#0f4a24] shadow-[0_4px_14px_rgba(26,122,60,0.35)] ring-1 ring-white/20 transform hover:-translate-y-0.5 active:scale-95 transition-all block text-center"
            >
              Continue to {appliedModalLender.name} Portal &rarr;
            </a>
            <button
              onClick={() => setAppliedModalLender(null)}
              className="text-xs text-gray-500 font-semibold hover:text-gray-800"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
