"use client";

import Link from "next/link";
import PageWrapper from "../components/PageWrapper";
import SubpageHeader from "../components/SubpageHeader";
import { ShieldCheck, Mail, Phone } from "lucide-react";
import { ScrollReveal, StaggerGrid, StaggerItem } from "../components/MotionPrimitives";

export default function GrievanceClient() {
  return (
    <PageWrapper>
      <SubpageHeader
        title="Grievance Redressal & Nodal Desk"
        subtitle="Formal grievance mechanism in accordance with RBI Digital Lending Directives & IT Intermediary Rules."
        tag="CUSTOMER PROTECTION DESK"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Grievance Redressal" },
        ]}
      />

      <section className="py-16 lg:py-24 bg-white relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <ScrollReveal className="p-8 rounded-3xl bg-slate-50 border border-slate-200/90 flex flex-col sm:flex-row items-start sm:items-center gap-6 shadow-sm">
            <div className="w-16 h-16 rounded-2xl bg-emerald-50/85 border border-emerald-200/80 text-emerald-700 flex items-center justify-center flex-shrink-0 shadow-2xs">
              <ShieldCheck size={32} />
            </div>
            <div className="space-y-1">
              <span className="text-xs font-mono font-bold text-emerald-700 uppercase tracking-widest block">
                STATUTORY COMPLIANCE DESK
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
                Dedicated Grievance{" "}
                <span className="bg-gradient-to-r from-[#1a7a3c] to-teal-600 bg-clip-text text-transparent">
                  Redressal Mechanism
                </span>
              </h2>
              <p className="text-xs sm:text-sm text-gray-700 font-medium leading-relaxed">
                MYST Technologies Private Limited is committed to transparent customer service and prompt resolution of borrower complaints regarding algorithm fairness, data privacy, and technology fees.
              </p>
            </div>
          </ScrollReveal>

          <StaggerGrid className="space-y-6">
            <h3 className="text-xl font-black text-gray-900 tracking-tight">
              Grievance Escalation Matrix
            </h3>

            <StaggerItem>
              <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:shadow-md transition-all space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <span className="px-3 py-1 rounded-full bg-emerald-50/80 border border-emerald-200/75 text-emerald-700 text-xs font-bold uppercase font-mono">
                    LEVEL 1: CUSTOMER CARE DESK
                  </span>
                  <span className="text-xs text-slate-700 font-bold font-mono">
                    Resolution SLA: Within 24 Hours
                  </span>
                </div>
                <h4 className="text-base font-bold text-gray-900">
                  General Inquiries, OTP Issues &amp; Refund Requests
                </h4>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  For routine issues regarding mobile verification, payment receipts, or fee refunds, please contact our tier-1 support desk.
                </p>
                <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-gray-700 pt-2 border-t border-gray-100">
                  <div className="flex items-center gap-1.5">
                    <Mail size={14} className="text-emerald-600" />
                    <span>contact@mystmoney.in</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Phone size={14} className="text-emerald-600" />
                    <span>+91 9467101648</span>
                  </div>
                </div>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:shadow-md transition-all space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <span className="px-3 py-1 rounded-full bg-sky-50/80 border border-sky-200/75 text-sky-700 text-xs font-bold uppercase font-mono">
                    LEVEL 2: GRIEVANCE REDRESSAL OFFICER
                  </span>
                  <span className="text-xs text-slate-700 font-bold font-mono">
                    Resolution SLA: Within 48 Hours
                  </span>
                </div>
                <h4 className="text-base font-bold text-gray-900">
                  Appointed Statutory Grievance &amp; Nodal Officer
                </h4>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  If your complaint is not resolved satisfactorily at Level 1 within 24 hours, or if your inquiry involves data privacy or compliance, you may escalate to our Grievance Officer:
                </p>
                <div className="p-4 rounded-xl bg-white border border-gray-200 text-xs sm:text-sm font-mono space-y-1.5 text-gray-800">
                  <p><strong>Name:</strong> Mr. Raghavan Nair</p>
                  <p><strong>Designation:</strong> Head of Regulatory Compliance &amp; Grievance Officer</p>
                  <p><strong>Entity:</strong> MYST Technologies Pvt. Ltd.</p>
                  <p><strong>Office Address:</strong> 167, Rattakhera, PO Kuttabadh, Sirsa, Haryana, 125055, India</p>
                  <p><strong>Email:</strong> contact@mystmoney.in</p>
                  <p><strong>Phone:</strong> +91 9467101648</p>
                  <p><strong>Working Hours:</strong> Monday through Saturday, 9:30 AM to 6:30 PM IST</p>
                </div>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/90 shadow-xs hover:shadow-md transition-all space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <span className="px-3 py-1 rounded-full bg-teal-50/80 border border-teal-200/75 text-teal-700 text-xs font-bold uppercase font-mono">
                    LEVEL 3: RBI OMBUDSMAN (RESERVE BANK OF INDIA)
                  </span>
                  <span className="text-xs text-teal-700 font-bold font-mono">
                    Regulatory Apex Escalation
                  </span>
                </div>
                <h4 className="text-base font-bold text-gray-900">
                  Reserve Bank of India Integrated Ombudsman Scheme
                </h4>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  In the unlikely event that your complaint regarding a partner Scheduled Commercial Bank or NBFC is not addressed within 30 days, borrowers can lodge a complaint on the RBI Complaint Management System (CMS) portal at{" "}
                  <a
                    href="https://cms.rbi.org.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#1a7a3c] underline font-bold"
                  >
                    cms.rbi.org.in
                  </a>{" "}
                  or toll-free at 14448.
                </p>
              </div>
            </StaggerItem>
          </StaggerGrid>

          <div className="pt-6 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link href="/" className="text-sm font-bold text-[#1a7a3c] hover:underline">
              ← Return to Home
            </Link>
            <div className="flex items-center gap-4 text-xs text-gray-500">
              <Link href="/privacy-policy" className="hover:text-emerald-700 transition-colors">
                Privacy Policy
              </Link>
              <span>•</span>
              <Link href="/terms" className="hover:text-emerald-700 transition-colors">
                Terms of Service
              </Link>
              <span>•</span>
              <Link href="/refund-policy" className="hover:text-emerald-700 transition-colors">
                Refund Policy
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
