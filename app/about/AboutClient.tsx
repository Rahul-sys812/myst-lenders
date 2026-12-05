"use client";

import Link from "next/link";
import Image from "next/image";
import PageWrapper from "../components/PageWrapper";
import SubpageHeader from "../components/SubpageHeader";
import { ShieldCheck, Target, Eye, Gem, Landmark, CheckCircle2, ArrowRight } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import {
  SectionHeading,
  StaggerGrid,
  StaggerItem,
  AnimatedCtaBanner,
} from "../components/MotionPrimitives";

export default function AboutClient() {
  const { isLoggedIn, goToDashboard } = useAuth();
  return (
    <PageWrapper>
      <SubpageHeader
        title="About Us"
        subtitle="Empowering Indian borrowers with transparent, algorithmic credit discovery and direct institutional access."
        tag="ABOUT MYST LENDER DISCOVERY"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About" },
        ]}
      />

      <section className="py-20 lg:py-28 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50/75 border border-emerald-200/75 text-emerald-700 text-xs font-bold font-mono tracking-widest uppercase shadow-2xs">
                <ShieldCheck size={14} className="text-emerald-600" />
                ABOUT THE PLATFORM
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                About <span className="bg-gradient-to-r from-[#1a7a3c] to-teal-600 bg-clip-text text-transparent">MYST Lender Discovery</span>
              </h2>

              <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-normal">
                MYST was founded on a simple yet unyielding conviction: <strong>every Indian borrower deserves honest, dignified, and algorithmically neutral credit access.</strong> Traditional retail loan acquisition in India has long been dominated by unvetted Direct Selling Agents (DSAs) and opaque brokers who push high-cost loans to earn fat commissions.
              </p>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                By combining institutional banking APIs, credit risk analytics, and strict RBI digital lending compliance, MYST replaces murky broker networks with an automated, 3-minute discovery engine. Borrowers complete an encrypted risk assessment, pay a transparent flat ₹99 technology fee, and unlock instant, pre-qualified matches across{" "}
                <Link href="/lenders" className="text-[#1a7a3c] font-semibold hover:underline">
                  38+ Scheduled Commercial Banks and RBI-registered NBFCs
                </Link>
                .
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                {[
                  "Zero Brokerage Cuts or Hidden Deductions",
                  "100% Regulated Commercial Banks & NBFCs",
                  "Soft Credit Checks – 0 Bureau Penalty",
                  "Direct Bank Application Gateway",
                  "DPDPA 2023 Compliant 256-Bit TLS Vault",
                  "Instant Algorithmic Eligibility Matching",
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2.5">
                    <CheckCircle2 size={16} className="text-[#1a7a3c] flex-shrink-0" />
                    <span className="text-xs sm:text-sm font-semibold text-slate-800">{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4 text-xs sm:text-sm font-bold text-[#1a7a3c]">
                <Link href="/how-it-works" className="hover:underline inline-flex items-center gap-1">
                  <span>See How MYST Works</span>
                  <ArrowRight size={14} />
                </Link>
                <span className="text-slate-300">•</span>
                <Link href="/security" className="hover:underline">
                  256-Bit Security Architecture
                </Link>
                <span className="text-slate-300">•</span>
                <Link href="/grievance" className="hover:underline">
                  Grievance Redressal Desk
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="rounded-3xl overflow-hidden border border-slate-200/90 shadow-[0_12px_40px_-10px_rgba(0,0,0,0.12)] relative bg-gray-900 group">
                <Image
                  src="/images/about-mission-vision.jpg"
                  alt="MYST Money mission, vision and algorithmic RBI lender discovery architecture"
                  width={1200}
                  height={675}
                  className="object-cover w-full h-auto group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-6 right-6 text-white text-xs font-mono">
                  <span className="text-emerald-400 font-bold block">{"// SYSTEM ARCHITECTURE"}</span>
                  <span>RBI Trust Monument • Algorithmic Alignment</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#f7faf8] border-t border-b border-gray-200/80 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Foundational Pillars"
            eyebrowIcon={<Target size={14} />}
            accent="emerald"
            titlePrefix="Our Mission, Vision & "
            titleHighlight="Core Values"
            subtitle="Guided by transparency, algorithmic neutrality, and unwavering borrower security."
          />

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <StaggerItem>
              <div className="h-full p-8 rounded-3xl bg-white border border-slate-200/90 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between space-y-6 group hover:-translate-y-1">
                <div className="space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-50/75 border border-emerald-200/75 text-emerald-600 flex items-center justify-center group-hover:scale-105 transition-transform shadow-2xs">
                    <Target size={28} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">Our Mission</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    To democratize institutional credit across India by building the country’s most reliable, neutral, and scam-proof lender discovery platform. We strive to eliminate unauthorized lending apps and predatory kickbacks, ensuring every borrower gets matched with the best institutional loan for their profile.
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-100 flex items-center gap-2 text-xs font-bold text-emerald-700">
                  <span>Empowering 10M+ Indian Borrowers</span>
                  <ArrowRight size={14} />
                </div>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="h-full p-8 rounded-3xl bg-white border border-slate-200/90 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between space-y-6 group hover:-translate-y-1">
                <div className="space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-sky-50/75 border border-sky-200/75 text-sky-600 flex items-center justify-center group-hover:scale-105 transition-transform shadow-2xs">
                    <Eye size={28} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">Our Vision</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    To establish MYST as India&apos;s benchmark credit intelligence ecosystem by 2030, where credit assessment is instantaneous, 100% paperless, and completely free from human bias. We envision an economy where creditworthy citizens never face rejection due to lack of market information.
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-100 flex items-center gap-2 text-xs font-bold text-sky-700">
                  <span>Algorithmic Neutrality by Design</span>
                  <ArrowRight size={14} />
                </div>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="h-full p-8 rounded-3xl bg-white border border-slate-200/90 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between space-y-6 group hover:-translate-y-1">
                <div className="space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-teal-50/75 border border-teal-200/75 text-teal-600 flex items-center justify-center group-hover:scale-105 transition-transform shadow-2xs">
                    <Gem size={28} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">Core Values</h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-gray-600 leading-relaxed">
                    <li className="flex items-start gap-2">
                      <strong className="text-gray-900">1. Transparency First:</strong>
                      <span>No hidden charges; flat ₹99 assessment.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <strong className="text-gray-900">2. Zero Bias:</strong>
                      <span>Matches based purely on approval probability.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <strong className="text-gray-900">3. Data Sovereignty:</strong>
                      <span>Zero spam calls; data strictly encrypted.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <strong className="text-gray-900">4. Borrower Dignity:</strong>
                      <span>Ethical, RBI-regulated partners only.</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-4 border-t border-gray-100 flex items-center gap-2 text-xs font-bold text-teal-700">
                  <span>Unyielding Integrity</span>
                  <ArrowRight size={14} />
                </div>
              </div>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedCtaBanner
            eyebrow="RBI Compliance Charter"
            title="Built Strictly in Alignment with RBI Digital Lending Framework"
            description="MYST functions strictly as a Lending Service Provider (LSP) portal. All agreements and disbursals occur directly between borrowers and RBI-regulated entities."
            buttonLabel={isLoggedIn ? "View My Dashboard" : "Start ₹99 Assessment"}
            onClick={isLoggedIn ? goToDashboard : undefined}
            href={isLoggedIn ? undefined : "/#home"}
            icon={<Landmark size={24} />}
            variant="dark"
            accent="emerald"
          />
        </div>
      </section>
    </PageWrapper>
  );
}
