"use client";

import Image from "next/image";
import { ShieldCheck, Award, Users, TrendingUp, Landmark, Sparkles, CheckCircle2, Rocket } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import {
  AnimatedCtaBanner,
  ScrollReveal,
  SectionHeading,
  StaggerGrid,
  StaggerItem,
} from "./MotionPrimitives";

interface AboutUsProps {
  onStartAuth: () => void;
}

export default function AboutUs({ onStartAuth }: AboutUsProps) {
  const { isLoggedIn, goToDashboard } = useAuth();

  const handleAction = () => {
    if (isLoggedIn) {
      goToDashboard();
      return;
    }
    onStartAuth();
  };

  return (
    <section id="about" className="py-20 lg:py-28 bg-[#f8fafc] relative overflow-hidden border-t border-slate-100">
      {/* Subtle modern background dots */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#0f172a_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Animated Dual-Tone Section Header */}
        <SectionHeading
          eyebrow="About MYST Lender Discovery"
          eyebrowIcon={<Sparkles size={14} />}
          accent="emerald"
          titlePrefix="Revolutionizing How India "
          titleHighlight="Finds & Applies"
          titleSuffix=" for Loans"
          subtitle="Eliminating predatory middlemen, hidden commissions, and endless bank branch visits. We empower Indian borrowers with algorithmic, RBI-compliant lender matching in 3 minutes."
        />

        {/* 2-Column Story & Trust Credentials */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          
          {/* Left Column: Real Photograph Showcase + Credibility Badges */}
          <ScrollReveal className="lg:col-span-5 relative group">
            {/* Main Image Container */}
            <div className="relative rounded-3xl overflow-hidden border border-slate-200/80 shadow-[0_12px_40px_-10px_rgba(0,0,0,0.12)] bg-white aspect-[4/3] sm:aspect-[16/11]">
              <Image
                src="/images/home-about.jpg"
                alt="Disciplined loan discovery and capital planning at MYST"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                priority
              />
              {/* Subtle vignette/gradient for badge legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />

              {/* Floating Badge Top-Left: RBI Compliance */}
              <div className="absolute top-4 left-4 z-10">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/95 backdrop-blur-md border border-slate-200/80 text-slate-900 text-xs font-bold shadow-md">
                  <Landmark size={14} className="text-[#1a7a3c]" />
                  <span>100% RBI Regulated Partners</span>
                </span>
              </div>

              {/* Bottom Overlay Info on Image */}
              <div className="absolute bottom-4 left-4 right-4 z-10 text-white space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-300 font-bold">
                    Fair Lending • Zero Agent Kickbacks
                  </span>
                </div>
                <h4 className="text-base sm:text-lg font-bold leading-snug drop-shadow-sm text-white">
                  Direct bank sanction links tailored to your CIBIL profile.
                </h4>
              </div>
            </div>

            {/* Floating Underneath Stats Card for Extra Depth */}
            <div className="mt-4 p-4 rounded-2xl bg-white border border-slate-200/90 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.06)] flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50/70 border border-emerald-200/75 flex items-center justify-center flex-shrink-0 shadow-xs">
                  <CheckCircle2 size={20} className="text-emerald-600" />
                </div>
                <div>
                  <div className="text-xs font-extrabold text-slate-950">Soft Bureau Check</div>
                  <div className="text-[11px] text-slate-600 font-medium">0 Drop on your CIBIL score</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs font-black text-emerald-700">2,00,000+</div>
                <div className="text-[10px] text-slate-600 font-semibold">Borrowers Matched</div>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Column: 4 Strategic Value Pillars with Soft Light-Tinted Icons */}
          <StaggerGrid className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            
            <StaggerItem>
              <div className="h-full p-6 rounded-2xl bg-white border border-slate-200/80 hover:border-emerald-200 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.06)] hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
                <div className="w-12 h-12 rounded-xl bg-emerald-50/70 border border-emerald-200/75 text-emerald-600 group-hover:bg-emerald-100/80 flex items-center justify-center mb-4 group-hover:scale-105 transition-all shadow-2xs">
                  <ShieldCheck size={24} />
                </div>
                <h4 className="text-lg font-extrabold text-slate-950 mb-2">100% Scam &amp; Fraud Shield</h4>
                <p className="text-sm text-slate-700 leading-relaxed font-medium">
                  We strictly partner with RBI-licensed institutions. No Chinese lending apps, no illegal harassment agents, and zero extortion.
                </p>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="h-full p-6 rounded-2xl bg-white border border-slate-200/80 hover:border-sky-200 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.06)] hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
                <div className="w-12 h-12 rounded-xl bg-sky-50/70 border border-sky-200/75 text-sky-600 group-hover:bg-sky-100/80 flex items-center justify-center mb-4 group-hover:scale-105 transition-all shadow-2xs">
                  <TrendingUp size={24} />
                </div>
                <h4 className="text-lg font-extrabold text-slate-950 mb-2">AI-Driven Match Rate</h4>
                <p className="text-sm text-slate-700 leading-relaxed font-medium">
                  Our proprietary matching algorithm considers 18+ risk parameters to pair you with lenders with 90%+ approval probability.
                </p>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="h-full p-6 rounded-2xl bg-white border border-slate-200/80 hover:border-teal-200 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.06)] hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
                <div className="w-12 h-12 rounded-xl bg-teal-50/70 border border-teal-200/75 text-teal-600 group-hover:bg-teal-100/80 flex items-center justify-center mb-4 group-hover:scale-105 transition-all shadow-2xs">
                  <Users size={24} />
                </div>
                <h4 className="text-lg font-extrabold text-slate-950 mb-2">2,00,000+ Borrowers Served</h4>
                <p className="text-sm text-slate-700 leading-relaxed font-medium">
                  Trusted by salaried professionals, MSME entrepreneurs, and gig freelancers across 450+ cities in India.
                </p>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="h-full p-6 rounded-2xl bg-white border border-slate-200/80 hover:border-amber-200 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.06)] hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
                <div className="w-12 h-12 rounded-xl bg-amber-50/65 border border-amber-200/70 text-amber-600 group-hover:bg-amber-100/75 flex items-center justify-center mb-4 group-hover:scale-105 transition-all shadow-2xs">
                  <Award size={24} />
                </div>
                <h4 className="text-lg font-extrabold text-slate-950 mb-2">₹99 Transparent Fee</h4>
                <p className="text-sm text-slate-700 leading-relaxed font-medium">
                  A simple one-time technology fee for running instant algorithmic risk checks. No recurring subscriptions or hidden markups.
                </p>
              </div>
            </StaggerItem>

          </StaggerGrid>

        </div>

        {/* Animated CTA Banner with Ambient Light Sweep, Orbs & Floating Badge */}
        <AnimatedCtaBanner
          eyebrow="38+ RBI-Registered Lenders • 2-Minute Match"
          title="Ready to find your best matched lender?"
          description="Complete your 2-minute profile check and unlock 38+ verified offers today with zero CIBIL score impact."
          buttonLabel="Start Free Discovery"
          onClick={handleAction}
          icon={<Rocket size={24} />}
          variant="light"
          accent="emerald"
        />

      </div>
    </section>
  );
}
