"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Check, X as CloseIcon, AlertTriangle, Cpu, Lock, Coins, Award } from "lucide-react";
import { FaBuildingColumns } from "react-icons/fa6";
import { useAuth } from "../context/AuthContext";
import {
  SectionHeading,
  StaggerGrid,
  StaggerItem,
  ScrollReveal,
  AnimatedCtaBanner,
} from "./MotionPrimitives";

interface WhyChooseMystProps {
  onStart?: () => void;
}

export default function WhyChooseMyst({ onStart }: WhyChooseMystProps) {
  const { isLoggedIn, goToDashboard } = useAuth();

  const handleAction = () => {
    if (isLoggedIn) {
      goToDashboard();
      return;
    }
    if (onStart) {
      onStart();
    } else {
      goToDashboard();
    }
  };
  const comparisonData = [
    {
      feature: "Partner Institutions",
      myst: "Only RBI-Registered Banks & NBFCs",
      dsa: "Unverified private agents / Single bank bias",
      apps: "High risk of unregulated Chinese scam apps",
    },
    {
      feature: "CIBIL Bureau Impact",
      myst: "0 Hard Inquiries (Soft Eligibility Check)",
      dsa: "Multiple hard inquiries (Drops 25-50 points)",
      apps: "Spam applications across dozens of NBFCs",
    },
    {
      feature: "Brokerage & Fees",
      myst: "Flat ₹99 Tech Assessment (No Commission)",
      dsa: "1.5% to 3.5% hidden commission deducted",
      apps: "Deceptive 30% to 50% upfront processing fee",
    },
    {
      feature: "Data Privacy & Security",
      myst: "256-Bit TLS Vault (No data sharing/selling)",
      dsa: "Phone numbers sold to insurance telemarketers",
      apps: "Unauthorized gallery & contact list harvesting",
    },
    {
      feature: "Disbursal Speed",
      myst: "Instant e-Sanction within 2 to 4 Hours",
      dsa: "5 to 14 days of tedious physical paperwork",
      apps: "Instant but with 7-day extortion tenures",
    },
  ];

  const scorecards = [
    {
      icon: <FaBuildingColumns size={21} />,
      badge: "100% RBI",
      badgeColor: "text-emerald-700 bg-emerald-50/70 border-emerald-200/75",
      iconColor: "text-emerald-600 bg-emerald-50/70 border-emerald-200/75 group-hover:bg-emerald-100/80",
      hoverBorder: "hover:border-emerald-200",
      title: "38+ Regulated Banks",
      desc: "We exclusively match you with Scheduled Commercial Banks and RBI-licensed NBFCs. Zero fraudulent apps.",
    },
    {
      icon: <Cpu size={21} />,
      badge: "SCORE 99.2%",
      badgeColor: "text-sky-700 bg-sky-50/70 border-sky-200/75",
      iconColor: "text-sky-600 bg-sky-50/70 border-sky-200/75 group-hover:bg-sky-100/80",
      hoverBorder: "hover:border-sky-200",
      title: "AI Risk Scoring",
      desc: "Proprietary matching evaluates 18+ risk parameters to recommend lenders where your approval chance is highest.",
    },
    {
      icon: <Lock size={21} />,
      badge: "0 DROP",
      badgeColor: "text-indigo-700 bg-indigo-50/65 border-indigo-200/70",
      iconColor: "text-indigo-600 bg-indigo-50/65 border-indigo-200/70 group-hover:bg-indigo-100/75",
      hoverBorder: "hover:border-indigo-200",
      title: "Soft Bureau Check",
      desc: "Discover matching lenders without triggering hard bureau queries. Protect your CIBIL score completely.",
    },
    {
      icon: <Coins size={21} />,
      badge: "FLAT ₹99",
      badgeColor: "text-amber-700 bg-amber-50/65 border-amber-200/70",
      iconColor: "text-amber-600 bg-amber-50/65 border-amber-200/70 group-hover:bg-amber-100/75",
      hoverBorder: "hover:border-amber-200",
      title: "Zero Broker Cut",
      desc: "No 2% to 3% cuts on loan sanction. A simple one-time technology fee gives you direct bank application links.",
    },
  ];

  return (
    <section id="why-myst" className="py-20 lg:py-28 bg-white relative overflow-hidden border-t border-slate-100">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Upgraded Animated Dual-Tone Section Header */}
        <SectionHeading
          eyebrow="The Uncompromised Advantage"
          eyebrowIcon={<ShieldCheck size={14} />}
          accent="teal"
          titlePrefix="Why 2,00,000+ Borrowers "
          titleHighlight="Choose MYST"
          subtitle="Eliminating predatory middlemen and unauthorized lending traps. Here is how we engineer a safer, cheaper, and faster loan discovery experience."
        />

        {/* 4 Scorecards with Clean Monochrome Architecture */}
        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {scorecards.map((card, idx) => (
            <StaggerItem key={idx}>
              <motion.div
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                className={`relative h-full p-6 rounded-2xl bg-white border border-slate-200/90 ${card.hoverBorder} hover:shadow-xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.06)] transition-shadow duration-300 group overflow-hidden`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className={`w-12 h-12 rounded-xl border flex items-center justify-center group-hover:scale-105 transition-all duration-300 shadow-2xs ${card.iconColor}`}>
                    {card.icon}
                  </div>
                  <span className={`text-[10px] font-mono font-bold uppercase tracking-widest border px-2.5 py-1 rounded-full ${card.badgeColor}`}>
                    {card.badge}
                  </span>
                </div>
                <h3 className="text-base font-extrabold text-slate-950 mb-1.5">{card.title}</h3>
                <p className="text-xs text-slate-700 leading-relaxed font-medium">{card.desc}</p>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerGrid>

        {/* Comparison Table with Scroll Reveal */}
        <ScrollReveal className="rounded-2xl bg-white border border-slate-200/90 shadow-[0_6px_30px_-6px_rgba(0,0,0,0.08)] overflow-hidden mb-14">
          <div className="px-6 sm:px-8 py-5 border-b border-gray-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <span className="text-[11px] font-mono text-slate-600 uppercase tracking-wider block font-bold">
                // TRANSPARENCY BENCHMARK
              </span>
              <h3 className="text-lg sm:text-xl font-black text-slate-950 mt-0.5">
                MYST vs. Traditional Market Alternatives
              </h3>
            </div>
            <span className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-mono font-bold whitespace-nowrap">
              Updated for 2026 RBI Regulations
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="bg-slate-50 text-xs font-mono text-slate-700 font-bold uppercase tracking-wider border-b border-slate-200">
                  <th className="py-3.5 px-6 font-bold">Feature / Parameter</th>
                  <th className="py-3.5 px-6 text-slate-950 font-extrabold bg-slate-100/90">
                    MYST Discovery Engine
                  </th>
                  <th className="py-3.5 px-6 font-bold text-slate-700">Traditional DSA Broker</th>
                  <th className="py-3.5 px-6 font-bold text-slate-700">Instant Loan Apps</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {comparisonData.map((row, idx) => (
                  <tr key={idx} className="hover:bg-gray-50/60 transition-colors">
                    <td className="py-4 px-6 font-extrabold text-slate-950 whitespace-nowrap">
                      {row.feature}
                    </td>
                    <td className="py-4 px-6 text-slate-950 font-bold bg-slate-50/60">
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded-full bg-[#1a7a3c]/15 text-[#1a7a3c] flex items-center justify-center flex-shrink-0">
                          <Check size={10} strokeWidth={3} />
                        </div>
                        <span>{row.myst}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-slate-600 font-medium">
                      <div className="flex items-center gap-2">
                        <AlertTriangle size={13} className="text-slate-400 flex-shrink-0" />
                        <span>{row.dsa}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-slate-600 font-medium">
                      <div className="flex items-center gap-2">
                        <CloseIcon size={13} className="text-slate-400 flex-shrink-0" />
                        <span>{row.apps}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ScrollReveal>

        {/* Animated Social Proof CTA Strip */}
        <AnimatedCtaBanner
          eyebrow="Avg Savings ₹45,000 in Commission & Interest"
          title="Joined by 2,00,000+ Indian Borrowers"
          description="Verify your eligibility score across 38+ RBI-licensed institutions with zero broker cuts."
          buttonLabel="Check My Approval Odds"
          onClick={handleAction}
          icon={<Award size={24} />}
          variant="light"
          accent="emerald"
        />

      </div>

    </section>
  );
}
