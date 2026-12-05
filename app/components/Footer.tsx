"use client";

import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, Lock, CheckCircle2, ArrowRight } from "lucide-react";
import {
  FaWhatsapp,
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
  FaXTwitter,
  FaYoutube,
  FaBuildingColumns,
  FaShieldHalved,
  FaCircleCheck,
} from "react-icons/fa6";

interface FooterProps {
  onOpenLegal: (type: "privacy" | "terms") => void;
  onOpenContact?: () => void;
  onOpenCategory?: (id: string) => void;
}

export default function Footer({ onOpenLegal, onOpenContact, onOpenCategory }: FooterProps) {
  return (
    <div className="relative w-full">
      
      {/* =========================================================================
          SECTION 11: TRUST AND SECURITY FOOTER (Exact match to User Image 11)
          ========================================================================= */}
      <section className="bg-[#f7faf8] border-t border-b border-gray-200/90 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Pillar 1: RBI Registered Lenders Only */}
          <div className="flex items-center gap-4 text-left group">
            <div className="w-12 h-12 rounded-2xl bg-white border border-green-200 text-[#1a7a3c] flex items-center justify-center flex-shrink-0 shadow-xs group-hover:scale-105 transition-transform">
              <FaBuildingColumns size={24} />
            </div>
            <div>
              <p className="text-sm font-extrabold text-slate-950 tracking-tight">
                RBI Registered Lenders Only
              </p>
              <p className="text-xs text-slate-700 mt-0.5 font-semibold leading-relaxed">
                We work only with RBI registered Banks & NBFCs
              </p>
            </div>
          </div>

          {/* Pillar 2: Your Data, Your Control */}
          <div className="flex items-center gap-4 text-left group">
            <div className="w-12 h-12 rounded-2xl bg-white border border-green-200 text-[#1a7a3c] flex items-center justify-center flex-shrink-0 shadow-xs group-hover:scale-105 transition-transform">
              <FaShieldHalved size={24} />
            </div>
            <div>
              <p className="text-sm font-extrabold text-slate-950 tracking-tight">
                Your Data, Your Control
              </p>
              <p className="text-xs text-slate-700 mt-0.5 font-semibold leading-relaxed">
                We don't sell or share your data with anyone
              </p>
            </div>
          </div>

          {/* Pillar 3: Transparent & Reliable */}
          <div className="flex items-center gap-4 text-left group">
            <div className="w-12 h-12 rounded-2xl bg-white border border-green-200 text-[#1a7a3c] flex items-center justify-center flex-shrink-0 shadow-xs group-hover:scale-105 transition-transform">
              <FaCircleCheck size={24} />
            </div>
            <div>
              <p className="text-sm font-extrabold text-slate-950 tracking-tight">
                Transparent & Reliable
              </p>
              <p className="text-xs text-slate-700 mt-0.5 font-semibold leading-relaxed">
                No hidden charges. No false promises.
              </p>
            </div>
          </div>

        </div>
      </section>


      {/* =========================================================================
          MAIN FOOTER: SYLGRIN-STYLE ORGANIC CURVED SHAPES & SLEEK DARK FINTECH
          (Exact match to User Image 12 - Sylgrin footer layout)
          ========================================================================= */}
      <footer className="relative bg-[#040906] text-gray-300 pt-16 sm:pt-20 pb-10 overflow-hidden">
        
        {/* Sylgrin-Inspired Organic Curved Arc Shapes in Background */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          
          {/* Left sweeping circular arc */}
          <div
            className="absolute -left-64 -top-40 w-[620px] h-[620px] rounded-full border-[60px] border-emerald-950/40 opacity-70"
            style={{
              background: "radial-gradient(circle, rgba(6,78,59,0.25) 0%, rgba(4,9,6,0) 70%)",
            }}
          />

          {/* Center-left subtle organic wave shape */}
          <div
            className="absolute left-1/4 -bottom-60 w-[700px] h-[700px] rounded-full border-[80px] border-[#062817]/35"
            style={{
              background: "radial-gradient(circle, rgba(16,185,129,0.06) 0%, transparent 70%)",
            }}
          />

          {/* Right sweeping circular arc matching Sylgrin's right convex circle */}
          <div
            className="absolute -right-48 -bottom-32 w-[680px] h-[680px] rounded-full border-[70px] border-emerald-950/45 opacity-60"
            style={{
              background: "radial-gradient(circle, rgba(5,150,105,0.12) 0%, transparent 65%)",
            }}
          />

          {/* Horizontal ambient glow line */}
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Main 4-Column Grid matching Sylgrin layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-16 border-b border-gray-800/80">
            
            {/* Column 1: Brand Overview */}
            <div className="lg:col-span-4 space-y-6">
              
              {/* Logo (Clickable with Official Logo Image) */}
              <div className="space-y-3">
                <Link
                  href="/"
                  className="inline-flex items-center group cursor-pointer"
                  title="MYST Money - Back to Home"
                >
                  <div className="bg-white px-3.5 py-2 rounded-2xl shadow-lg border border-white/20 transition-all duration-300 group-hover:scale-105 group-hover:shadow-emerald-500/25">
                    <Image
                      src="/logo-2.png"
                      alt="MYST Money"
                      width={160}
                      height={52}
                      className="h-8 sm:h-9 w-auto object-contain"
                      style={{ width: "auto" }}
                    />
                  </div>
                </Link>
                <p className="text-xs text-emerald-400 font-semibold tracking-wider uppercase">
                  Lender Discovery Platform
                </p>
              </div>

              {/* Tagline */}
              <p className="text-sm text-gray-400 max-w-sm leading-relaxed">
                Empowering Indian borrowers with transparent, algorithmic lender matching — one verified loan at a time.
              </p>

            </div>

            {/* Column 2: COMPANY Links (Matching Sylgrin "COMPANY" column) */}
            <div className="lg:col-span-2 space-y-4">
              <p className="text-xs font-extrabold uppercase tracking-widest text-white">
                COMPANY
              </p>
              <ul className="space-y-2.5 text-xs text-gray-400 font-medium">
                <li>
                  <Link href="/about" className="hover:text-emerald-400 transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/loan-categories" className="hover:text-emerald-400 transition-colors">
                    Services
                  </Link>
                </li>
                <li>
                  <Link href="/how-it-works" className="hover:text-emerald-400 transition-colors">
                    How It Works
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="hover:text-emerald-400 transition-colors">
                    Blog & Guides
                  </Link>
                </li>
                <li>
                  <Link href="/why-myst" className="hover:text-emerald-400 transition-colors">
                    Why MYST
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-emerald-400 transition-colors">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="/privacy-policy" className="hover:text-emerald-400 transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-emerald-400 transition-colors">
                    Terms & Conditions
                  </Link>
                </li>
                <li>
                  <Link href="/refund-policy" className="hover:text-emerald-400 transition-colors">
                    Refund Policy
                  </Link>
                </li>
                <li>
                  <Link href="/grievance" className="hover:text-emerald-400 transition-colors">
                    Grievance Officer
                  </Link>
                </li>
                <li>
                  <Link href="/security" className="hover:text-emerald-400 transition-colors">
                    Security & Encryption
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className="hover:text-emerald-400 transition-colors">
                    FAQs
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: SERVICES Links (Matching Sylgrin "SERVICES" column) */}
            <div className="lg:col-span-3 space-y-4">
              <p className="text-xs font-extrabold uppercase tracking-widest text-white">
                SERVICES
              </p>
              <ul className="space-y-2.5 text-xs text-gray-400 font-medium">
                <li>
                  <Link
                    href="/loan-categories/salaried"
                    className="hover:text-emerald-400 transition-colors block text-left"
                  >
                    Salaried Personal Loans
                  </Link>
                </li>
                <li>
                  <Link
                    href="/loan-categories/business"
                    className="hover:text-emerald-400 transition-colors block text-left"
                  >
                    MSME & Business Loans
                  </Link>
                </li>
                <li>
                  <Link
                    href="/loan-categories/instant"
                    className="hover:text-emerald-400 transition-colors block text-left"
                  >
                    Instant Cash (10-Min Transfer)
                  </Link>
                </li>
                <li>
                  <Link
                    href="/loan-categories/personal"
                    className="hover:text-emerald-400 transition-colors block text-left"
                  >
                    All-Purpose Personal Loans
                  </Link>
                </li>
                <li>
                  <Link
                    href="/loan-categories/home"
                    className="hover:text-emerald-400 transition-colors block text-left"
                  >
                    Home Loans & Balance Transfer
                  </Link>
                </li>
                <li>
                  <Link
                    href="/loan-categories/gold"
                    className="hover:text-emerald-400 transition-colors block text-left"
                  >
                    Gold Loans (Instant Valuation)
                  </Link>
                </li>
                <li>
                  <Link
                    href="/loan-categories/education"
                    className="hover:text-emerald-400 transition-colors block text-left"
                  >
                    Education Loans (Domestic &amp; Abroad)
                  </Link>
                </li>
                <li>
                  <Link
                    href="/loan-categories/lap"
                    className="hover:text-emerald-400 transition-colors block text-left"
                  >
                    Loan Against Property (LAP)
                  </Link>
                </li>
                <li>
                  <Link
                    href="/loan-categories"
                    className="hover:text-emerald-400 transition-colors block text-left"
                  >
                    All Loan Categories
                  </Link>
                </li>
                <li>
                  <Link
                    href="/lenders"
                    className="hover:text-emerald-400 transition-colors block text-left"
                  >
                    Algorithmic Lender Matching
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#emi-calculator"
                    className="hover:text-emerald-400 transition-colors block text-left"
                  >
                    EMI Calculator Tool
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 4: GET IN TOUCH (Matching Sylgrin "GET IN TOUCH" column) */}
            <div className="lg:col-span-3 space-y-4">
              <p className="text-xs font-extrabold uppercase tracking-widest text-white">
                GET IN TOUCH
              </p>
              
              <div className="space-y-2.5 text-xs text-gray-300 font-mono">
                <div>
                  <a href="tel:+919467101648" className="hover:text-emerald-400 transition-colors block">
                    +91 9467101648
                  </a>
                </div>
                <div>
                  <a href="mailto:contact@mystmoney.in" className="hover:text-emerald-400 transition-colors block">
                    contact@mystmoney.in
                  </a>
                </div>
                <p className="text-[11px] text-gray-400 leading-relaxed font-sans pt-1">
                  167, Rattakhera, PO Kuttabadh, Sirsa, Haryana, 125055, India
                </p>
              </div>

              {/* Start a Conversation Button linking reliably from all pages */}
              <div className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-gray-700 bg-white/5 hover:bg-emerald-500 hover:border-emerald-500 hover:text-black text-white text-xs font-bold transition-all"
                >
                  <span>Start a Conversation</span>
                  <ArrowRight size={13} />
                </Link>
              </div>

              {/* Social Media Row matching Sylgrin icons */}
              <div className="pt-2 flex items-center gap-3">
                <a
                  href="https://wa.me/919467101648"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500 hover:text-black flex items-center justify-center transition-all shadow-xs"
                  aria-label="WhatsApp"
                >
                  <FaWhatsapp size={15} />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-white/10 text-gray-300 hover:bg-pink-600 hover:text-white flex items-center justify-center transition-all shadow-xs"
                  aria-label="Instagram"
                >
                  <FaInstagram size={14} />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-white/10 text-gray-300 hover:bg-blue-600 hover:text-white flex items-center justify-center transition-all shadow-xs"
                  aria-label="Facebook"
                >
                  <FaFacebookF size={14} />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-white/10 text-gray-300 hover:bg-blue-500 hover:text-white flex items-center justify-center transition-all shadow-xs"
                  aria-label="LinkedIn"
                >
                  <FaLinkedinIn size={14} />
                </a>
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-white/10 text-gray-300 hover:bg-white hover:text-black flex items-center justify-center transition-all shadow-xs"
                  aria-label="X (Twitter)"
                >
                  <FaXTwitter size={14} />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-white/10 text-gray-300 hover:bg-red-600 hover:text-white flex items-center justify-center transition-all shadow-xs"
                  aria-label="YouTube"
                >
                  <FaYoutube size={14} />
                </a>
              </div>

            </div>

          </div>

          {/* =========================================================================
              WE ACCEPT / PAYMENT METHODS STRIP (Official Razorpay Gateway Partners)
              ========================================================================= */}
          <div className="py-8 border-b border-gray-800/80">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-5">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-xs font-mono font-bold tracking-widest text-emerald-400 uppercase">
                  WE ACCEPT ALL MAJOR PAYMENT METHODS
                </span>
                <span className="text-[11px] text-gray-400 hidden md:inline">
                  • 100% Secure Checkout via Razorpay
                </span>
              </div>

              {/* Trust Badges */}
              <div className="flex items-center gap-2.5 text-xs text-gray-400 flex-wrap">
                <span className="inline-flex items-center gap-1.5 text-emerald-300 font-medium bg-emerald-950/50 px-3 py-1 rounded-full border border-emerald-500/30 text-[11px]">
                  <ShieldCheck size={13} className="text-emerald-400" />
                  PCI-DSS Level 1 Certified
                </span>
                <span className="inline-flex items-center gap-1.5 text-gray-300 font-medium bg-white/5 px-3 py-1 rounded-full border border-white/10 text-[11px]">
                  <Lock size={12} className="text-emerald-400" />
                  256-Bit Bank Grade SSL
                </span>
                <span className="inline-flex items-center gap-1.5 text-slate-200 font-medium bg-white/5 px-3 py-1 rounded-full border border-white/15 text-[11px]">
                  <CheckCircle2 size={13} className="text-emerald-400" />
                  RBI Compliant Escrow
                </span>
              </div>
            </div>

            {/* Authentic Payment Badges Grid */}
            <div className="flex items-center gap-2.5 sm:gap-3 flex-wrap">
              
              {/* 1. UPI */}
              <div
                className="h-10 px-3.5 rounded-xl bg-white border border-gray-200/90 shadow-sm flex items-center justify-center hover:scale-105 transition-transform cursor-pointer"
                title="Unified Payments Interface (UPI)"
              >
                <div className="flex items-center gap-1">
                  <span className="font-black text-gray-950 text-sm tracking-tight font-sans">UPI</span>
                  <span className="text-[#097939] font-black text-sm">❯</span>
                </div>
              </div>

              {/* 2. Google Pay */}
              <div
                className="h-10 px-3.5 rounded-xl bg-white border border-gray-200/90 shadow-sm flex items-center justify-center hover:scale-105 transition-transform cursor-pointer"
                title="Google Pay"
              >
                <div className="flex items-center gap-1.5">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      fill="#4285F4"
                    />
                    <path
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      fill="#34A853"
                    />
                    <path
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                      fill="#FBBC05"
                    />
                    <path
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                      fill="#EA4335"
                    />
                  </svg>
                  <span className="font-bold text-gray-700 text-xs tracking-tight">GPay</span>
                </div>
              </div>

              {/* 3. PhonePe */}
              <div
                className="h-10 px-3.5 rounded-xl bg-white border border-gray-200/90 shadow-sm flex items-center justify-center hover:scale-105 transition-transform cursor-pointer"
                title="PhonePe"
              >
                <div className="flex items-center gap-1.5">
                  <div className="w-5 h-5 rounded-full bg-[#5f259f] text-white flex items-center justify-center font-black text-xs">
                    पे
                  </div>
                  <span className="font-extrabold text-[#5f259f] text-xs tracking-tight">PhonePe</span>
                </div>
              </div>

              {/* 4. Paytm */}
              <div
                className="h-10 px-3.5 rounded-xl bg-white border border-gray-200/90 shadow-sm flex items-center justify-center hover:scale-105 transition-transform cursor-pointer"
                title="Paytm"
              >
                <div className="flex items-center text-xs font-black">
                  <span className="text-[#002970]">Pay</span>
                  <span className="text-[#00b9f5]">tm</span>
                </div>
              </div>

              {/* 5. BHIM UPI */}
              <div
                className="h-10 px-3.5 rounded-xl bg-white border border-gray-200/90 shadow-sm flex items-center justify-center hover:scale-105 transition-transform cursor-pointer"
                title="BHIM UPI"
              >
                <div className="flex items-center gap-1">
                  <div className="w-2.5 h-3.5 bg-gradient-to-b from-[#008940] via-[#008940] to-[#f47920] rounded-xs transform -skew-x-12" />
                  <span className="font-black text-[#004f98] text-xs tracking-wider">BHIM</span>
                </div>
              </div>

              {/* 6. VISA */}
              <div
                className="h-10 px-4 rounded-xl bg-white border border-gray-200/90 shadow-sm flex items-center justify-center hover:scale-105 transition-transform cursor-pointer"
                title="Visa Cards"
              >
                <span className="font-black text-[#1a1f71] text-base tracking-wider italic font-sans leading-none">
                  VISA
                </span>
              </div>

              {/* 7. Mastercard */}
              <div
                className="h-10 px-3.5 rounded-xl bg-white border border-gray-200/90 shadow-sm flex items-center justify-center hover:scale-105 transition-transform cursor-pointer"
                title="Mastercard"
              >
                <div className="flex items-center gap-1.5">
                  <div className="flex -space-x-2 items-center">
                    <span className="w-4 h-4 rounded-full bg-[#eb001b] inline-block shadow-xs" />
                    <span className="w-4 h-4 rounded-full bg-[#f79e1b] inline-block opacity-90 shadow-xs" />
                  </div>
                  <span className="font-extrabold text-gray-800 text-[11px] tracking-tight hidden sm:inline">
                    mastercard
                  </span>
                </div>
              </div>

              {/* 8. RuPay */}
              <div
                className="h-10 px-3.5 rounded-xl bg-white border border-gray-200/90 shadow-sm flex items-center justify-center hover:scale-105 transition-transform cursor-pointer"
                title="RuPay Debit & Credit Cards"
              >
                <div className="flex items-center gap-0.5">
                  <span className="font-black text-[#002d62] text-xs tracking-tight">RuPay</span>
                  <span className="text-[#f37021] font-black text-xs">❯</span>
                </div>
              </div>

              {/* 9. American Express (Amex) */}
              <div
                className="h-10 px-3 rounded-xl bg-[#006fcf] border border-blue-400/40 shadow-sm flex items-center justify-center hover:scale-105 transition-transform cursor-pointer"
                title="American Express"
              >
                <span className="font-black text-white text-[11px] tracking-widest font-mono">
                  AMEX
                </span>
              </div>

              {/* 10. Net Banking */}
              <div
                className="h-10 px-3.5 rounded-xl bg-white border border-gray-200/90 shadow-sm flex items-center justify-center hover:scale-105 transition-transform cursor-pointer"
                title="NetBanking across 50+ Indian Banks (SBI, HDFC, ICICI, Axis, Kotak)"
              >
                <div className="flex items-center gap-1.5 text-gray-800">
                  <FaBuildingColumns size={13} className="text-[#1a7a3c]" />
                  <span className="text-[11px] font-bold">50+ Banks NetBanking</span>
                </div>
              </div>

              {/* 11. Razorpay Official Secured Badge */}
              <div
                className="h-10 px-4 rounded-xl bg-gradient-to-r from-[#072654] to-[#0c2340] border border-blue-500/40 shadow-sm flex items-center justify-center gap-2 hover:scale-105 transition-transform cursor-pointer ml-auto"
                title="Secured by Razorpay Payment Gateway"
              >
                <svg className="h-4 w-auto" viewBox="0 0 100 24" fill="none" aria-hidden="true">
                  {/* Razorpay stylized angled R bolt */}
                  <path
                    d="M14.2 2L4 22h5.8l3.6-7.5h5.5l-2.4-5h-3.6l2.1-4.5H22L24.2 2H14.2z"
                    fill="#3395FF"
                  />
                  <text
                    x="28"
                    y="16"
                    fill="#FFFFFF"
                    fontFamily="system-ui, -apple-system, sans-serif"
                    fontSize="11"
                    fontWeight="800"
                    letterSpacing="0.5"
                  >
                    Razorpay
                  </text>
                </svg>
                <span className="text-[9px] font-mono uppercase tracking-wider text-emerald-400 font-bold border-l border-blue-400/30 pl-2">
                  Verified
                </span>
              </div>

            </div>
          </div>
          <div className="py-6 border-b border-gray-900 text-[11px] text-gray-500 leading-relaxed space-y-2">
            <p>
              <strong>Disclaimer:</strong> MYST (MYST Technologies Pvt. Ltd.) is an independent digital loan discovery platform and does not act as a lender, banking institution, or financial guarantor. All credit sanctions, interest rates, disbursals, and tenure determinations are at the sole discretion of partner Scheduled Commercial Banks and RBI-registered NBFCs. MYST charges a flat ₹99 assessment fee solely for profiling technology and algorithmic matching services.
            </p>
          </div>

          {/* Bottom Legal Links, Copyright & Sylgrin Technologies Attribution */}
          <div className="pt-6 flex flex-col items-center justify-center gap-3.5 text-xs text-gray-500 text-center">
            
            {/* 1. Legal Links (Placed ABOVE both Copyright and Sylgrin, Centered on Mobile & Desktop) */}
            <div className="flex flex-wrap items-center justify-center gap-x-3.5 sm:gap-x-5 gap-y-1.5 text-gray-400 text-center w-full">
              <Link href="/privacy-policy" className="hover:text-emerald-400 transition-colors">
                Privacy Policy
              </Link>
              <span className="text-gray-600">•</span>
              <Link href="/terms" className="hover:text-emerald-400 transition-colors">
                Terms
              </Link>
              <span className="text-gray-600">•</span>
              <Link href="/refund-policy" className="hover:text-emerald-400 transition-colors">
                Refunds
              </Link>
              <span className="text-gray-600">•</span>
              <Link href="/grievance" className="hover:text-emerald-400 transition-colors">
                Grievance Officer
              </Link>
              <span className="text-gray-600">•</span>
              <Link href="/security" className="hover:text-emerald-400 transition-colors">
                Security
              </Link>
            </div>

            {/* 2. Copyright & 3. Sylgrin Attribution (Below Legal Links, Centered on Phone, Balanced on Desktop) */}
            <div className="pt-3 border-t border-gray-900/80 w-full flex flex-col sm:flex-row items-center justify-between gap-2.5 text-center text-xs text-gray-500">
              <div className="w-full sm:w-auto text-center sm:text-left">
                © 2026 MYST Technologies Pvt. Ltd. All rights reserved.
              </div>

              {/* Design & Developed by Sylgrin Technologies */}
              <div className="w-full sm:w-auto flex items-center justify-center sm:justify-end gap-1.5 text-gray-400 text-center">
                <span>Design &amp; Developed by</span>
                <a
                  href="https://sylgrin.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-gray-200 hover:text-emerald-400 transition-colors inline-flex items-center gap-1 group"
                  title="Sylgrin Technologies - Custom Web & Software Engineering Worldwide"
                >
                  <span className="text-emerald-400 font-extrabold group-hover:underline">Sylgrin Technologies</span>
                  <span className="text-[10px] text-gray-500 group-hover:text-emerald-400 transition-transform group-hover:translate-x-0.5">↗</span>
                </a>
              </div>
            </div>

          </div>

        </div>

      </footer>
    </div>
  );
}
