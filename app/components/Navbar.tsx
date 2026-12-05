"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, ArrowRight, ShieldCheck, Calculator, Sparkles, Building2, User, Zap, HelpCircle, Lock } from "lucide-react";
import { useAuth } from "../context/AuthContext";

interface NavbarProps {
  onOpenModal?: () => void;
  isLoggedIn?: boolean;
  onLogout?: () => void;
  onGoToDashboard?: () => void;
  onOpenCategory?: (categoryId: string) => void;
  onGoHome?: () => void;
}

export default function Navbar({
  onOpenModal,
  isLoggedIn,
  onLogout,
  onGoToDashboard,
  onOpenCategory,
  onGoHome,
}: NavbarProps) {
  const [activeMenu, setActiveMenu] = useState<"loans" | "discover" | null>(null);
  const [renderedMenu, setRenderedMenu] = useState<"loans" | "discover">("loans");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<"loans" | "discover" | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const navContainerRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const {
    isLoggedIn: authIsLoggedIn,
    logout: authLogout,
    goToDashboard: authGoToDashboard,
    goToHome: authGoToHome,
  } = useAuth();

  const loggedIn = isLoggedIn !== undefined ? isLoggedIn : authIsLoggedIn;
  const handleLogout = onLogout || authLogout;
  const handleGoToDashboard = onGoToDashboard || authGoToDashboard;
  const handleGoToHome = onGoHome || authGoToHome;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Sync renderedMenu when activeMenu opens
  useEffect(() => {
    if (activeMenu) {
      setRenderedMenu(activeMenu);
    }
  }, [activeMenu]);

  // Close mega menu on route change
  useEffect(() => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setActiveMenu(null);
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const openMenuWithIntent = (menu: "loans" | "discover") => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setActiveMenu(menu);
  };

  const scheduleMenuClose = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
    }
    closeTimeoutRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, 180);
  };

  const cancelMenuClose = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  const closeMenuImmediately = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setActiveMenu(null);
  };

  const closeMenu = closeMenuImmediately;

  return (
    <div
      ref={navContainerRef}
      onMouseEnter={cancelMenuClose}
      onMouseLeave={scheduleMenuClose}
      className={`sticky top-0 left-0 right-0 z-50 w-full bg-white select-none transition-all duration-300 border-b ${isScrolled || activeMenu ? "border-gray-200 shadow-sm" : "border-gray-100"
        }`}
    >
      {/* =========================================================================
          TESLA-STYLE ULTRA-THIN SLEEK NAVBAR (Fixed/Sticky at top on scroll)
          ========================================================================= */}
      <header className="w-full">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[58px] sm:h-[62px]">

            {/* Left: Brand Logo (Tesla style - enlarged, high-clarity, beautifully proportioned) */}
            <div className="flex items-center flex-shrink-0">
              <Link
                href="/"
                onClick={handleGoToHome}
                className="flex items-center group cursor-pointer py-1"
                title="MYST Money - Lender Discovery Platform"
              >
                <Image
                  src="/logo-2.png"
                  alt="MYST Money"
                  width={180}
                  height={56}
                  priority
                  className="h-9 sm:h-10 md:h-[42px] w-auto object-contain transition-transform group-hover:scale-105"
                  style={{ width: "auto" }}
                />
              </Link>
            </div>

            {/* Center: Desktop Nav Items (Exact User Order: Home | About | Loans | Lenders | Discover | Why MYST | How It Works | Contact Us) */}
            <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-0.5 xl:gap-1">
              {/* 1. Home */}
              <Link
                href="/"
                onClick={handleGoToHome}
                onMouseEnter={closeMenu}
                className={`px-3 py-1.5 text-[13.5px] font-medium rounded-[4px] transition-colors ${pathname === "/"
                    ? "bg-black/5 text-gray-950 font-semibold"
                    : "text-gray-800 hover:bg-black/5"
                  }`}
              >
                Home
              </Link>

              {/* 2. About */}
              <Link
                href="/about"
                onMouseEnter={closeMenu}
                className={`px-3 py-1.5 text-[13.5px] font-medium rounded-[4px] transition-colors ${pathname === "/about"
                    ? "bg-black/5 text-gray-950 font-semibold"
                    : "text-gray-800 hover:bg-black/5"
                  }`}
              >
                About
              </Link>

              {/* 3. Loans (Triggers Loans Mega Menu) */}
              <button
                type="button"
                onMouseEnter={() => openMenuWithIntent("loans")}
                onClick={() => setActiveMenu(activeMenu === "loans" ? null : "loans")}
                className={`px-3 py-1.5 text-[13.5px] font-medium rounded-[4px] transition-colors cursor-pointer flex items-center gap-1 ${activeMenu === "loans" || pathname?.startsWith("/loan-categories")
                    ? "bg-black/5 text-gray-950 font-semibold"
                    : "text-gray-800 hover:bg-black/5"
                  }`}
              >
                <span>Loans</span>
                <ChevronDown
                  size={12}
                  className={`text-gray-500 transition-transform duration-300 ease-in-out ${activeMenu === "loans" ? "rotate-180 text-[#1a7a3c]" : ""
                    }`}
                />
              </button>

              {/* 4. Lenders Direct Link */}
              <Link
                href="/lenders"
                onMouseEnter={closeMenuImmediately}
                className={`px-3 py-1.5 text-[13.5px] font-medium rounded-[4px] transition-colors flex items-center gap-1.5 ${pathname === "/lenders"
                    ? "bg-black/5 text-gray-950 font-semibold"
                    : "text-gray-800 hover:bg-black/5"
                  }`}
              >
                <span>Lenders</span>
                <span className="px-1.5 py-0.2 rounded-xs bg-emerald-100 text-[#1a7a3c] text-[10px] font-extrabold tracking-tight">
                  38+
                </span>
              </Link>

              {/* 5. Discover (Matches Tesla's Exact Discover Mega Menu) */}
              <button
                type="button"
                onMouseEnter={() => openMenuWithIntent("discover")}
                onClick={() => setActiveMenu(activeMenu === "discover" ? null : "discover")}
                className={`px-3 py-1.5 text-[13.5px] font-medium rounded-[4px] transition-colors cursor-pointer flex items-center gap-1 ${activeMenu === "discover"
                    ? "bg-black/5 text-gray-950 font-semibold"
                    : "text-gray-800 hover:bg-black/5"
                  }`}
              >
                <span>Discover</span>
                <ChevronDown
                  size={12}
                  className={`text-gray-500 transition-transform duration-300 ease-in-out ${activeMenu === "discover" ? "rotate-180 text-[#1a7a3c]" : ""
                    }`}
                />
              </button>

              {/* 6. Why MYST */}
              <Link
                href="/why-myst"
                onMouseEnter={closeMenuImmediately}
                className={`px-3 py-1.5 text-[13.5px] font-medium rounded-[4px] transition-colors ${pathname === "/why-myst"
                    ? "bg-black/5 text-gray-950 font-semibold"
                    : "text-gray-800 hover:bg-black/5"
                  }`}
              >
                Why MYST
              </Link>

              {/* 7. How It Works */}
              <Link
                href="/how-it-works"
                onMouseEnter={closeMenuImmediately}
                className={`px-3 py-1.5 text-[13.5px] font-medium rounded-[4px] transition-colors ${pathname === "/how-it-works"
                    ? "bg-black/5 text-gray-950 font-semibold"
                    : "text-gray-800 hover:bg-black/5"
                  }`}
              >
                How It Works
              </Link>

              {/* 8. Contact Us */}
              <Link
                href="/contact"
                onMouseEnter={closeMenuImmediately}
                className={`px-3 py-1.5 text-[13.5px] font-medium rounded-[4px] transition-colors ${pathname === "/contact"
                    ? "bg-black/5 text-gray-950 font-semibold"
                    : "text-gray-800 hover:bg-black/5"
                  }`}
              >
                Contact Us
              </Link>
            </nav>

            {/* Right: Tesla Sleek Action Buttons */}
            <div className="flex items-center gap-2">
              {loggedIn ? (
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleGoToDashboard}
                    className="h-8 px-4 text-xs font-semibold rounded-[4px] text-white bg-[#1a7a3c] hover:bg-[#156330] shadow-xs active:scale-95 transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <span>My Dashboard</span>
                  </button>
                  <button
                    onClick={handleLogout}
                    className="h-8 px-3 text-xs font-medium text-gray-600 hover:text-black rounded-[4px] hover:bg-black/5 transition-colors cursor-pointer"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <button
                  id="login-btn"
                  onClick={() => {
                    if (onOpenModal) onOpenModal();
                    else handleGoToHome();
                  }}
                  className="h-8.5 px-3.5 sm:px-4 text-xs font-semibold rounded-[4px] text-white bg-[#1a7a3c] hover:bg-[#156330] shadow-xs active:scale-95 transition-all cursor-pointer flex items-center gap-1.5"
                  title="Login to unlock confidential pre-approved lenders and rates"
                >
                  <Lock size={12} className="text-emerald-200" />
                  <span>Login to Unlock</span>
                </button>
              )}

              {/* Mobile menu animated hamburger button */}
              <button
                className="lg:hidden w-10 h-10 flex items-center justify-center rounded-[6px] text-gray-800 hover:bg-black/5 transition-colors focus:outline-none cursor-pointer"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={isMobileMenuOpen}
              >
                <div className="w-5 h-4 flex flex-col justify-between items-center relative">
                  {/* Top bar */}
                  <span
                    className={`w-5 h-[2px] bg-gray-800 rounded-full transform transition-all duration-350 ease-[cubic-bezier(0.16,1,0.3,1)] origin-center ${isMobileMenuOpen ? "rotate-45 translate-y-[7px] bg-[#1a7a3c]" : ""
                      }`}
                  />
                  {/* Middle bar */}
                  <span
                    className={`w-5 h-[2px] bg-gray-800 rounded-full transition-all duration-200 ease-out ${isMobileMenuOpen ? "opacity-0 -translate-x-3 pointer-events-none" : "opacity-100"
                      }`}
                  />
                  {/* Bottom bar */}
                  <span
                    className={`w-5 h-[2px] bg-gray-800 rounded-full transform transition-all duration-350 ease-[cubic-bezier(0.16,1,0.3,1)] origin-center ${isMobileMenuOpen ? "-rotate-45 -translate-y-[7px] bg-[#1a7a3c]" : ""
                      }`}
                  />
                </div>
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* =========================================================================
          TESLA-STYLE FULL-WIDTH MEGA DROPDOWN MENU
          (Smooth luxury unfolding animation with ease-out cubic-bezier)
          ========================================================================= */}
      <div
        onMouseEnter={cancelMenuClose}
        onMouseLeave={scheduleMenuClose}
        className={`hidden lg:block absolute top-full left-0 right-0 w-full bg-white border-b border-gray-200 shadow-2xl z-40 transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] transform origin-top ${activeMenu
            ? "opacity-100 translate-y-0 visible pointer-events-auto max-h-[750px]"
            : "opacity-0 -translate-y-3 invisible pointer-events-none max-h-0 overflow-hidden"
          }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-10 transition-opacity duration-300">

          {/* Dropdown Content for "DISCOVER" (Exact Replica of Tesla Reference Image) */}
          <div
            className={`transition-all duration-300 ease-out ${renderedMenu === "discover" ? "block opacity-100" : "hidden opacity-0"
              }`}
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">

              {/* Column 1: Resources (Tesla Header with Category Thumbnail) */}
              <div className="space-y-4">
                <div className="flex items-center gap-3.5 pb-3 border-b border-gray-100">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-slate-100 flex-shrink-0 border border-slate-200/90 shadow-sm">
                    <img
                      src="/images/service-ai.jpg"
                      alt="MYST Money borrower guides and credit resources"
                      width={80}
                      height={80}
                      loading="lazy"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <p className="text-sm font-bold text-slate-800 uppercase tracking-wider">
                    Resources
                  </p>
                </div>
                <ul className="space-y-3">
                  <li>
                    <Link
                      href="/#home"
                      onClick={closeMenu}
                      className="text-sm font-semibold text-gray-900 hover:text-[#1a7a3c] hover:translate-x-1 transition-all block"
                    >
                      Check Eligibility
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/lenders"
                      onClick={closeMenu}
                      className="text-sm font-semibold text-gray-900 hover:text-[#1a7a3c] hover:translate-x-1 transition-all block"
                    >
                      38+ RBI Lenders
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/loan-categories"
                      onClick={closeMenu}
                      className="text-sm font-semibold text-gray-900 hover:text-[#1a7a3c] hover:translate-x-1 transition-all block"
                    >
                      Current Interest Offers
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/how-it-works"
                      onClick={closeMenu}
                      className="text-sm font-semibold text-gray-900 hover:text-[#1a7a3c] hover:translate-x-1 transition-all block"
                    >
                      How It Works
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/blog"
                      onClick={closeMenu}
                      className="text-sm font-semibold text-gray-900 hover:text-[#1a7a3c] hover:translate-x-1 transition-all block"
                    >
                      Borrower Guides &amp; CIBIL Tips
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/faq"
                      onClick={closeMenu}
                      className="text-sm font-semibold text-gray-900 hover:text-[#1a7a3c] hover:translate-x-1 transition-all block"
                    >
                      Frequently Asked Questions
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/security"
                      onClick={closeMenu}
                      className="text-sm font-semibold text-gray-900 hover:text-[#1a7a3c] hover:translate-x-1 transition-all block"
                    >
                      Safety &amp; 256-Bit Encryption
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Column 2: Location Services & Borrower Tools (Tesla Header with Category Thumbnail) */}
              <div className="space-y-4">
                <div className="flex items-center gap-3.5 pb-3 border-b border-gray-100">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-slate-100 flex-shrink-0 border border-slate-200/90 shadow-sm">
                    <img
                      src="/images/blog-smart.jpg"
                      alt="MYST Money pan-India loan tools and EMI calculator"
                      width={80}
                      height={80}
                      loading="lazy"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <p className="text-sm font-bold text-slate-800 uppercase tracking-wider">
                    Location Services &amp; Tools
                  </p>
                </div>
                <ul className="space-y-3">
                  <li>
                    <Link
                      href="/contact"
                      onClick={closeMenu}
                      className="text-sm font-semibold text-gray-900 hover:text-[#1a7a3c] hover:translate-x-1 transition-all block"
                    >
                      Find Us (450+ Cities in India)
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/#emi-calculator"
                      onClick={closeMenu}
                      className="text-sm font-semibold text-gray-900 hover:text-[#1a7a3c] hover:translate-x-1 transition-all block"
                    >
                      EMI Calculator Tool
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/refund-policy"
                      onClick={closeMenu}
                      className="text-sm font-semibold text-gray-900 hover:text-[#1a7a3c] hover:translate-x-1 transition-all block"
                    >
                      ₹99 Assessment Fee Guarantee
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/grievance"
                      onClick={closeMenu}
                      className="text-sm font-semibold text-gray-900 hover:text-[#1a7a3c] hover:translate-x-1 transition-all block"
                    >
                      RBI Compliance &amp; Grievance Desk
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/why-myst"
                      onClick={closeMenu}
                      className="text-sm font-semibold text-gray-900 hover:text-[#1a7a3c] hover:translate-x-1 transition-all block"
                    >
                      Anti-Spam Pledge
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Column 3: Company (Tesla Header with Category Thumbnail) */}
              <div className="space-y-4">
                <div className="flex items-center gap-3.5 pb-3 border-b border-gray-100">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-slate-100 flex-shrink-0 border border-slate-200/90 shadow-sm">
                    <img
                      src="/images/about-mission-vision.jpg"
                      alt="MYST Money company policies and institutional overview"
                      width={80}
                      height={80}
                      loading="lazy"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <p className="text-sm font-bold text-slate-800 uppercase tracking-wider">
                    Company
                  </p>
                </div>
                <ul className="space-y-3">
                  <li>
                    <Link
                      href="/about"
                      onClick={closeMenu}
                      className="text-sm font-semibold text-gray-900 hover:text-[#1a7a3c] hover:translate-x-1 transition-all block"
                    >
                      About MYST Money
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/contact"
                      onClick={closeMenu}
                      className="text-sm font-semibold text-gray-900 hover:text-[#1a7a3c] hover:translate-x-1 transition-all block"
                    >
                      Contact &amp; Support Desk
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/privacy-policy"
                      onClick={closeMenu}
                      className="text-sm font-semibold text-gray-900 hover:text-[#1a7a3c] hover:translate-x-1 transition-all block"
                    >
                      Privacy Policy
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/terms"
                      onClick={closeMenu}
                      className="text-sm font-semibold text-gray-900 hover:text-[#1a7a3c] hover:translate-x-1 transition-all block"
                    >
                      Terms &amp; Conditions
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/refund-policy"
                      onClick={closeMenu}
                      className="text-sm font-semibold text-gray-900 hover:text-[#1a7a3c] hover:translate-x-1 transition-all block"
                    >
                      100% Refund Policy
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/grievance"
                      onClick={closeMenu}
                      className="text-sm font-semibold text-gray-900 hover:text-[#1a7a3c] hover:translate-x-1 transition-all block"
                    >
                      Statutory Nodal Officer
                    </Link>
                  </li>
                </ul>
              </div>

            </div>
          </div>

          {/* Dropdown Content for "LOANS" */}
          <div
            className={`transition-all duration-300 ease-out ${renderedMenu === "loans" ? "block opacity-100" : "hidden opacity-0"
              }`}
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14">

              {/* Column 1: Personal & Salaried (Header with Category Thumbnail) */}
              <div className="space-y-4">
                <div className="flex items-center gap-3.5 pb-3 border-b border-gray-100">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-slate-100 flex-shrink-0 border border-slate-200/90 shadow-sm">
                    <img
                      src="/images/loan-salaried.jpg"
                      alt="Personal and salaried loans on MYST Money"
                      width={80}
                      height={80}
                      loading="lazy"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <p className="text-sm font-bold text-slate-800 uppercase tracking-wider">
                    Personal &amp; Salaried
                  </p>
                </div>
                <ul className="space-y-3.5">
                  <li>
                    <Link
                      href="/loan-categories/salaried"
                      onClick={closeMenu}
                      className="group block"
                    >
                      <div className="text-sm font-semibold text-gray-900 group-hover:text-[#1a7a3c] group-hover:translate-x-1 transition-all">
                        Salaried Personal Loans
                      </div>
                      <div className="text-xs text-gray-500 font-normal mt-0.5">
                        From 10.49% p.a. • Up to ₹40 Lakhs
                      </div>
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/loan-categories/instant"
                      onClick={closeMenu}
                      className="group block"
                    >
                      <div className="text-sm font-semibold text-gray-900 group-hover:text-[#1a7a3c] group-hover:translate-x-1 transition-all">
                        Instant Cash Micro-Loans
                      </div>
                      <div className="text-xs text-gray-500 font-normal mt-0.5">
                        10-Minute Phone Disbursal • Up to ₹1.5L
                      </div>
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/loan-categories/personal"
                      onClick={closeMenu}
                      className="group block"
                    >
                      <div className="text-sm font-semibold text-gray-900 group-hover:text-[#1a7a3c] group-hover:translate-x-1 transition-all">
                        All-Purpose Multi-Utility Loans
                      </div>
                      <div className="text-xs text-gray-500 font-normal mt-0.5">
                        Zero End-Use Restriction • Up to ₹25L
                      </div>
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/loan-categories/education"
                      onClick={closeMenu}
                      className="group block"
                    >
                      <div className="text-sm font-semibold text-gray-900 group-hover:text-[#1a7a3c] group-hover:translate-x-1 transition-all">
                        Education Loans (Higher Studies)
                      </div>
                      <div className="text-xs text-gray-500 font-normal mt-0.5">
                        Moratorium Period • Domestic &amp; Abroad
                      </div>
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Column 2: Business & Secured Asset Backed (Header with Category Thumbnail) */}
              <div className="space-y-4">
                <div className="flex items-center gap-3.5 pb-3 border-b border-gray-100">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-slate-100 flex-shrink-0 border border-slate-200/90 shadow-sm">
                    <img
                      src="/images/loan-business.jpg"
                      alt="Business and asset-backed loans on MYST Money"
                      width={80}
                      height={80}
                      loading="lazy"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <p className="text-sm font-bold text-slate-800 uppercase tracking-wider">
                    Business &amp; Asset Backed
                  </p>
                </div>
                <ul className="space-y-3.5">
                  <li>
                    <Link
                      href="/loan-categories/business"
                      onClick={closeMenu}
                      className="group block"
                    >
                      <div className="text-sm font-semibold text-gray-900 group-hover:text-[#1a7a3c] group-hover:translate-x-1 transition-all">
                        Self-Employed &amp; MSME Loans
                      </div>
                      <div className="text-xs text-gray-500 font-normal mt-0.5">
                        Collateral-Free Capital • Up to ₹1.5 Cr
                      </div>
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/loan-categories/home"
                      onClick={closeMenu}
                      className="group block"
                    >
                      <div className="text-sm font-semibold text-gray-900 group-hover:text-[#1a7a3c] group-hover:translate-x-1 transition-all">
                        Home Loans &amp; Balance Transfer
                      </div>
                      <div className="text-xs text-gray-500 font-normal mt-0.5">
                        Lowest Rates from 8.35% • Up to 30 Years
                      </div>
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/loan-categories/gold"
                      onClick={closeMenu}
                      className="group block"
                    >
                      <div className="text-sm font-semibold text-gray-900 group-hover:text-[#1a7a3c] group-hover:translate-x-1 transition-all">
                        Gold Loans (Instant Valuation)
                      </div>
                      <div className="text-xs text-gray-500 font-normal mt-0.5">
                        From 0.79% p.m. • Zero Income Proof
                      </div>
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/loan-categories/lap"
                      onClick={closeMenu}
                      className="group block"
                    >
                      <div className="text-sm font-semibold text-gray-900 group-hover:text-[#1a7a3c] group-hover:translate-x-1 transition-all">
                        Loan Against Property (LAP)
                      </div>
                      <div className="text-xs text-gray-500 font-normal mt-0.5">
                        Commercial &amp; Residential • Up to ₹10 Cr
                      </div>
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Column 3: Institutional Discovery (Header with Category Thumbnail) */}
              <div className="space-y-4">
                <div className="flex items-center gap-3.5 pb-3 border-b border-gray-100">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-slate-100 flex-shrink-0 border border-slate-200/90 shadow-sm">
                    <img
                      src="/images/service-shield.jpg"
                      alt="RBI-regulated institutional lender discovery on MYST Money"
                      width={80}
                      height={80}
                      loading="lazy"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <p className="text-sm font-bold text-slate-800 uppercase tracking-wider">
                    Institutional Discovery
                  </p>
                </div>
                <ul className="space-y-3.5">
                  <li>
                    <Link
                      href="/lenders"
                      onClick={closeMenu}
                      className="text-sm font-semibold text-gray-900 hover:text-[#1a7a3c] hover:translate-x-1 transition-all block"
                    >
                      Compare 38+ RBI Lenders
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/loan-categories"
                      onClick={closeMenu}
                      className="text-sm font-semibold text-gray-900 hover:text-[#1a7a3c] hover:translate-x-1 transition-all block"
                    >
                      View All Categories Overview
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/#emi-calculator"
                      onClick={closeMenu}
                      className="text-sm font-semibold text-gray-900 hover:text-[#1a7a3c] hover:translate-x-1 transition-all block"
                    >
                      Calculate Monthly EMI
                    </Link>
                  </li>
                  <li className="pt-2">
                    <Link
                      href="/#home"
                      onClick={closeMenu}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1a7a3c] hover:underline"
                    >
                      <span>Start ₹99 Assessment Match</span>
                      <ArrowRight size={13} />
                    </Link>
                  </li>
                </ul>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Backdrop overlay beneath the Tesla mega-dropdown menu */}
      <div
        onClick={closeMenuImmediately}
        className={`fixed inset-0 top-[58px] sm:top-[62px] bg-black/35 backdrop-blur-[2px] z-30 transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${activeMenu ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
          }`}
      />

      {/* =========================================================================
          MOBILE SLIDE-DOWN NAVIGATION (User Order: Home | About | Loans | Lenders | Discover | Why MYST | How It Works | Contact Us)
          ========================================================================= */}
      <div
        className={`lg:hidden bg-white border-b border-gray-200 shadow-2xl transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] origin-top transform ${isMobileMenuOpen
            ? "max-h-[85vh] opacity-100 translate-y-0 py-5 px-5 visible pointer-events-auto overflow-y-auto"
            : "max-h-0 opacity-0 -translate-y-3 py-0 px-5 invisible pointer-events-none overflow-hidden"
          }`}
      >

        {/* Main Links */}
        <nav aria-label="Mobile navigation" className="space-y-1">
          {/* 1. Home */}
          <Link
            href="/"
            onClick={() => {
              handleGoToHome();
              setIsMobileMenuOpen(false);
            }}
            className="block px-3 py-2 text-sm font-semibold text-gray-900 hover:bg-gray-100 rounded-[4px]"
          >
            Home
          </Link>

          {/* 2. About */}
          <Link
            href="/about"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block px-3 py-2 text-sm font-semibold text-gray-900 hover:bg-gray-100 rounded-[4px]"
          >
            About
          </Link>

          {/* 3. Mobile Loans Accordion */}
          <div>
            <button
              type="button"
              onClick={() => setMobileSection(mobileSection === "loans" ? null : "loans")}
              className="w-full flex items-center justify-between px-3 py-2 text-sm font-semibold text-gray-900 hover:bg-gray-100 rounded-[4px] cursor-pointer"
            >
              <span>Loans</span>
              <ChevronDown
                size={15}
                className={`transition-transform duration-300 ease-in-out ${mobileSection === "loans" ? "rotate-180 text-emerald-600" : "text-gray-500"}`}
              />
            </button>
            <div
              className={`pl-4 space-y-2 border-l-2 border-emerald-500/50 my-1 ml-3 overflow-hidden transition-all duration-300 ease-in-out ${mobileSection === "loans" ? "max-h-96 py-2 opacity-100" : "max-h-0 py-0 opacity-0 pointer-events-none"
                }`}
            >
              <Link
                href="/loan-categories/salaried"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-xs font-semibold text-gray-700 hover:text-emerald-700 py-1"
              >
                Salaried Personal Loans
              </Link>
              <Link
                href="/loan-categories/business"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-xs font-semibold text-gray-700 hover:text-emerald-700 py-1"
              >
                MSME & Business Loans
              </Link>
              <Link
                href="/loan-categories/instant"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-xs font-semibold text-gray-700 hover:text-emerald-700 py-1"
              >
                Instant Cash Loans
              </Link>
              <Link
                href="/loan-categories/personal"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-xs font-semibold text-gray-700 hover:text-emerald-700 py-1"
              >
                Personal Multi-Utility Loans
              </Link>
              <Link
                href="/loan-categories/home"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-xs font-semibold text-gray-700 hover:text-emerald-700 py-1"
              >
                Home Loans & Balance Transfer
              </Link>
              <Link
                href="/loan-categories/gold"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-xs font-semibold text-gray-700 hover:text-emerald-700 py-1"
              >
                Gold Loans
              </Link>
              <Link
                href="/loan-categories/education"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-xs font-semibold text-gray-700 hover:text-emerald-700 py-1"
              >
                Education Loans
              </Link>
              <Link
                href="/loan-categories/lap"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-xs font-semibold text-gray-700 hover:text-emerald-700 py-1"
              >
                Loan Against Property (LAP)
              </Link>
              <Link
                href="/loan-categories"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-xs font-bold text-emerald-700 pt-1"
              >
                View All Categories →
              </Link>
            </div>
          </div>

          {/* 4. Lenders */}
          <Link
            href="/lenders"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex items-center justify-between px-3 py-2 text-sm font-semibold text-gray-900 hover:bg-gray-100 rounded-[4px]"
          >
            <span>Lenders</span>
            <span className="px-1.5 py-0.5 rounded-xs bg-emerald-100 text-[#1a7a3c] text-[10px] font-extrabold">
              38+ RBI Banks
            </span>
          </Link>

          {/* 5. Mobile Discover Accordion */}
          <div>
            <button
              type="button"
              onClick={() => setMobileSection(mobileSection === "discover" ? null : "discover")}
              className="w-full flex items-center justify-between px-3 py-2 text-sm font-semibold text-gray-900 hover:bg-gray-100 rounded-[4px] cursor-pointer"
            >
              <span>Discover</span>
              <ChevronDown
                size={15}
                className={`transition-transform duration-300 ease-in-out ${mobileSection === "discover" ? "rotate-180 text-emerald-600" : "text-gray-500"}`}
              />
            </button>
            <div
              className={`pl-4 space-y-2 border-l-2 border-blue-500/50 my-1 ml-3 overflow-hidden transition-all duration-300 ease-in-out ${mobileSection === "discover" ? "max-h-96 py-2 opacity-100" : "max-h-0 py-0 opacity-0 pointer-events-none"
                }`}
            >
              <Link
                href="/how-it-works"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-xs font-semibold text-gray-700 hover:text-emerald-700 py-1"
              >
                How It Works
              </Link>
              <Link
                href="/#emi-calculator"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-xs font-semibold text-gray-700 hover:text-emerald-700 py-1"
              >
                EMI Calculator
              </Link>
              <Link
                href="/blog"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-xs font-semibold text-gray-700 hover:text-emerald-700 py-1"
              >
                Guides & CIBIL Tips
              </Link>
              <Link
                href="/faq"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-xs font-semibold text-gray-700 hover:text-emerald-700 py-1"
              >
                FAQs
              </Link>
              <Link
                href="/security"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-xs font-semibold text-gray-700 hover:text-emerald-700 py-1"
              >
                Security & Encryption
              </Link>
              <Link
                href="/refund-policy"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-xs font-semibold text-gray-700 hover:text-emerald-700 py-1"
              >
                ₹99 Refund Policy
              </Link>
              <Link
                href="/grievance"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-xs font-semibold text-gray-700 hover:text-emerald-700 py-1"
              >
                Grievance Officer
              </Link>
            </div>
          </div>

          {/* 6. Why MYST */}
          <Link
            href="/why-myst"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block px-3 py-2 text-sm font-semibold text-gray-900 hover:bg-gray-100 rounded-[4px]"
          >
            Why MYST
          </Link>

          {/* 7. How It Works */}
          <Link
            href="/how-it-works"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block px-3 py-2 text-sm font-semibold text-gray-900 hover:bg-gray-100 rounded-[4px]"
          >
            How It Works
          </Link>

          {/* 8. Contact Us */}
          <Link
            href="/contact"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block px-3 py-2 text-sm font-semibold text-gray-900 hover:bg-gray-100 rounded-[4px]"
          >
            Contact Us
          </Link>
        </nav>

        {/* CTA in Mobile */}
        <div className="pt-3 border-t border-gray-100">
          {loggedIn ? (
            <div className="space-y-2">
              <button
                onClick={() => {
                  handleGoToDashboard();
                  setIsMobileMenuOpen(false);
                }}
                className="w-full py-2.5 text-xs font-bold text-white bg-[#1a7a3c] rounded-[4px] shadow-xs cursor-pointer"
              >
                My Dashboard
              </button>
              <button
                onClick={() => {
                  handleLogout();
                  setIsMobileMenuOpen(false);
                }}
                className="w-full py-2 text-xs font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-[4px] cursor-pointer"
              >
                Logout
              </button>
            </div>
          ) : (
            <button
              onClick={() => {
                if (onOpenModal) onOpenModal();
                else handleGoToHome();
                setIsMobileMenuOpen(false);
              }}
              className="w-full py-2.5 text-xs font-bold text-white bg-[#1a7a3c] rounded-[4px] shadow-xs cursor-pointer flex items-center justify-center gap-1.5"
            >
              <Lock size={13} className="text-emerald-200" />
              <span>Login to Unlock Lenders (₹99)</span>
            </button>
          )}
        </div>

      </div>
    </div>
  );
}
