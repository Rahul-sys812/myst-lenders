"use client";

import PageWrapper from "../components/PageWrapper";
import SubpageHeader from "../components/SubpageHeader";
import WhyChooseMyst from "../components/WhyChooseMyst";
import { ShieldCheck, Award, HeartHandshake, Sparkles } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import {
  SectionHeading,
  StaggerGrid,
  StaggerItem,
  AnimatedCtaBanner,
} from "../components/MotionPrimitives";

export default function WhyMystPage() {
  const { isLoggedIn, goToDashboard } = useAuth();
  return (
    <PageWrapper>
      <SubpageHeader
        title="Why Choose MYST"
        subtitle="Discover how we engineered a safer, cheaper, and scam-proof alternative to traditional loan brokers."
        tag="THE BORROWER PROTECTION CHARTER"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Why MYST" },
        ]}
      />

      {/* Main Why Choose Section */}
      <WhyChooseMyst />

      {/* Additional Borrower Bill of Rights */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          <SectionHeading
            eyebrow="Consumer Protection"
            eyebrowIcon={<ShieldCheck size={14} />}
            accent="emerald"
            titlePrefix="The Indian Borrower's "
            titleHighlight="Bill of Rights"
            subtitle="Every design decision at MYST is built to uphold your legal and financial dignity."
            className="mb-0"
          />

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <StaggerItem>
              <div className="h-full p-8 rounded-3xl bg-white border border-slate-200/90 hover:border-emerald-200 shadow-sm hover:shadow-xl transition-all space-y-4 group">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50/75 border border-emerald-200/75 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white flex items-center justify-center group-hover:scale-105 transition-all">
                  <ShieldCheck size={24} />
                </div>
                <h3 className="text-xl font-extrabold text-gray-900">Right to Direct Disbursals</h3>
                <p className="text-sm text-gray-700 leading-relaxed font-medium">
                  Loan proceeds must flow straight from the regulated bank into your personal account. No third-party pool accounts, agent commissions, or DSA cuts.
                </p>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="h-full p-8 rounded-3xl bg-white border border-slate-200/90 hover:border-sky-200 shadow-sm hover:shadow-xl transition-all space-y-4 group">
                <div className="w-12 h-12 rounded-2xl bg-sky-50/75 border border-sky-200/75 text-sky-600 group-hover:bg-sky-600 group-hover:text-white flex items-center justify-center group-hover:scale-105 transition-all">
                  <Award size={24} />
                </div>
                <h3 className="text-xl font-extrabold text-gray-900">Right to Zero Score Damage</h3>
                <p className="text-sm text-gray-700 leading-relaxed font-medium">
                  You should never be punished with a 40-point CIBIL drop simply for shopping around for better interest rates. Our soft check keeps your report untouched.
                </p>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="h-full p-8 rounded-3xl bg-white border border-slate-200/90 hover:border-teal-200 shadow-sm hover:shadow-xl transition-all space-y-4 group">
                <div className="w-12 h-12 rounded-2xl bg-teal-50/75 border border-teal-200/75 text-teal-600 group-hover:bg-teal-600 group-hover:text-white flex items-center justify-center group-hover:scale-105 transition-all">
                  <HeartHandshake size={24} />
                </div>
                <h3 className="text-xl font-extrabold text-gray-900">Right to Total Privacy</h3>
                <p className="text-sm text-gray-700 leading-relaxed font-medium">
                  Your mobile number is yours alone. We enforce bank-grade TLS encryption and will never sell your details to aggressive credit card telemarketers.
                </p>
              </div>
            </StaggerItem>
          </StaggerGrid>

          <AnimatedCtaBanner
            eyebrow="RBI Regulated Discovery • Zero Commission"
            title="Experience Honest, Scam-Free Loan Discovery"
            description="Unlock pre-qualified offers across 38+ top Indian banks & NBFCs for a nominal ₹99 tech fee."
            buttonLabel={isLoggedIn ? "View Matched Lenders Dashboard" : "Experience Scam-Free Discovery (₹99)"}
            onClick={isLoggedIn ? goToDashboard : undefined}
            href={isLoggedIn ? undefined : "/#home"}
            icon={<Sparkles size={24} />}
            variant="light"
            accent="emerald"
          />

        </div>
      </section>
    </PageWrapper>
  );
}
