import type { Lender, LenderCategory } from "../types";

export interface ClientLenderLinkConfig {
  id: string;
  name: string;
  applyUrl: string;
  logo?: string;
  badge?: string;
  loanType?: string;
  rating?: number;
  reviewsCount?: number;
  minAmount?: number;
  maxAmount?: number;
  interestRate?: number;
  interestRateDisplay?: string;
  tenureMonths?: string;
  processingFee?: string;
  approvalTime?: string;
  minSalary?: number;
  rbiRegistered?: boolean;
  features?: string[];
}

export interface LenderSectionMeta {
  id: LenderCategory;
  title: string;
  shortLabel: string;
  subtitle: string;
}

export const LENDER_SECTIONS: LenderSectionMeta[] = [
  {
    id: "salaried",
    title: "Salaried Loans — Banks & Established NBFCs",
    shortLabel: "Salaried",
    subtitle: "Leading Scheduled Commercial Banks and established RBI-registered NBFCs for salaried borrowers.",
  },
  {
    id: "self_employed",
    title: "Self-Employed Loans — Business & MSME Partners",
    shortLabel: "Self-Employed",
    subtitle: "Dedicated lending partners and application links tailored for self-employed professionals, traders, and MSMEs.",
  },
  {
    id: "payday",
    title: "Payday Loans — Client Partner Instant Lenders",
    shortLabel: "Payday Loans",
    subtitle: "Dedicated short-term payday and instant salary advance lender links.",
  },
];

/**
 * Helper to easily map client-provided lender links into full Lender records
 * under an explicit category ("salaried" | "self_employed" | "payday").
 */
export function mapClientLenderLinks(
  category: LenderCategory,
  links: ClientLenderLinkConfig[]
): Lender[] {
  const isPayday = category === "payday";
  return links.map((item) => ({
    id: item.id,
    name: item.name,
    logo: item.logo || "",
    badge: item.badge || (isPayday ? "Payday Partner" : category === "self_employed" ? "Self-Employed Partner" : "RBI Partner"),
    rating: item.rating ?? 4.2,
    reviewsCount: item.reviewsCount ?? 1500,
    loanType: item.loanType || (isPayday ? "Payday / Short-Term Loan" : category === "self_employed" ? "Business & Self-Employed Loan" : "Personal Loan"),
    minAmount: item.minAmount ?? (isPayday ? 2000 : 50000),
    maxAmount: item.maxAmount ?? (isPayday ? 100000 : 2500000),
    interestRate: item.interestRate ?? (isPayday ? 22.0 : 12.5),
    interestRateDisplay: item.interestRateDisplay || (isPayday ? "22.00% p.a. onwards" : "12.50% - 21.00% p.a."),
    tenureMonths: item.tenureMonths || (isPayday ? "2 to 12 Months" : "12 to 60 Months"),
    processingFee: item.processingFee || "Up to 3.00% + GST",
    approvalTime: item.approvalTime || (isPayday ? "Instant (15 Mins)" : "2 to 6 Hours"),
    category,
    minSalary: item.minSalary ?? (isPayday ? 12000 : 20000),
    rbiRegistered: item.rbiRegistered ?? true,
    features: item.features || ["100% digital verification", "Direct partner portal application"],
    applyUrl: item.applyUrl,
  }));
}

/**
 * Normalizes any legacy or external (e.g. Supabase) category value into
 * one of the three strict lender categories so categories never mix.
 */
export function normalizeLenderCategory(rawCategory?: string, lenderId?: string): LenderCategory {
  if (lenderId && PAYDAY_LENDERS.some((l) => l.id === lenderId)) {
    return "payday";
  }
  if (lenderId && SELF_EMPLOYED_LENDERS.some((l) => l.id === lenderId)) {
    return "self_employed";
  }
  const normalized = String(rawCategory || "").trim().toLowerCase();
  if (normalized === "payday") return "payday";
  if (normalized === "self_employed" || normalized === "self-employed" || normalized === "business") {
    return "self_employed";
  }
  return "salaried";
}

// =============================================================================
// 1. SALARIED LENDERS (Banks & Established NBFCs)
// =============================================================================
export const SALARIED_LENDERS: Lender[] = [
  {
    "id": "hdfc-bank",
    "name": "HDFC Bank",
    "logo": "/logos/hdfc.png",
    "badge": "Top Rated Bank",
    "rating": 4.8,
    "reviewsCount": 14200,
    "loanType": "Personal Loan",
    "minAmount": 50000,
    "maxAmount": 4000000,
    "interestRate": 10.5,
    "interestRateDisplay": "10.50% - 15.00% p.a.",
    "tenureMonths": "12 to 72 Months",
    "processingFee": "Up to 1.50% + GST",
    "approvalTime": "2 to 4 Hours",
    "category": "salaried",
    "minSalary": 25000,
    "rbiRegistered": true,
    "features": [
      "Instant Disbursal for existing customers",
      "Zero documentation for pre-approved",
      "Flexible repayment tenures"
    ],
    "applyUrl": "https://www.hdfcbank.com/personal/borrow/popular-loans/personal-loan"
  },
  {
    "id": "icici-bank",
    "name": "ICICI Bank",
    "logo": "/logos/icici.png",
    "badge": "Fast Disbursal",
    "rating": 4.7,
    "reviewsCount": 12500,
    "loanType": "Personal Loan",
    "minAmount": 50000,
    "maxAmount": 5000000,
    "interestRate": 10.65,
    "interestRateDisplay": "10.65% - 16.00% p.a.",
    "tenureMonths": "12 to 60 Months",
    "processingFee": "Up to 2.00% + GST",
    "approvalTime": "30 Mins to 3 Hours",
    "category": "salaried",
    "minSalary": 30000,
    "rbiRegistered": true,
    "features": [
      "100% digital process",
      "No physical verification required",
      "Pre-approved loans for salary account holders"
    ],
    "applyUrl": "https://www.icicibank.com/personal-banking/loans/personal-loan"
  },
  {
    "id": "bajaj-finserv",
    "name": "Bajaj Finserv",
    "logo": "/logos/bajaj.png",
    "badge": "Popular NBFC",
    "rating": 4.6,
    "reviewsCount": 22400,
    "loanType": "Flexi Personal Loan",
    "minAmount": 30000,
    "maxAmount": 4000000,
    "interestRate": 11,
    "interestRateDisplay": "11.00% - 18.00% p.a.",
    "tenureMonths": "12 to 96 Months",
    "processingFee": "Up to 3.93% inclusive of taxes",
    "approvalTime": "Instant to 2 Hours",
    "category": "salaried",
    "minSalary": 25000,
    "rbiRegistered": true,
    "features": [
      "Withdraw funds on the go",
      "Pay interest only on utilized amount",
      "Part-prepayment at zero extra charge"
    ],
    "applyUrl": "https://www.bajajfinserv.in/personal-loan"
  },
  {
    "id": "kotak-bank",
    "name": "Kotak Mahindra Bank",
    "logo": "/logos/kotak.png",
    "badge": "Low Interest",
    "rating": 4.7,
    "reviewsCount": 9800,
    "loanType": "Personal Loan",
    "minAmount": 50000,
    "maxAmount": 4000000,
    "interestRate": 10.99,
    "interestRateDisplay": "10.99% - 17.50% p.a.",
    "tenureMonths": "12 to 60 Months",
    "processingFee": "Up to 2.50% + GST",
    "approvalTime": "2 to 4 Hours",
    "category": "salaried",
    "minSalary": 25000,
    "rbiRegistered": true,
    "features": [
      "Minimal documentation",
      "Quick approval online",
      "Part-payment facility available"
    ],
    "applyUrl": "https://www.kotak.com/en/personal-banking/loans/personal-loan.html"
  },
  {
    "id": "axis-bank",
    "name": "Axis Bank",
    "logo": "/logos/axis.png",
    "badge": "High Amount",
    "rating": 4.6,
    "reviewsCount": 11200,
    "loanType": "24x7 Instant Personal Loan",
    "minAmount": 50000,
    "maxAmount": 4000000,
    "interestRate": 10.75,
    "interestRateDisplay": "10.75% - 16.50% p.a.",
    "tenureMonths": "12 to 60 Months",
    "processingFee": "Up to 2.00% + GST",
    "approvalTime": "1 to 3 Hours",
    "category": "salaried",
    "minSalary": 20000,
    "rbiRegistered": true,
    "features": [
      "End-to-end paperless journey",
      "Competitive interest rates",
      "Zero foreclosure fee after 12 months"
    ],
    "applyUrl": "https://www.axisbank.com/retail/loans/personal-loan"
  },
  {
    "id": "tata-capital",
    "name": "Tata Capital",
    "logo": "/logos/tata.png",
    "badge": "Trusted Brand",
    "rating": 4.7,
    "reviewsCount": 8600,
    "loanType": "Personal Loan",
    "minAmount": 40000,
    "maxAmount": 3500000,
    "interestRate": 10.99,
    "interestRateDisplay": "10.99% - 19.00% p.a.",
    "tenureMonths": "12 to 72 Months",
    "processingFee": "Up to 2.75% + GST",
    "approvalTime": "30 Mins to 2 Hours",
    "category": "salaried",
    "minSalary": 20000,
    "rbiRegistered": true,
    "features": [
      "Backed by Tata Trust",
      "Overdraft facility available",
      "Customized repayment EMI structures"
    ],
    "applyUrl": "https://www.tatacapital.com/personal-loan.html"
  },
  {
    "id": "idfc-first-bank",
    "name": "IDFC FIRST Bank",
    "logo": "/logos/idfc.png",
    "badge": "Zero Paperwork",
    "rating": 4.8,
    "reviewsCount": 13100,
    "loanType": "Digital Personal Loan",
    "minAmount": 20000,
    "maxAmount": 2000000,
    "interestRate": 10.49,
    "interestRateDisplay": "10.49% - 16.99% p.a.",
    "tenureMonths": "9 to 60 Months",
    "processingFee": "Up to 3.50% + GST",
    "approvalTime": "1 to 2 Hours",
    "category": "salaried",
    "minSalary": 20000,
    "rbiRegistered": true,
    "features": [
      "Dynamic repayment options",
      "Zero foreclosure charges",
      "Transparent terms and conditions"
    ],
    "applyUrl": "https://www.idfcfirstbank.com/personal-banking/loans/personal-loan"
  },
  {
    "id": "indusind-bank",
    "name": "IndusInd Bank",
    "logo": "/logos/indusind.png",
    "badge": "Quick Disbursal",
    "rating": 4.5,
    "reviewsCount": 7400,
    "loanType": "Personal Loan",
    "minAmount": 30000,
    "maxAmount": 2500000,
    "interestRate": 10.49,
    "interestRateDisplay": "10.49% - 15.50% p.a.",
    "tenureMonths": "12 to 60 Months",
    "processingFee": "Up to 2.50% + GST",
    "approvalTime": "2 to 4 Hours",
    "category": "salaried",
    "minSalary": 25000,
    "rbiRegistered": true,
    "features": [
      "Speedy approvals with digital KYC",
      "Competitive interest rates",
      "No collateral or guarantor required"
    ],
    "applyUrl": "https://www.indusind.com/in/en/personal/loans/personal-loan.html"
  },
  {
    "id": "sbi",
    "name": "State Bank of India (SBI)",
    "logo": "/logos/sbi.png",
    "badge": "Lowest Rates",
    "rating": 4.6,
    "reviewsCount": 31000,
    "loanType": "Xpress Credit Loan",
    "minAmount": 100000,
    "maxAmount": 2000000,
    "interestRate": 10.3,
    "interestRateDisplay": "10.30% - 14.80% p.a.",
    "tenureMonths": "12 to 72 Months",
    "processingFee": "Nil to 1.50% + GST",
    "approvalTime": "4 to 24 Hours",
    "category": "salaried",
    "minSalary": 15000,
    "rbiRegistered": true,
    "features": [
      "India's largest public lender",
      "Lowest processing fees and margins",
      "Special rates for govt & PSU employees"
    ],
    "applyUrl": "https://sbi.co.in/web/personal-banking/loans/personal-loans"
  },
  {
    "id": "bank-of-baroda",
    "name": "Bank of Baroda",
    "logo": "/logos/bob.png",
    "badge": "Public Sector",
    "rating": 4.5,
    "reviewsCount": 8200,
    "loanType": "Baroda Personal Loan",
    "minAmount": 50000,
    "maxAmount": 2000000,
    "interestRate": 10.8,
    "interestRateDisplay": "10.80% - 16.25% p.a.",
    "tenureMonths": "12 to 60 Months",
    "processingFee": "1.00% to 2.00% + GST",
    "approvalTime": "6 to 24 Hours",
    "category": "salaried",
    "minSalary": 18000,
    "rbiRegistered": true,
    "features": [
      "Competitive ROI linked to Baroda BRLLR",
      "High loan eligibility",
      "Transparent processing"
    ],
    "applyUrl": "https://www.bankofbaroda.in/personal-banking/loans/personal-loan"
  },
  {
    "id": "punjab-national-bank",
    "name": "Punjab National Bank",
    "logo": "/logos/pnb.png",
    "badge": "PSU Giant",
    "rating": 4.4,
    "reviewsCount": 7100,
    "loanType": "PNB Sahyog Loan",
    "minAmount": 25000,
    "maxAmount": 1500000,
    "interestRate": 10.75,
    "interestRateDisplay": "10.75% - 15.60% p.a.",
    "tenureMonths": "12 to 60 Months",
    "processingFee": "Up to 1.00% + GST",
    "approvalTime": "12 to 24 Hours",
    "category": "salaried",
    "minSalary": 15000,
    "rbiRegistered": true,
    "features": [
      "Low interest rates for salaried employees",
      "Nationwide branch support",
      "No hidden charges"
    ],
    "applyUrl": "https://www.pnbindia.in/personal-loans.html"
  },
  {
    "id": "aditya-birla-capital",
    "name": "Aditya Birla Capital",
    "logo": "/logos/aditya.png",
    "badge": "Flexible Terms",
    "rating": 4.5,
    "reviewsCount": 6500,
    "loanType": "Personal Loan",
    "minAmount": 50000,
    "maxAmount": 5000000,
    "interestRate": 11.25,
    "interestRateDisplay": "11.25% - 18.00% p.a.",
    "tenureMonths": "12 to 84 Months",
    "processingFee": "Up to 2.50% + GST",
    "approvalTime": "2 to 4 Hours",
    "category": "salaried",
    "minSalary": 25000,
    "rbiRegistered": true,
    "features": [
      "Loans for self-employed professionals",
      "Longer tenure up to 7 years",
      "Quick digital disbursal"
    ],
    "applyUrl": "https://www.adityabirlacapital.com/personal-loan"
  },
  {
    "id": "muthoot-finance",
    "name": "Muthoot Finance",
    "logo": "/logos/muthoot.png",
    "badge": "Instant Approval",
    "rating": 4.6,
    "reviewsCount": 11500,
    "loanType": "Personal & Gold Loan",
    "minAmount": 15000,
    "maxAmount": 1000000,
    "interestRate": 11.99,
    "interestRateDisplay": "11.99% - 22.00% p.a.",
    "tenureMonths": "6 to 36 Months",
    "processingFee": "1.50% to 2.00% + GST",
    "approvalTime": "Instant to 1 Hour",
    "category": "salaried",
    "minSalary": 15000,
    "rbiRegistered": true,
    "features": [
      "Highest loan-to-value ratio",
      "Instant branch or online disbursal",
      "Low minimum CIBIL requirement"
    ],
    "applyUrl": "https://www.muthootfinance.com/personal-loan"
  },
  {
    "id": "piramal-finance",
    "name": "Piramal Finance",
    "logo": "/logos/piramal.png",
    "badge": "Self Employed Friendly",
    "rating": 4.5,
    "reviewsCount": 5200,
    "loanType": "Personal Loan",
    "minAmount": 25000,
    "maxAmount": 1000000,
    "interestRate": 11.49,
    "interestRateDisplay": "11.49% - 21.00% p.a.",
    "tenureMonths": "12 to 60 Months",
    "processingFee": "Up to 3.00% + GST",
    "approvalTime": "2 to 5 Hours",
    "category": "salaried",
    "minSalary": 18000,
    "rbiRegistered": true,
    "features": [
      "Loans for Tier 2 and Tier 3 cities",
      "Custom credit assessment without formal ITR",
      "Paperless online journey"
    ],
    "applyUrl": "https://www.piramalfinance.com/personal-loan"
  },
  {
    "id": "hero-fincorp",
    "name": "Hero FinCorp",
    "logo": "/logos/hero.png",
    "badge": "Fast Track",
    "rating": 4.4,
    "reviewsCount": 4800,
    "loanType": "Instant Personal Loan",
    "minAmount": 30000,
    "maxAmount": 500000,
    "interestRate": 12,
    "interestRateDisplay": "12.00% - 24.00% p.a.",
    "tenureMonths": "6 to 36 Months",
    "processingFee": "2.50% to 3.50% + GST",
    "approvalTime": "30 Mins to 2 Hours",
    "category": "salaried",
    "minSalary": 15000,
    "rbiRegistered": true,
    "features": [
      "Backed by Hero MotoCorp group",
      "Rapid credit approval app",
      "Flexible repayment tenures"
    ],
    "applyUrl": "https://www.herofincorp.com/personal-loan"
  },
  {
    "id": "lt-finance",
    "name": "L&T Finance",
    "logo": "/logos/lt.png",
    "badge": "High Sanction",
    "rating": 4.5,
    "reviewsCount": 6900,
    "loanType": "Consumer Loan",
    "minAmount": 50000,
    "maxAmount": 1500000,
    "interestRate": 11.5,
    "interestRateDisplay": "11.50% - 18.00% p.a.",
    "tenureMonths": "12 to 48 Months",
    "processingFee": "Up to 2.50% + GST",
    "approvalTime": "2 to 4 Hours",
    "category": "salaried",
    "minSalary": 20000,
    "rbiRegistered": true,
    "features": [
      "Pan-India presence",
      "Digital self-service app",
      "No hidden processing deductions"
    ],
    "applyUrl": "https://www.ltfs.com/personal-loans"
  },
  {
    "id": "iifl-finance",
    "name": "IIFL Finance",
    "logo": "/logos/iifl.png",
    "badge": "Instant Approval",
    "rating": 4.5,
    "reviewsCount": 8400,
    "loanType": "Quick Personal Loan",
    "minAmount": 5000,
    "maxAmount": 500000,
    "interestRate": 12.5,
    "interestRateDisplay": "12.50% - 26.00% p.a.",
    "tenureMonths": "3 to 42 Months",
    "processingFee": "2.00% to 4.00% + GST",
    "approvalTime": "30 Mins",
    "category": "salaried",
    "minSalary": 15000,
    "rbiRegistered": true,
    "features": [
      "Disbursal within minutes of approval",
      "Zero branch visit needed",
      "Low minimum salary criteria"
    ],
    "applyUrl": "https://www.iifl.com/personal-loans"
  },
  {
    "id": "poonawalla-fincorp",
    "name": "Poonawalla Fincorp",
    "logo": "/logos/poonawalla.png",
    "badge": "Zero Foreclosure",
    "rating": 4.6,
    "reviewsCount": 5100,
    "loanType": "Personal Loan",
    "minAmount": 50000,
    "maxAmount": 3000000,
    "interestRate": 10.99,
    "interestRateDisplay": "10.99% - 17.00% p.a.",
    "tenureMonths": "12 to 60 Months",
    "processingFee": "Up to 2.00% + GST",
    "approvalTime": "1 to 3 Hours",
    "category": "salaried",
    "minSalary": 25000,
    "rbiRegistered": true,
    "features": [
      "Zero hidden charges",
      "Zero prepayment charges on floating rate",
      "High loan eligibility limits"
    ],
    "applyUrl": "https://poonawallafincorp.com/personal-loan"
  },
  {
    "id": "navi-finserv",
    "name": "Navi Finserv",
    "logo": "/logos/navi.png",
    "badge": "100% Digital",
    "rating": 4.7,
    "reviewsCount": 28000,
    "loanType": "Cash Loan",
    "minAmount": 10000,
    "maxAmount": 2000000,
    "interestRate": 9.9,
    "interestRateDisplay": "9.90% - 24.00% p.a.",
    "tenureMonths": "3 to 72 Months",
    "processingFee": "Zero processing fee promotions",
    "approvalTime": "Instant (10 Mins)",
    "category": "salaried",
    "minSalary": 15000,
    "rbiRegistered": true,
    "features": [
      "Sachin Bansal founded fintech",
      "Paperless KYC via DigiLocker",
      "Instant bank transfer within minutes"
    ],
    "applyUrl": "https://navi.com/cash-loan"
  },
  {
    "id": "moneyview",
    "name": "MoneyView Loans",
    "logo": "/logos/moneyview.png",
    "badge": "Instant Disbursal",
    "rating": 4.6,
    "reviewsCount": 19400,
    "loanType": "Personal Loan",
    "minAmount": 5000,
    "maxAmount": 1000000,
    "interestRate": 13,
    "interestRateDisplay": "13.00% - 28.00% p.a.",
    "tenureMonths": "3 to 60 Months",
    "processingFee": "2.00% to 5.00% + GST",
    "approvalTime": "Instant (15 Mins)",
    "category": "salaried",
    "minSalary": 13500,
    "rbiRegistered": true,
    "features": [
      "Credit score starting 600 accepted",
      "Funds credited in under 2 hours",
      "Paperless online documentation"
    ],
    "applyUrl": "https://moneyview.in/personal-loan"
  },
  {
    "id": "kreditbee",
    "name": "KreditBee",
    "logo": "/logos/kreditbee.png",
    "badge": "Low CIBIL Friendly",
    "rating": 4.6,
    "reviewsCount": 26000,
    "loanType": "Personal Loan for Salaried & Self-Employed",
    "minAmount": 3000,
    "maxAmount": 400000,
    "interestRate": 14,
    "interestRateDisplay": "14.00% - 29.95% p.a.",
    "tenureMonths": "3 to 24 Months",
    "processingFee": "Up to 5.00% + GST",
    "approvalTime": "Instant (15 Mins)",
    "category": "salaried",
    "minSalary": 10000,
    "rbiRegistered": true,
    "features": [
      "Disbursal directly to bank account",
      "No physical documents required",
      "Multiple loan products from micro to flexi"
    ],
    "applyUrl": "https://kreditbee.in"
  },
  {
    "id": "cashe",
    "name": "CASHe",
    "logo": "/logos/cashe.png",
    "badge": "Social Score",
    "rating": 4.4,
    "reviewsCount": 15300,
    "loanType": "Instant Personal Loan",
    "minAmount": 1000,
    "maxAmount": 400000,
    "interestRate": 15,
    "interestRateDisplay": "15.00% - 30.00% p.a.",
    "tenureMonths": "3 to 18 Months",
    "processingFee": "Up to 3.00% + GST",
    "approvalTime": "Instant (15 Mins)",
    "category": "salaried",
    "minSalary": 15000,
    "rbiRegistered": true,
    "features": [
      "Proprietary SLQ credit assessment",
      "Buy Now Pay Later options",
      "Instant digital wallet and bank transfer"
    ],
    "applyUrl": "https://www.cashe.co.in"
  },
  {
    "id": "paysense",
    "name": "PaySense (LazyPay)",
    "logo": "/logos/paysense.png",
    "badge": "Zero Collateral",
    "rating": 4.5,
    "reviewsCount": 12100,
    "loanType": "Instant Cash Loan",
    "minAmount": 5000,
    "maxAmount": 500000,
    "interestRate": 14,
    "interestRateDisplay": "14.00% - 28.00% p.a.",
    "tenureMonths": "3 to 60 Months",
    "processingFee": "Up to 3.50% + GST",
    "approvalTime": "2 to 4 Hours",
    "category": "salaried",
    "minSalary": 15000,
    "rbiRegistered": true,
    "features": [
      "Affordable monthly EMI plans",
      "Simple 1-time documentation",
      "Available in 50+ Indian cities"
    ],
    "applyUrl": "https://www.gopaysense.com"
  },
  {
    "id": "fibe",
    "name": "Fibe (formerly EarlySalary)",
    "logo": "/logos/fibe.png",
    "badge": "Youth Friendly",
    "rating": 4.6,
    "reviewsCount": 17800,
    "loanType": "Instant Salary Advance & Loan",
    "minAmount": 5000,
    "maxAmount": 500000,
    "interestRate": 12,
    "interestRateDisplay": "12.00% - 26.00% p.a.",
    "tenureMonths": "3 to 36 Months",
    "processingFee": "Up to 3.00% + GST",
    "approvalTime": "Instant (10 Mins)",
    "category": "salaried",
    "minSalary": 15000,
    "rbiRegistered": true,
    "features": [
      "Salary advances up to 100% of pay",
      "No prepayment penalty",
      "Pre-approved limits within minutes"
    ],
    "applyUrl": "https://www.fibe.in"
  },
  {
    "id": "incred-finance",
    "name": "InCred Financial Services",
    "logo": "/logos/incred.png",
    "badge": "New Age NBFC",
    "rating": 4.5,
    "reviewsCount": 5700,
    "loanType": "Personal Loan",
    "minAmount": 50000,
    "maxAmount": 1000000,
    "interestRate": 13,
    "interestRateDisplay": "13.00% - 24.00% p.a.",
    "tenureMonths": "12 to 48 Months",
    "processingFee": "2.00% to 3.50% + GST",
    "approvalTime": "2 to 6 Hours",
    "category": "salaried",
    "minSalary": 18000,
    "rbiRegistered": true,
    "features": [
      "Digital end-to-end process",
      "Flexible repayment tenures",
      "Prompt customer support"
    ],
    "applyUrl": "https://www.incred.com"
  },
  {
    "id": "dmi-finance",
    "name": "DMI Finance",
    "logo": "/logos/dmi.png",
    "badge": "Fintech Partner",
    "rating": 4.4,
    "reviewsCount": 4900,
    "loanType": "Personal Loan",
    "minAmount": 10000,
    "maxAmount": 500000,
    "interestRate": 13.5,
    "interestRateDisplay": "13.50% - 26.00% p.a.",
    "tenureMonths": "6 to 36 Months",
    "processingFee": "Up to 4.00% + GST",
    "approvalTime": "Instant to 1 Hour",
    "category": "salaried",
    "minSalary": 15000,
    "rbiRegistered": true,
    "features": [
      "Powers Google Pay and Samsung loans",
      "Instant disbursement directly to UPI/Account",
      "Fully paperless KYC"
    ],
    "applyUrl": "https://www.dmifinance.in"
  },
  {
    "id": "finnable",
    "name": "Finnable Credit",
    "logo": "/logos/finnable.png",
    "badge": "Salary Special",
    "rating": 4.5,
    "reviewsCount": 4100,
    "loanType": "Salaried Personal Loan",
    "minAmount": 25000,
    "maxAmount": 1000000,
    "interestRate": 12.49,
    "interestRateDisplay": "12.49% - 22.00% p.a.",
    "tenureMonths": "6 to 48 Months",
    "processingFee": "Up to 3.00% + GST",
    "approvalTime": "1 to 3 Hours",
    "category": "salaried",
    "minSalary": 18000,
    "rbiRegistered": true,
    "features": [
      "Dedicated loans for private sector salaried employees",
      "Quick verification via net banking statement",
      "Transparent fees"
    ],
    "applyUrl": "https://www.finnable.com"
  },
  {
    "id": "federal-bank",
    "name": "Federal Bank",
    "logo": "/logos/federal.png",
    "badge": "Private Bank",
    "rating": 4.6,
    "reviewsCount": 7800,
    "loanType": "FedPremia Personal Loan",
    "minAmount": 50000,
    "maxAmount": 2500000,
    "interestRate": 10.99,
    "interestRateDisplay": "10.99% - 16.50% p.a.",
    "tenureMonths": "12 to 60 Months",
    "processingFee": "Up to 1.50% + GST",
    "approvalTime": "2 to 6 Hours",
    "category": "salaried",
    "minSalary": 25000,
    "rbiRegistered": true,
    "features": [
      "Attractive interest rates",
      "Minimal documentation",
      "Special rates for existing bank account holders"
    ],
    "applyUrl": "https://www.federalbank.co.in/personal-loans"
  },
  {
    "id": "yes-bank",
    "name": "YES Bank",
    "logo": "/logos/yesbank.png",
    "badge": "Fast Track Loan",
    "rating": 4.5,
    "reviewsCount": 8100,
    "loanType": "Personal Loan",
    "minAmount": 100000,
    "maxAmount": 4000000,
    "interestRate": 10.75,
    "interestRateDisplay": "10.75% - 17.00% p.a.",
    "tenureMonths": "12 to 60 Months",
    "processingFee": "Up to 2.50% + GST",
    "approvalTime": "2 to 4 Hours",
    "category": "salaried",
    "minSalary": 25000,
    "rbiRegistered": true,
    "features": [
      "Doorstep or 100% digital service",
      "Balance transfer with top-up options",
      "Transparent terms"
    ],
    "applyUrl": "https://www.yesbank.in/personal-banking/loans/personal-loan"
  },
  {
    "id": "rbl-bank",
    "name": "RBL Bank",
    "logo": "/logos/rbl.png",
    "badge": "Instant Approval",
    "rating": 4.5,
    "reviewsCount": 6800,
    "loanType": "Personal Loan",
    "minAmount": 50000,
    "maxAmount": 2000000,
    "interestRate": 11.25,
    "interestRateDisplay": "11.25% - 18.50% p.a.",
    "tenureMonths": "12 to 60 Months",
    "processingFee": "Up to 2.50% + GST",
    "approvalTime": "2 to 4 Hours",
    "category": "salaried",
    "minSalary": 22000,
    "rbiRegistered": true,
    "features": [
      "Hassle-free application",
      "Competitive interest rates",
      "Pre-approved loans for select customers"
    ],
    "applyUrl": "https://www.rblbank.com/personal-banking/loans/personal-loan"
  },
  {
    "id": "bandhan-bank",
    "name": "Bandhan Bank",
    "logo": "/logos/bandhan.png",
    "badge": "High Accessibility",
    "rating": 4.4,
    "reviewsCount": 5600,
    "loanType": "Personal Loan",
    "minAmount": 50000,
    "maxAmount": 1500000,
    "interestRate": 11.55,
    "interestRateDisplay": "11.55% - 17.90% p.a.",
    "tenureMonths": "12 to 60 Months",
    "processingFee": "Up to 2.00% + GST",
    "approvalTime": "4 to 12 Hours",
    "category": "salaried",
    "minSalary": 15000,
    "rbiRegistered": true,
    "features": [
      "Accessible to tier-2 & tier-3 semi-urban users",
      "Easy documentation",
      "Direct assistance"
    ],
    "applyUrl": "https://bandhanbank.com/personal/loans/personal-loan"
  },
  {
    "id": "south-indian-bank",
    "name": "South Indian Bank",
    "logo": "/logos/sib.png",
    "badge": "Regional Power",
    "rating": 4.4,
    "reviewsCount": 3800,
    "loanType": "SIB Magic Personal Loan",
    "minAmount": 50000,
    "maxAmount": 1000000,
    "interestRate": 11.8,
    "interestRateDisplay": "11.80% - 16.50% p.a.",
    "tenureMonths": "12 to 60 Months",
    "processingFee": "1.00% to 2.00% + GST",
    "approvalTime": "6 to 24 Hours",
    "category": "salaried",
    "minSalary": 20000,
    "rbiRegistered": true,
    "features": [
      "Low processing costs",
      "Quick processing for South India residents",
      "Flexible repayment tenure"
    ],
    "applyUrl": "https://www.southindianbank.com/personal/loans/personal-loan"
  },
  {
    "id": "smfg-india-credit",
    "name": "SMFG India Credit (Fullerton)",
    "logo": "/logos/smfg.png",
    "badge": "NBFC Leader",
    "rating": 4.5,
    "reviewsCount": 7100,
    "loanType": "Personal Loan",
    "minAmount": 30000,
    "maxAmount": 2500000,
    "interestRate": 11.99,
    "interestRateDisplay": "11.99% - 23.99% p.a.",
    "tenureMonths": "12 to 60 Months",
    "processingFee": "Up to 3.00% + GST",
    "approvalTime": "2 to 4 Hours",
    "category": "salaried",
    "minSalary": 20000,
    "rbiRegistered": true,
    "features": [
      "Backed by Sumitomo Mitsui Financial Group",
      "Loans for women entrepreneurs with special discounts",
      "Quick disbursals"
    ],
    "applyUrl": "https://www.smfgindiacredit.com/personal-loan"
  },
  {
    "id": "mahindra-finance",
    "name": "Mahindra Finance",
    "logo": "/logos/mahindra.png",
    "badge": "Mahindra Trust",
    "rating": 4.5,
    "reviewsCount": 6800,
    "loanType": "Personal Loan",
    "minAmount": 50000,
    "maxAmount": 1000000,
    "interestRate": 12,
    "interestRateDisplay": "12.00% - 21.00% p.a.",
    "tenureMonths": "12 to 48 Months",
    "processingFee": "Up to 3.00% + GST",
    "approvalTime": "4 to 8 Hours",
    "category": "salaried",
    "minSalary": 18000,
    "rbiRegistered": true,
    "features": [
      "Trust of the Mahindra group",
      "Minimal documentation for rural & urban clients",
      "Competitive rate bands"
    ],
    "applyUrl": "https://www.mahindrafinance.com/personal-loans"
  },
  {
    "id": "home-credit",
    "name": "Home Credit India",
    "logo": "/logos/homecredit.png",
    "badge": "Instant Micro Loan",
    "rating": 4.4,
    "reviewsCount": 14200,
    "loanType": "Instant Cash Loan",
    "minAmount": 10000,
    "maxAmount": 500000,
    "interestRate": 15,
    "interestRateDisplay": "15.00% - 32.00% p.a.",
    "tenureMonths": "6 to 36 Months",
    "processingFee": "Up to 4.00% + GST",
    "approvalTime": "Instant (15 Mins)",
    "category": "salaried",
    "minSalary": 12000,
    "rbiRegistered": true,
    "features": [
      "Zero collateral required",
      "Approvals with basic KYC documents",
      "Over 1 Crore happy customers"
    ],
    "applyUrl": "https://www.homecredit.co.in/personal-loan"
  },
  {
    "id": "tata-neu",
    "name": "Tata Neu Credit (Qmin)",
    "logo": "/logos/tataneu.png",
    "badge": "Instant Rewards",
    "rating": 4.7,
    "reviewsCount": 9300,
    "loanType": "Digital Personal Loan",
    "minAmount": 10000,
    "maxAmount": 1000000,
    "interestRate": 10.49,
    "interestRateDisplay": "10.49% - 18.00% p.a.",
    "tenureMonths": "3 to 60 Months",
    "processingFee": "Up to 2.00% + GST",
    "approvalTime": "Instant (10 Mins)",
    "category": "salaried",
    "minSalary": 20000,
    "rbiRegistered": true,
    "features": [
      "Earn NeuCoins on loan repayments",
      "Instant transfer to any Indian bank",
      "Zero paperwork digital flow"
    ],
    "applyUrl": "https://www.tataneu.com"
  }
];

// =============================================================================
// 2. SELF-EMPLOYED LENDERS (Core MSME NBFCs + Easy Client Link Mapping)
// =============================================================================
// Add client-provided self-employed lender links directly here:
export const CLIENT_SELF_EMPLOYED_LINKS: ClientLenderLinkConfig[] = [];

export const SELF_EMPLOYED_LENDERS: Lender[] = [
  {
    "id": "cholamandalam",
    "name": "Cholamandalam Investment",
    "logo": "/logos/chola.png",
    "badge": "Pan India Reach",
    "rating": 4.5,
    "reviewsCount": 6100,
    "loanType": "Personal & Business Loan",
    "minAmount": 50000,
    "maxAmount": 3000000,
    "interestRate": 11.75,
    "interestRateDisplay": "11.75% - 19.50% p.a.",
    "tenureMonths": "12 to 60 Months",
    "processingFee": "Up to 2.50% + GST",
    "approvalTime": "4 to 8 Hours",
    "category": "self_employed",
    "minSalary": 20000,
    "rbiRegistered": true,
    "features": [
      "Murugappa Group trust",
      "Loans for self-employed retailers & traders",
      "Customized EMI repayment"
    ],
    "applyUrl": "https://www.cholamandalam.com"
  },
  {
    "id": "godrej-capital",
    "name": "Godrej Capital",
    "logo": "/logos/godrej.png",
    "badge": "Godrej Trust",
    "rating": 4.6,
    "reviewsCount": 3900,
    "loanType": "Unsecured Business & Personal Loan",
    "minAmount": 100000,
    "maxAmount": 5000000,
    "interestRate": 11.25,
    "interestRateDisplay": "11.25% - 18.00% p.a.",
    "tenureMonths": "12 to 84 Months",
    "processingFee": "Up to 2.00% + GST",
    "approvalTime": "4 to 12 Hours",
    "category": "self_employed",
    "minSalary": 30000,
    "rbiRegistered": true,
    "features": [
      "Tailored for MSME entrepreneurs",
      "Flexible interest-only periods",
      "Fast digital document validation"
    ],
    "applyUrl": "https://www.godrejcapital.com"
  },
  ...mapClientLenderLinks("self_employed", CLIENT_SELF_EMPLOYED_LINKS),
];

// =============================================================================
// 3. PAYDAY LOANS (Strictly Client-Provided Payday Lender Links)
// =============================================================================
// Add any additional client-provided payday lender links directly here:
export const CLIENT_PAYDAY_LINKS: ClientLenderLinkConfig[] = [];

export const PAYDAY_LENDERS: Lender[] = [
  {
    "id": "kamakshi-money",
    "name": "Kamakshi Money",
    "logo": "/logos/kamakshi.png",
    "badge": "Quick Approval",
    "rating": 4.2,
    "reviewsCount": 3100,
    "loanType": "Instant Personal Loan",
    "minAmount": 1000,
    "maxAmount": 200000,
    "interestRate": 24,
    "interestRateDisplay": "24.00% p.a. onwards",
    "tenureMonths": "2 to 12 Months",
    "processingFee": "Up to 2.00% + GST",
    "approvalTime": "Instant (15 Mins)",
    "category": "payday",
    "minSalary": 10000,
    "rbiRegistered": true,
    "features": [
      "RBI-registered NBFC partner",
      "Minimal KYC – PAN & Aadhaar",
      "Same-day disbursal"
    ],
    "applyUrl": "https://www.kamakshimoney.com"
  },
  {
    "id": "ram-fincorp",
    "name": "Ram FinCorp",
    "logo": "/logos/ramfincorp.png",
    "badge": "Trusted NBFC",
    "rating": 4.3,
    "reviewsCount": 2800,
    "loanType": "Personal Loan",
    "minAmount": 10000,
    "maxAmount": 500000,
    "interestRate": 18,
    "interestRateDisplay": "18.00% - 28.00% p.a.",
    "tenureMonths": "6 to 36 Months",
    "processingFee": "Up to 3.00% + GST",
    "approvalTime": "1 to 4 Hours",
    "category": "payday",
    "minSalary": 15000,
    "rbiRegistered": true,
    "features": [
      "100% paperless process",
      "Instant bank transfer",
      "Flexible repayment plans"
    ],
    "applyUrl": "https://loans.ramfincorp.com"
  },
  {
    "id": "paapapay",
    "name": "PaapaPay",
    "logo": "/logos/paapapay.png",
    "badge": "Fast Disbursal",
    "rating": 4.1,
    "reviewsCount": 2200,
    "loanType": "Instant Personal Loan",
    "minAmount": 2000,
    "maxAmount": 100000,
    "interestRate": 22,
    "interestRateDisplay": "22.00% p.a. onwards",
    "tenureMonths": "3 to 12 Months",
    "processingFee": "Up to 3.00% + GST",
    "approvalTime": "Instant (10 Mins)",
    "category": "payday",
    "minSalary": 10000,
    "rbiRegistered": true,
    "features": [
      "RBI NBFC partner – Siddhi Traders",
      "Digital KYC via Aadhaar",
      "Quick salary advance"
    ],
    "applyUrl": "https://www.paapapay.in"
  },
  {
    "id": "instantrupeenow",
    "name": "InstantRupeeNow",
    "logo": "/logos/instantrupeenow.png",
    "badge": "Instant Cash",
    "rating": 4.1,
    "reviewsCount": 1900,
    "loanType": "Micro Personal Loan",
    "minAmount": 2000,
    "maxAmount": 100000,
    "interestRate": 24,
    "interestRateDisplay": "24.00% p.a. onwards",
    "tenureMonths": "2 to 12 Months",
    "processingFee": "Up to 3.00% + GST",
    "approvalTime": "Instant (15 Mins)",
    "category": "payday",
    "minSalary": 10000,
    "rbiRegistered": true,
    "features": [
      "100% digital application",
      "No physical branch visit",
      "Aadhaar & PAN based KYC"
    ],
    "applyUrl": "https://apply.instantrupeenow.com"
  },
  {
    "id": "paisaboxx",
    "name": "PaisaBoxx",
    "logo": "/logos/paisaboxx.png",
    "badge": "Micro Loan Specialist",
    "rating": 4,
    "reviewsCount": 1700,
    "loanType": "Short-term Personal Loan",
    "minAmount": 1000,
    "maxAmount": 50000,
    "interestRate": 26,
    "interestRateDisplay": "26.00% p.a. onwards",
    "tenureMonths": "2 to 6 Months",
    "processingFee": "Up to 4.00% + GST",
    "approvalTime": "Instant (15 Mins)",
    "category": "payday",
    "minSalary": 8000,
    "rbiRegistered": true,
    "features": [
      "RBI NBFC – Sawalsha Leasing",
      "Micro emergency loans",
      "Quick digital disbursal"
    ],
    "applyUrl": "https://www.paisaboxx.com"
  },
  {
    "id": "rupeedhan",
    "name": "RupeeDhan",
    "logo": "/logos/rupeedhan.png",
    "badge": "Quick Approval",
    "rating": 4.1,
    "reviewsCount": 2100,
    "loanType": "Instant Personal Loan",
    "minAmount": 5000,
    "maxAmount": 100000,
    "interestRate": 22,
    "interestRateDisplay": "22.00% - 36.00% p.a.",
    "tenureMonths": "3 to 12 Months",
    "processingFee": "Up to 3.00% + GST",
    "approvalTime": "Instant (10 Mins)",
    "category": "payday",
    "minSalary": 12000,
    "rbiRegistered": true,
    "features": [
      "NBFC partner – Surya Jyoti Leasing",
      "Paperless digital process",
      "Same-day bank transfer"
    ],
    "applyUrl": "https://rupeedhan.com"
  },
  {
    "id": "dhancash",
    "name": "DhanCash",
    "logo": "/logos/dhancash.png",
    "badge": "RBI NBFC",
    "rating": 4.2,
    "reviewsCount": 2400,
    "loanType": "Instant Personal Loan",
    "minAmount": 10000,
    "maxAmount": 500000,
    "interestRate": 20,
    "interestRateDisplay": "20.00% - 32.00% p.a.",
    "tenureMonths": "3 to 24 Months",
    "processingFee": "Up to 3.00% + GST",
    "approvalTime": "Instant (30 Mins)",
    "category": "payday",
    "minSalary": 15000,
    "rbiRegistered": true,
    "features": [
      "Operated by Ind Global Securities (NBFC)",
      "100% paperless journey",
      "Instant bank disbursal"
    ],
    "applyUrl": "https://www.dhancash.com"
  },
  {
    "id": "rupeeredee",
    "name": "RupeeRedee",
    "logo": "/logos/rupeeredee.png",
    "badge": "Flexible Tenure",
    "rating": 4.3,
    "reviewsCount": 5200,
    "loanType": "Instant Personal Loan",
    "minAmount": 2000,
    "maxAmount": 2500000,
    "interestRate": 18,
    "interestRateDisplay": "18.00% - 36.00% p.a.",
    "tenureMonths": "3 to 24 Months",
    "processingFee": "Up to 4.00% + GST",
    "approvalTime": "Instant (15 Mins)",
    "category": "payday",
    "minSalary": 15000,
    "rbiRegistered": true,
    "features": [
      "NBFC Partner – FincFriends Pvt Ltd",
      "Min CIBIL 600+",
      "Net-banking verification"
    ],
    "applyUrl": "https://www.rupeeredee.com"
  },
  {
    "id": "tezcredit",
    "name": "TezCredit",
    "logo": "/logos/tezcredit.png",
    "badge": "Easy & Instant",
    "rating": 4.2,
    "reviewsCount": 2600,
    "loanType": "Instant Digital Loan",
    "minAmount": 5000,
    "maxAmount": 250000,
    "interestRate": 22,
    "interestRateDisplay": "22.00% p.a. onwards",
    "tenureMonths": "3 to 18 Months",
    "processingFee": "Up to 3.00% + GST",
    "approvalTime": "Instant (15 Mins)",
    "category": "payday",
    "minSalary": 12000,
    "rbiRegistered": true,
    "features": [
      "RBI NBFC – Finagle Financial Services",
      "Official repayments via app/website only",
      "Full digital KYC"
    ],
    "applyUrl": "https://www.tezcredit.com"
  },
  {
    "id": "digicredit",
    "name": "DigiCredit",
    "logo": "/logos/digicredit.png",
    "badge": "Digital First",
    "rating": 4.1,
    "reviewsCount": 1800,
    "loanType": "Short-term Personal Loan",
    "minAmount": 2000,
    "maxAmount": 100000,
    "interestRate": 24,
    "interestRateDisplay": "24.00% p.a. onwards",
    "tenureMonths": "2 to 12 Months",
    "processingFee": "Up to 3.00% + GST",
    "approvalTime": "Instant (15 Mins)",
    "category": "payday",
    "minSalary": 10000,
    "rbiRegistered": true,
    "features": [
      "NBFC Partners – Khosya Finlease & DSG Investments",
      "Paperless KYC online",
      "Emergency micro loans"
    ],
    "applyUrl": "https://digicredit.in"
  },
  {
    "id": "creditmines",
    "name": "CreditMines",
    "logo": "/logos/creditmines.png",
    "badge": "Micro Specialist",
    "rating": 4,
    "reviewsCount": 1500,
    "loanType": "Micro Personal Loan",
    "minAmount": 2000,
    "maxAmount": 30000,
    "interestRate": 28,
    "interestRateDisplay": "28.00% p.a. onwards",
    "tenureMonths": "3 to 6 Months",
    "processingFee": "Up to 4.00% + GST",
    "approvalTime": "Instant (15 Mins)",
    "category": "payday",
    "minSalary": 8000,
    "rbiRegistered": true,
    "features": [
      "RBI NBFC – Mahan Industries Ltd",
      "Salaried, self-employed & gig workers welcome",
      "Fully unsecured"
    ],
    "applyUrl": "https://creditmines.com"
  },
  {
    "id": "suryaloan",
    "name": "SuryaLoan",
    "logo": "/logos/suryaloan.png",
    "badge": "Instant Approval",
    "rating": 4.2,
    "reviewsCount": 2300,
    "loanType": "Instant Personal Loan",
    "minAmount": 10000,
    "maxAmount": 120000,
    "interestRate": 22,
    "interestRateDisplay": "22.00% - 36.00% p.a.",
    "tenureMonths": "3 to 12 Months",
    "processingFee": "Up to 3.00% + GST",
    "approvalTime": "Instant (15 Mins)",
    "category": "payday",
    "minSalary": 15000,
    "rbiRegistered": true,
    "features": [
      "NBFC Partner – Raghavi Finance Ltd",
      "Digital PAN & Aadhaar KYC",
      "Direct bank disbursal"
    ],
    "applyUrl": "https://suryaloan.com"
  },
  {
    "id": "salaryontime",
    "name": "SalaryOnTime",
    "logo": "/logos/salaryontime.png",
    "badge": "Salary Advance",
    "rating": 4.2,
    "reviewsCount": 2700,
    "loanType": "Salary Advance Loan",
    "minAmount": 10000,
    "maxAmount": 100000,
    "interestRate": 20,
    "interestRateDisplay": "20.00% - 30.00% p.a.",
    "tenureMonths": "3 to 12 Months",
    "processingFee": "Up to 3.00% + GST",
    "approvalTime": "1 to 2 Hours",
    "category": "payday",
    "minSalary": 30000,
    "rbiRegistered": true,
    "features": [
      "Min salary ₹30,000/month",
      "RBI NBFC partner verified",
      "100% digital application"
    ],
    "applyUrl": "https://salaryontime.com"
  },
  {
    "id": "salaryadda",
    "name": "SalaryAdda",
    "logo": "/logos/salaryadda.png",
    "badge": "Salaried Specialist",
    "rating": 4.1,
    "reviewsCount": 2000,
    "loanType": "Salary Advance Loan",
    "minAmount": 5000,
    "maxAmount": 100000,
    "interestRate": 22,
    "interestRateDisplay": "22.00% - 36.00% p.a.",
    "tenureMonths": "2 to 12 Months",
    "processingFee": "Up to 3.00% + GST",
    "approvalTime": "1 to 3 Hours",
    "category": "payday",
    "minSalary": 25000,
    "rbiRegistered": true,
    "features": [
      "NBFC Partners – Ampire Finance & Naman Finlease",
      "Flexible 61–365 day tenures",
      "Paperless process"
    ],
    "applyUrl": "https://salaryadda.com"
  },
  {
    "id": "financebabu",
    "name": "Finance Babu",
    "logo": "/logos/financebabu.png",
    "badge": "Personal Term Loan",
    "rating": 4.1,
    "reviewsCount": 1600,
    "loanType": "Personal Term Loan",
    "minAmount": 5000,
    "maxAmount": 200000,
    "interestRate": 22,
    "interestRateDisplay": "22.00% p.a. onwards",
    "tenureMonths": "3 to 24 Months",
    "processingFee": "Up to 3.00% + GST",
    "approvalTime": "1 to 4 Hours",
    "category": "payday",
    "minSalary": 12000,
    "rbiRegistered": true,
    "features": [
      "LSP – Fintech Cloud Pvt Ltd",
      "NBFC Partner – CP Capital Limited",
      "100% paperless process"
    ],
    "applyUrl": "https://financebabu.com"
  },
  {
    "id": "loanone",
    "name": "LoanOne",
    "logo": "/logos/loanone.png",
    "badge": "Quick Disbursal",
    "rating": 4.2,
    "reviewsCount": 2100,
    "loanType": "Instant Personal Loan",
    "minAmount": 10000,
    "maxAmount": 200000,
    "interestRate": 20,
    "interestRateDisplay": "20.00% - 32.00% p.a.",
    "tenureMonths": "3 to 18 Months",
    "processingFee": "Up to 3.00% + GST",
    "approvalTime": "1 to 3 Hours",
    "category": "payday",
    "minSalary": 15000,
    "rbiRegistered": true,
    "features": [
      "Operated by AssistFin Technologies",
      "NBFC – Altura Financial Services",
      "Salary & personal loan options"
    ],
    "applyUrl": "https://www.loanone.in"
  },
  {
    "id": "loanison",
    "name": "Loanison",
    "logo": "/logos/loanison.png",
    "badge": "Fast Digital Lending",
    "rating": 4,
    "reviewsCount": 1400,
    "loanType": "Instant Digital Personal Loan",
    "minAmount": 5000,
    "maxAmount": 100000,
    "interestRate": 24,
    "interestRateDisplay": "24.00% p.a. onwards",
    "tenureMonths": "3 to 12 Months",
    "processingFee": "Up to 3.00% + GST",
    "approvalTime": "Instant (15 Mins)",
    "category": "payday",
    "minSalary": 10000,
    "rbiRegistered": true,
    "features": [
      "RBI NBFC – Naman Finlease Pvt Ltd",
      "Fully digital application",
      "Quick bank disbursal"
    ],
    "applyUrl": "https://loanison.com"
  },
  {
    "id": "cashmysalary",
    "name": "Cash My Salary",
    "logo": "/logos/cashmysalary.png",
    "badge": "Salary Advance",
    "rating": 4.2,
    "reviewsCount": 2500,
    "loanType": "Instant Salary Advance Loan",
    "minAmount": 5000,
    "maxAmount": 100000,
    "interestRate": 22,
    "interestRateDisplay": "22.00% - 36.00% p.a.",
    "tenureMonths": "2 to 12 Months",
    "processingFee": "Up to 3.00% + GST",
    "approvalTime": "Instant (15 Mins)",
    "category": "payday",
    "minSalary": 15000,
    "rbiRegistered": true,
    "features": [
      "NBFC Partner – Regency Fincorp Ltd",
      "Emergency salary advance",
      "Direct bank disbursal"
    ],
    "applyUrl": "https://cashmysalary.com"
  },
  {
    "id": "abhimoney",
    "name": "AbhiMoney",
    "logo": "/logos/abhimoney.png",
    "badge": "Micro Cash Loan",
    "rating": 4,
    "reviewsCount": 1300,
    "loanType": "Micro Personal Loan",
    "minAmount": 1000,
    "maxAmount": 30000,
    "interestRate": 26,
    "interestRateDisplay": "26.00% p.a. onwards",
    "tenureMonths": "2 to 6 Months",
    "processingFee": "Up to 4.00% + GST",
    "approvalTime": "Instant (15 Mins)",
    "category": "payday",
    "minSalary": 8000,
    "rbiRegistered": true,
    "features": [
      "NBFC – CNMP Investments Pvt Ltd",
      "For salaried, self-employed & gig workers",
      "Mobile app-based process"
    ],
    "applyUrl": "https://abhimoney.in"
  },
  {
    "id": "justrupee",
    "name": "JustRupee",
    "logo": "/logos/justrupee.png",
    "badge": "Quick Small Loan",
    "rating": 4,
    "reviewsCount": 1200,
    "loanType": "Short-term Personal Loan",
    "minAmount": 2000,
    "maxAmount": 30000,
    "interestRate": 26,
    "interestRateDisplay": "26.00% p.a. onwards",
    "tenureMonths": "2 to 6 Months",
    "processingFee": "Up to 4.00% + GST",
    "approvalTime": "Instant (15 Mins)",
    "category": "payday",
    "minSalary": 8000,
    "rbiRegistered": true,
    "features": [
      "NBFC Partner – Finitial Capital Services",
      "100% paperless digital process",
      "Emergency micro loans"
    ],
    "applyUrl": "https://justrupee.com"
  },
  {
    "id": "mymoneybazaar",
    "name": "My Money Bazaar",
    "logo": "/logos/mymoneybazaar.png",
    "badge": "Multi-Product Platform",
    "rating": 4.2,
    "reviewsCount": 2000,
    "loanType": "Personal Loan",
    "minAmount": 10000,
    "maxAmount": 500000,
    "interestRate": 18,
    "interestRateDisplay": "18.00% - 36.00% p.a.",
    "tenureMonths": "3 to 24 Months",
    "processingFee": "Up to 3.00% + GST",
    "approvalTime": "1 to 4 Hours",
    "category": "payday",
    "minSalary": 15000,
    "rbiRegistered": true,
    "features": [
      "LSP platform with RBI-registered NBFCs",
      "Quick digital application",
      "Noida-based fintech platform"
    ],
    "applyUrl": "https://mymoneybazaar.com"
  },
  {
    "id": "nexiloans",
    "name": "NexiLoans",
    "logo": "/logos/nexiloans.png",
    "badge": "Instant Emergency Loan",
    "rating": 4.2,
    "reviewsCount": 1900,
    "loanType": "Instant Personal Loan",
    "minAmount": 5000,
    "maxAmount": 100000,
    "interestRate": 22,
    "interestRateDisplay": "22.00% - 36.00% p.a.",
    "tenureMonths": "3 to 12 Months",
    "processingFee": "Up to 3.00% + GST",
    "approvalTime": "Instant (15 Mins)",
    "category": "payday",
    "minSalary": 12000,
    "rbiRegistered": true,
    "features": [
      "NBFC Partner – Yashik Finlease Pvt Ltd",
      "Medical, travel & emergency use",
      "Mobile app & web portal"
    ],
    "applyUrl": "https://www.nexiloans.com"
  },
  ...mapClientLenderLinks("payday", CLIENT_PAYDAY_LINKS),
];

export const LENDERS_BY_CATEGORY: Record<LenderCategory, Lender[]> = {
  salaried: SALARIED_LENDERS,
  self_employed: SELF_EMPLOYED_LENDERS,
  payday: PAYDAY_LENDERS,
};

export const LENDERS_DATABASE: Lender[] = [
  ...SALARIED_LENDERS,
  ...SELF_EMPLOYED_LENDERS,
  ...PAYDAY_LENDERS,
];
