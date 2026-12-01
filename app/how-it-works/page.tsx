"use client";

import PageWrapper from "../components/PageWrapper";
import SubpageHeader from "../components/SubpageHeader";
import { ShieldCheck, Sparkles, Smartphone, UserCheck, CreditCard } from "lucide-react";
import HowItWorks from "../components/HowItWorks";
import { useAuth } from "../context/AuthContext";
import {
  SectionHeading,
  StaggerGrid,
  StaggerItem,
  AnimatedCtaBanner,
} from "../components/MotionPrimitives";

export default function HowItWorksPage() {
  const { isLoggedIn, goToDashboard } = useAuth();
  const detailedStages = [
    {
      num: "01",
      title: "Mobile Verification",
      desc: "Enter your WhatsApp/mobile number to receive a secure 6-digit OTP. We create an isolated encrypted profile session protected by DPDPA 2023 regulations.",
      icon: Smartphone,
      badgeBg: "bg-slate-900",
      cardStyle: "bg-white border-slate-200/90 hover:border-slate-300",
    },
    {
      num: "02",
      title: "Risk Profiling",
      desc: "Share basic employment, net monthly income, and pin code details. Our AI models evaluate debt-to-income (FOIR) ratios and industry credit risk.",
      icon: UserCheck,
      badgeBg: "bg-slate-900",
      cardStyle: "bg-white border-slate-200/90 hover:border-slate-300",
    },
    {
      num: "03",
      title: "₹99 Tech Fee",
      desc: "Pay a flat one-time technology assessment fee via UPI, Cards, or Net Banking. We never charge 2% to 3% loan cuts or monthly hidden charges.",
      icon: CreditCard,
      badgeBg: "bg-slate-900",
      cardStyle: "bg-white border-slate-200/90 hover:border-slate-300",
    },
    {
      num: "04",
      title: "Direct Application",
      desc: "Access your personalized dashboard with 38+ RBI-registered lenders ranked by approval probability. Click direct official bank links to disburse funds.",
      icon: Sparkles,
      badgeBg: "bg-slate-900",
      cardStyle: "bg-white border-slate-200/90 hover:border-slate-300",
    },
  ];

  return (
    <PageWrapper>
      <SubpageHeader
        title="How It Works"
        subtitle="A completely paperless, 4-step digital journey from profile assessment to direct bank disbursal."
        tag="STEP-BY-STEP LENDER DISCOVERY ROADMAP"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "How It Works" },
        ]}
      />

      {/* Main Roadmap Component */}
      <HowItWorks />

      {/* Detailed Technical Stages */}
      <section className="py-20 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          <SectionHeading
            eyebrow="Transparent Process Breakdown"
            eyebrowIcon={<Sparkles size={14} />}
            accent="emerald"
            titlePrefix="What Happens "
            titleHighlight="Behind the Scenes"
            subtitle="How our proprietary algorithms pair you with lenders with 90%+ approval odds in under 3 minutes."
            className="mb-0"
          />

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {detailedStages.map((stage) => {
              const Icon = stage.icon;
              return (
                <StaggerItem key={stage.num}>
                  <div className={`h-full p-6 rounded-2xl border transition-all hover:shadow-xl hover:-translate-y-1 space-y-4 ${stage.cardStyle}`}>
                    <div className="flex items-center justify-between">
                      <div className={`w-12 h-12 rounded-xl ${stage.badgeBg} text-white flex items-center justify-center font-black text-lg shadow-md font-mono`}>
                        {stage.num}
                      </div>
                      <Icon size={22} className="text-slate-600" />
                    </div>
                    <h3 className="text-lg font-extrabold text-gray-900">{stage.title}</h3>
                    <p className="text-xs sm:text-sm text-gray-700 leading-relaxed font-medium">
                      {stage.desc}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>

          {/* Animated Soft Inquiry Guarantee CTA */}
          <AnimatedCtaBanner
            eyebrow="Soft Bureau Protection"
            title="Zero Impact on Your CIBIL Score Guaranteed"
            description="MYST runs an encrypted soft diagnostic. Multiple bank applications won't penalize your credit history."
            buttonLabel={isLoggedIn ? "View My Dashboard" : "Start Discovery Now"}
            onClick={isLoggedIn ? goToDashboard : undefined}
            href={isLoggedIn ? undefined : "/#home"}
            icon={<ShieldCheck size={24} />}
            variant="dark"
            accent="emerald"
          />

        </div>
      </section>
    </PageWrapper>
  );
}
