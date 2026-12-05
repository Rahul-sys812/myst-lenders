export interface LoanCategoryItem {
  id: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  href: string;
  maxAmount: string;
  interest: string;
  tenure: string;
  badge: string;
  desc: string;
  accent: "emerald" | "blue" | "amber" | "purple" | "teal";
  iconName: "briefcase" | "building" | "zap" | "user" | "home" | "coins" | "graduation" | "landmark";
}

export const ALL_LOAN_CATEGORIES: LoanCategoryItem[] = [
  {
    id: "salaried",
    title: "Salaried Personal Loans",
    shortTitle: "Salaried Loans",
    subtitle: "For corporate, MNC, and government employees",
    image: "/images/loan-salaried.jpg",
    imageWidth: 1200,
    imageHeight: 800,
    imageAlt: "Salaried personal loan matching from RBI-registered Indian banks on MYST Money",
    href: "/loan-categories/salaried",
    maxAmount: "Up to ₹40 Lakhs",
    interest: "10.49% - 14.50% p.a.",
    tenure: "12 - 72 Months",
    badge: "Lowest Interest Rates",
    desc: "Special corporate pricing with minimal documentation and same-day digital approvals for salaried Indian professionals.",
    accent: "emerald",
    iconName: "briefcase",
  },
  {
    id: "business",
    title: "Self-Employed & MSME Loans",
    shortTitle: "Self-Employed & MSME",
    subtitle: "For business owners, retailers, and entrepreneurs",
    image: "/images/loan-business.jpg",
    imageWidth: 1200,
    imageHeight: 828,
    imageAlt: "Collateral-free MSME and business loan matching in India via MYST Money",
    href: "/loan-categories/business",
    maxAmount: "Up to ₹1.5 Crores",
    interest: "13.50% - 18.00% p.a.",
    tenure: "12 - 84 Months",
    badge: "Collateral-Free",
    desc: "Unsecured business growth capital and flexible overdraft limits assessed purely on annual GST turnover and bank cashflow.",
    accent: "blue",
    iconName: "building",
  },
  {
    id: "instant",
    title: "Instant Cash & Micro Loans",
    shortTitle: "Instant Cash Loans",
    subtitle: "For urgent financial emergencies and medical needs",
    image: "/images/loan-instant.jpg",
    imageWidth: 1200,
    imageHeight: 800,
    imageAlt: "Instant digital micro-loan disbursal within 10 minutes via RBI-registered NBFCs",
    href: "/loan-categories/instant",
    maxAmount: "Up to ₹1.5 Lakhs",
    interest: "From 1.25% p.m.",
    tenure: "3 - 24 Months",
    badge: "10-Min Transfer",
    desc: "Ultra-fast paperless loan disbursals directly to your savings bank account via UPI/IMPS 24/7 without branch visits.",
    accent: "amber",
    iconName: "zap",
  },
  {
    id: "personal",
    title: "Personal & Multi-Utility Loans",
    shortTitle: "Personal Loans",
    subtitle: "For weddings, home renovation, travel, or debt consolidation",
    image: "/images/loan-personal.jpg",
    imageWidth: 1200,
    imageHeight: 800,
    imageAlt: "All-purpose personal loan comparison across 38+ RBI-registered lenders",
    href: "/loan-categories/personal",
    maxAmount: "Up to ₹25 Lakhs",
    interest: "10.99% - 16.00% p.a.",
    tenure: "12 - 60 Months",
    badge: "Zero End-Use Restriction",
    desc: "All-purpose multi-utility personal loans with flexible prepayment options and instant pre-sanctions across top institutions.",
    accent: "purple",
    iconName: "user",
  },
  {
    id: "home",
    title: "Home Loans & Balance Transfer",
    shortTitle: "Home Loans",
    subtitle: "For home purchase, construction, and ROI balance transfers",
    image: "/images/loan-home.jpg",
    imageWidth: 1200,
    imageHeight: 800,
    imageAlt: "Residential home loan and balance transfer rates starting from 8.35% p.a. in India",
    href: "/loan-categories/home",
    maxAmount: "Up to ₹5 Crores",
    interest: "From 8.35% p.a.",
    tenure: "Up to 30 Years",
    badge: "80-90% LTV",
    desc: "Low-interest housing finance and balance transfer options across major scheduled banks and housing finance companies.",
    accent: "teal",
    iconName: "home",
  },
  {
    id: "gold",
    title: "Gold Loans & Asset-Backed Credit",
    shortTitle: "Gold Loans",
    subtitle: "Instant liquidity against 18k to 24k gold ornaments",
    image: "/images/loan-gold.jpg",
    imageWidth: 1024,
    imageHeight: 683,
    imageAlt: "Secured gold loan valuation and vault storage with RBI-regulated lenders",
    href: "/loan-categories/gold",
    maxAmount: "Up to 75% LTV",
    interest: "From 0.79% p.m.",
    tenure: "Under 30 Mins",
    badge: "Zero Income Proof",
    desc: "Quick asset-backed liquidity against gold jewelry with insured bank vault custody and flexible bullet or monthly repayment.",
    accent: "amber",
    iconName: "coins",
  },
  {
    id: "education",
    title: "Education Loans for Higher Studies",
    shortTitle: "Education Loans",
    subtitle: "For premier Indian institutions and international universities",
    image: "/images/loan-education.jpg",
    imageWidth: 1200,
    imageHeight: 1800,
    imageAlt: "Student education loan financing for Indian and international universities",
    href: "/loan-categories/education",
    maxAmount: "Up to ₹1.5 Crores",
    interest: "From 9.25% p.a.",
    tenure: "Course + 1 Yr Moratorium",
    badge: "Section 80E Tax Benefit",
    desc: "Comprehensive student funding covering tuition, hostel, exam fees, and travel with post-study moratorium.",
    accent: "blue",
    iconName: "graduation",
  },
  {
    id: "lap",
    title: "Loan Against Property (LAP)",
    shortTitle: "Loan Against Property",
    subtitle: "Real estate mortgage financing for high-value capital",
    image: "/images/loan-lap.jpg",
    imageWidth: 1200,
    imageHeight: 675,
    imageAlt: "Loan against residential and commercial property with extended 15-year tenure",
    href: "/loan-categories/lap",
    maxAmount: "Up to ₹10 Crores",
    interest: "From 9.00% p.a.",
    tenure: "Up to 15 Years",
    badge: "Up to 65-70% LTV",
    desc: "Unlock substantial capital at lower interest rates against residential, commercial, or industrial real estate while retaining occupancy.",
    accent: "emerald",
    iconName: "landmark",
  },
];

export function getRelatedLoanCategories(currentId: string, limit = 4): LoanCategoryItem[] {
  return ALL_LOAN_CATEGORIES.filter((cat) => cat.id !== currentId).slice(0, limit);
}
