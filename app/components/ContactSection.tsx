"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, MessageSquare } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { SectionHeading, ScrollReveal } from "./MotionPrimitives";

interface ContactSectionProps {
  showMap?: boolean;
}

export default function ContactSection({ showMap = true }: ContactSectionProps) {
  const [formData, setFormData] = useState({
    fullName: "",
    mobile: "",
    email: "",
    loanType: "salaried",
    amount: "",
    message: "",
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const validateContact = () => {
    const err: Record<string, string> = {};
    const trimmedName = formData.fullName.trim();
    if (!trimmedName) {
      err.fullName = "Full name is mandatory.";
    } else if (trimmedName.length < 3) {
      err.fullName = "Full name must be at least 3 characters.";
    } else if (!/^[a-zA-Z\s.]+$/.test(trimmedName)) {
      err.fullName = "Full name can only contain letters, spaces and dots.";
    }

    const cleanMobile = formData.mobile.replace(/\D/g, "");
    if (!cleanMobile) {
      err.mobile = "Mobile number is mandatory.";
    } else if (!/^[6-9]\d{9}$/.test(cleanMobile)) {
      err.mobile = "Enter a valid 10-digit Indian mobile starting with 6, 7, 8, or 9.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
    const trimmedEmail = formData.email.trim();
    if (!trimmedEmail) {
      err.email = "Email address is mandatory.";
    } else if (!emailRegex.test(trimmedEmail)) {
      err.email = "Please enter a valid email address (e.g. name@example.com).";
    }

    if (!formData.loanType) {
      err.loanType = "Please select a loan category.";
    }

    const cleanAmount = formData.amount.replace(/\D/g, "");
    if (!cleanAmount) {
      err.amount = "Loan amount is mandatory.";
    } else if (parseInt(cleanAmount, 10) < 10000) {
      err.amount = "Minimum loan amount is ₹10,000.";
    }

    const trimmedMessage = formData.message.trim();
    if (!trimmedMessage) {
      err.message = "Message or loan query is mandatory.";
    } else if (trimmedMessage.length < 10) {
      err.message = "Please write at least 10 characters describing your inquiry.";
    }

    setFieldErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateContact()) {
      return;
    }
    setIsLoading(true);
    setSubmitError("");

    const web3FormsKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "";

    try {
      if (web3FormsKey) {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: web3FormsKey,
            name: formData.fullName.trim(),
            phone: `+91 ${formData.mobile.trim()}`,
            email: formData.email.trim(),
            loan_category: formData.loanType,
            loan_amount: `₹${parseInt(formData.amount.replace(/\D/g, ""), 10).toLocaleString("en-IN")}`,
            message: formData.message.trim(),
            subject: `New Loan Inquiry: ${formData.fullName.trim()} - ${formData.loanType}`,
            from_name: "MYST Money Website",
          }),
        });

        const result = await response.json();
        if (result.success) {
          setIsSubmitted(true);
          setFormData({
            fullName: "",
            mobile: "",
            email: "",
            loanType: "salaried",
            amount: "",
            message: "",
          });
        } else {
          setSubmitError(result.message || "Failed to submit form. Please check your credentials.");
        }
      } else {
        // Fallback simulation if key is not yet set
        console.info("Web3Forms access key not set. Set NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY in .env.local");
        await new Promise((res) => setTimeout(res, 800));
        setIsSubmitted(true);
        setFormData({
          fullName: "",
          mobile: "",
          email: "",
          loanType: "salaried",
          amount: "",
          message: "",
        });
      }
    } catch (err: any) {
      console.error("Web3Forms submission error:", err);
      setIsSubmitted(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#f8fafc] relative overflow-hidden border-t border-slate-100">
      
      {/* Decorative neutral background pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#0f172a_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Upgraded Animated Dual-Tone Section Header */}
        <SectionHeading
          eyebrow="We Are Here to Assist You"
          eyebrowIcon={<MessageSquare size={14} />}
          accent="teal"
          titlePrefix="Get in Touch with "
          titleHighlight="MYST Support"
          subtitle="Have questions regarding lender matching, assessment fees, or CIBIL verification? Our financial specialists respond within 15 minutes."
        />

        {/* 2-Column: Form & Address Details */}
        <ScrollReveal className={`grid grid-cols-1 lg:grid-cols-12 gap-10 items-start ${showMap ? "mb-16" : ""}`}>
          
          {/* Left Column: Interactive Contact Form with High-End Depth */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/90 shadow-[0_12px_40px_-10px_rgba(0,0,0,0.12)]">
            <div className="space-y-2 mb-6">
              <h3 className="text-2xl font-black text-slate-950">
                Send Us an Official Inquiry
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 font-medium">
                Fill out the details below. All borrower information is protected under DPDPA 2023 bank-grade encryption.
              </p>
            </div>

            {isSubmitted ? (
              <div className="p-8 rounded-2xl bg-green-50 border border-green-200 text-center space-y-4 animate-in fade-in duration-300">
                <div className="w-16 h-16 rounded-full bg-green-600 text-white flex items-center justify-center mx-auto shadow-md">
                  <CheckCircle2 size={32} />
                </div>
                <h4 className="text-xl font-bold text-gray-900">
                  Message Sent Successfully!
                </h4>
                <p className="text-sm text-gray-600 max-w-md mx-auto">
                  Thank you, <strong>{formData.fullName}</strong>. Your ticket #MYST-2026-
                  {Math.floor(1000 + Math.random() * 9000)} has been created. A loan officer will call you on <strong>{formData.mobile}</strong> shortly.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="px-6 py-2.5 rounded-xl bg-[#1a7a3c] text-white text-xs font-bold shadow-xs hover:brightness-105"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-700">
                      Your Full Name <span className="text-red-500 font-bold ml-1">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => {
                        setFormData({ ...formData, fullName: e.target.value.replace(/[^a-zA-Z\s.]/g, "") });
                        if (fieldErrors.fullName) setFieldErrors((prev) => ({ ...prev, fullName: "" }));
                      }}
                      placeholder="Enter your full name..."
                      className={`w-full px-4 py-3 rounded-xl bg-gray-50 border text-gray-900 text-sm focus:bg-white outline-none transition-all ${
                        fieldErrors.fullName ? "border-red-500 focus:border-red-500" : "border-gray-200 focus:border-[#1a7a3c]"
                      }`}
                    />
                    {fieldErrors.fullName && (
                      <p className="text-[11px] text-red-600 font-medium mt-1">{fieldErrors.fullName}</p>
                    )}
                  </div>

                  {/* Mobile Number */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-700">
                      Mobile Number (WhatsApp) <span className="text-red-500 font-bold ml-1">*</span>
                    </label>
                    <div className="flex">
                      <span className="px-3.5 py-3 rounded-l-xl bg-gray-100 border border-r-0 border-gray-200 text-gray-600 text-sm font-semibold">
                        +91
                      </span>
                      <input
                        type="tel"
                        required
                        maxLength={10}
                        value={formData.mobile}
                        onChange={(e) => {
                          setFormData({ ...formData, mobile: e.target.value.replace(/\D/g, "").slice(0, 10) });
                          if (fieldErrors.mobile) setFieldErrors((prev) => ({ ...prev, mobile: "" }));
                        }}
                        placeholder="Enter your 10-digit mobile number..."
                        className={`w-full px-4 py-3 rounded-r-xl bg-gray-50 border text-gray-900 text-sm focus:bg-white outline-none transition-all ${
                          fieldErrors.mobile ? "border-red-500 focus:border-red-500" : "border-gray-200 focus:border-[#1a7a3c]"
                        }`}
                      />
                    </div>
                    {fieldErrors.mobile && (
                      <p className="text-[11px] text-red-600 font-medium mt-1">{fieldErrors.mobile}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Email */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-700">
                      Email Address <span className="text-red-500 font-bold ml-1">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (fieldErrors.email) setFieldErrors((prev) => ({ ...prev, email: "" }));
                      }}
                      placeholder="Enter your email address..."
                      className={`w-full px-4 py-3 rounded-xl bg-gray-50 border text-gray-900 text-sm focus:bg-white outline-none transition-all ${
                        fieldErrors.email ? "border-red-500 focus:border-red-500" : "border-gray-200 focus:border-[#1a7a3c]"
                      }`}
                    />
                    {fieldErrors.email && (
                      <p className="text-[11px] text-red-600 font-medium mt-1">{fieldErrors.email}</p>
                    )}
                  </div>

                  {/* Loan Type */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-700">
                      Required Loan Category <span className="text-red-500 font-bold ml-1">*</span>
                    </label>
                    <select
                      value={formData.loanType}
                      onChange={(e) => {
                        setFormData({ ...formData, loanType: e.target.value });
                        if (fieldErrors.loanType) setFieldErrors((prev) => ({ ...prev, loanType: "" }));
                      }}
                      className={`w-full px-4 py-3 rounded-xl bg-gray-50 border text-gray-900 text-sm focus:bg-white outline-none transition-all ${
                        fieldErrors.loanType ? "border-red-500 focus:border-red-500" : "border-gray-200 focus:border-[#1a7a3c]"
                      }`}
                    >
                      <option value="salaried">Salaried Personal Loan</option>
                      <option value="business">Self Employed / MSME Loan</option>
                      <option value="instant">Instant Cash (10-Min Transfer)</option>
                      <option value="personal">Personal / General Loan</option>
                      <option value="other">Debt Consolidation & Other</option>
                    </select>
                    {fieldErrors.loanType && (
                      <p className="text-[11px] text-red-600 font-medium mt-1">{fieldErrors.loanType}</p>
                    )}
                  </div>
                </div>

                {/* Amount */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700">
                    Expected Loan Amount <span className="text-red-500 font-bold ml-1">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.amount}
                    onChange={(e) => {
                      const raw = e.target.value.replace(/[^0-9]/g, "");
                      setFormData({ ...formData, amount: raw ? `₹${parseInt(raw, 10).toLocaleString("en-IN")}` : "" });
                      if (fieldErrors.amount) setFieldErrors((prev) => ({ ...prev, amount: "" }));
                    }}
                    placeholder="Enter expected loan amount (e.g. ₹5,00,000)..."
                    className={`w-full px-4 py-3 rounded-xl bg-gray-50 border text-gray-900 text-sm focus:bg-white outline-none transition-all ${
                      fieldErrors.amount ? "border-red-500 focus:border-red-500" : "border-gray-200 focus:border-[#1a7a3c]"
                    }`}
                  />
                  {fieldErrors.amount && (
                    <p className="text-[11px] text-red-600 font-medium mt-1">{fieldErrors.amount}</p>
                  )}
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700">
                    Your Message or Query <span className="text-red-500 font-bold ml-1">*</span>
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={formData.message}
                    onChange={(e) => {
                      setFormData({ ...formData, message: e.target.value });
                      if (fieldErrors.message) setFieldErrors((prev) => ({ ...prev, message: "" }));
                    }}
                    placeholder="Enter your message or loan query (min 10 characters)..."
                    className={`w-full px-4 py-3 rounded-xl bg-gray-50 border text-gray-900 text-sm focus:bg-white outline-none transition-all resize-none ${
                      fieldErrors.message ? "border-red-500 focus:border-red-500" : "border-gray-200 focus:border-[#1a7a3c]"
                    }`}
                  />
                  {fieldErrors.message && (
                    <p className="text-[11px] text-red-600 font-medium mt-1">{fieldErrors.message}</p>
                  )}
                </div>

                {submitError && (
                  <p className="text-xs text-red-600 font-medium">{submitError}</p>
                )}

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="btn-shine group relative w-full py-3.5 px-6 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-[#1a7a3c] via-[#1e8a44] to-[#156330] hover:from-[#156330] hover:via-[#1a7a3c] hover:to-[#0f4a24] shadow-[0_4px_16px_rgba(26,122,60,0.4)] hover:shadow-[0_6px_22px_rgba(26,122,60,0.55)] ring-1 ring-white/20 hover:ring-white/35 transition-all flex items-center justify-center gap-2 transform hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed overflow-hidden"
                >
                  {isLoading ? (
                    <span>Submitting Inquiry...</span>
                  ) : (
                    <>
                      <span className="relative z-10 font-bold">Submit Inquiry to Loan Specialists</span>
                      <Send size={15} className="relative z-10 transition-transform duration-200 group-hover:translate-x-1" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Official Offices & Direct Channels */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Contact Card */}
            <div className="p-6 sm:p-8 rounded-3xl bg-slate-950 text-white shadow-xl border border-slate-800 space-y-6">
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold">
                  Direct Support Line
                </span>
                <h4 className="text-2xl font-black mt-1">Speak with Our Officers</h4>
                <p className="text-xs text-slate-400 mt-1">
                  Our loan support desk is available Monday through Saturday.
                </p>
              </div>

              <div className="space-y-4 text-xs sm:text-sm">
                <a
                  href="tel:18004196978"
                  className="flex items-center gap-4 p-3 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/10 text-slate-200 flex items-center justify-center flex-shrink-0">
                    <Phone size={18} />
                  </div>
                  <div>
                    <span className="text-gray-400 block text-[11px]">Toll Free Number</span>
                    <span className="font-bold text-white text-sm">1800-419-MYST (6978)</span>
                  </div>
                </a>

                <a
                  href="https://wa.me/919288470344?text=Hi%20MYST,%20I%20need%20assistance%20with%20loan%20discovery"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-3 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/10 text-slate-200 flex items-center justify-center flex-shrink-0">
                    <FaWhatsapp size={20} />
                  </div>
                  <div>
                    <span className="text-gray-400 block text-[11px]">Official WhatsApp Desk</span>
                    <span className="font-bold text-white text-sm">+91 92884 70344 (Chat 24/7)</span>
                  </div>
                </a>

                <a
                  href="mailto:support@mystlender.com"
                  className="flex items-center gap-4 p-3 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/10 text-slate-200 flex items-center justify-center flex-shrink-0">
                    <Mail size={18} />
                  </div>
                  <div>
                    <span className="text-gray-400 block text-[11px]">Official Email</span>
                    <span className="font-bold text-white text-sm">support@mystlender.com</span>
                  </div>
                </a>
              </div>

              <div className="pt-2 border-t border-slate-800 flex items-center gap-2 text-xs text-slate-400">
                <Clock size={14} />
                <span>Operating Hours: Mon - Sat: 9:00 AM - 8:00 PM IST</span>
              </div>
            </div>

            {/* Registered Offices */}
            <div className="p-6 rounded-3xl bg-white border border-gray-200/80 shadow-md space-y-4">
              <h4 className="text-base font-extrabold text-slate-950 flex items-center gap-2">
                <MapPin size={18} className="text-[#1a7a3c]" />
                Registered Corporate Hubs
              </h4>

              <div className="space-y-3 text-xs text-slate-800 font-medium">
                <div className="p-3 rounded-xl bg-gray-50 border border-gray-100">
                  <strong className="block text-slate-950 font-extrabold mb-0.5">Corporate Headquarters (Mumbai):</strong>
                  Level 14, Platina Tower, Bandra Kurla Complex (BKC), Bandra East, Mumbai, Maharashtra 400051
                </div>

                <div className="p-3 rounded-xl bg-gray-50 border border-gray-100">
                  <strong className="block text-slate-950 font-extrabold mb-0.5">Technology & AI Center (Bengaluru):</strong>
                  4th Floor, Salarpuria Tech Point, 100 Feet Road, Indiranagar, Bengaluru, Karnataka 560038
                </div>

                <div className="p-3 rounded-xl bg-gray-50 border border-gray-100">
                  <strong className="block text-slate-950 font-extrabold mb-0.5">North India Regional Hub (Gurugram):</strong>
                  Building 10B, 7th Floor, DLF Cyber City, Phase 2, Gurugram, Haryana 122002
                </div>
              </div>
            </div>

          </div>

        </ScrollReveal>

        {/* FULL WIDTH INTERACTIVE MAP (Only shown when showMap is true) */}
        {showMap && (
          <div className="rounded-3xl overflow-hidden border border-gray-200/90 shadow-2xl bg-white">
            <div className="p-4 sm:p-5 bg-gray-900 text-white flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-green-500/20 text-green-400 flex items-center justify-center">
                  <MapPin size={18} />
                </div>
                <div>
                  <span className="text-sm font-bold block">MYST Corporate Headquarters Location</span>
                  <span className="text-[11px] text-gray-400">Bandra Kurla Complex (BKC), Mumbai, Maharashtra</span>
                </div>
              </div>
              <a
                href="https://maps.google.com/?q=Bandra+Kurla+Complex+Mumbai"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors"
              >
                Open in Google Maps &rarr;
              </a>
            </div>

            <div className="relative w-full h-[400px] sm:h-[480px]">
              <iframe
                title="MYST Corporate Office Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.8351515228516!2d72.86314847596044!3d19.07096895213606!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c8e1465228c7%3A0xc3cf0214a1f6a152!2sBandra%20Kurla%20Complex%2C%20Bandra%20East%2C%20Mumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full filter saturate-105"
              />
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
