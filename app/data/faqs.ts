export interface FaqItem {
  q: string;
  a: string;
}

export const HOME_FAQS: FaqItem[] = [
  {
    q: "What is MYST and how does it work?",
    a: "MYST is India's premier digital lender discovery platform. We analyze your employment type, income profile, and credit requirements to match you with 38+ RBI-registered scheduled banks and certified NBFCs, saving you from high interest rates, multiple credit rejections, and spam calls.",
  },
  {
    q: "Why is there a ₹99 assessment fee?",
    a: "The nominal ₹99 assessment fee covers automated real-time algorithmic matching against our live lender underwriting rules. Unlike loan agents who charge hefty 2-5% commission cuts or push high-cost loans, MYST provides 100% unbiased direct application links without hidden middleman fees.",
  },
  {
    q: "Are all lenders on MYST registered with the RBI?",
    a: "Yes, 100% of the lenders listed on MYST are either RBI-licensed Scheduled Commercial Banks (like HDFC, ICICI, SBI, Kotak) or certified Non-Banking Financial Companies (NBFCs like Bajaj Finserv, Tata Capital, Piramal). We strictly do not partner with unregulated loan apps.",
  },
  {
    q: "Does searching on MYST negatively impact my CIBIL score?",
    a: "No! Exploring and comparing loan offers on MYST does not trigger a hard credit bureau pull. Your credit score remains 100% safe and unaffected during the discovery and assessment phase.",
  },
  {
    q: "How fast can I receive funds once I apply?",
    a: "Depending on the matched lender, instant cash loans (like Navi, MoneyView, KreditBee) can disburse funds within 10 to 30 minutes directly into your bank account. Bank personal loans (like HDFC, Axis, ICICI) typically disburse in 2 to 24 hours.",
  },
  {
    q: "Can self-employed individuals and freelancers apply?",
    a: "Absolutely! We feature specialized lending partners that cater specifically to proprietors, MSME entrepreneurs, consultants, and gig economy freelancers with flexible income documentation.",
  },
];

export const FAQ_PAGE_ITEMS: FaqItem[] = [
  {
    q: "What is MYST and how is it different from a loan broker or DSA?",
    a: "MYST is an automated, algorithmic loan discovery platform. Unlike traditional loan agents (DSAs) who manually push your phone number to multiple lenders and flood you with unsolicited calls, MYST runs a confidential, soft algorithmic check across 38+ RBI-registered Scheduled Commercial Banks and NBFCs. We give you direct, verified bank sanction links without sharing your personal number with telemarketers.",
  },
  {
    q: "Why is there a flat ₹99 technology assessment fee?",
    a: "We charge a transparent flat ₹99 fee so that our platform remains 100% free from broker commissions and sponsored bias. Traditional brokers take a hidden 2% to 5% cut on your loan disbursal, whereas MYST charges only ₹99 for our algorithmic risk assessment, soft bureau evaluation, and direct bank API matching.",
  },
  {
    q: "Is the ₹99 assessment fee refundable if no bank approves my loan?",
    a: "Yes! We offer a 100% Money-Back Guarantee. If our matching engine determines that zero (0) RBI-registered lending institutions match your credit and income profile, your ₹99 fee is automatically refunded to your original payment source within 7 working days.",
  },
  {
    q: "Will checking my loan eligibility on MYST impact my CIBIL credit score?",
    a: "No! Searching and discovering eligible lenders on MYST triggers only a soft eligibility check. It does NOT generate a hard inquiry on your CIBIL or Experian credit report, meaning your credit score remains 100% protected.",
  },
  {
    q: "Which banks and NBFCs are registered on MYST?",
    a: "We work exclusively with RBI-regulated Scheduled Commercial Banks (such as HDFC Bank, ICICI Bank, State Bank of India, Axis Bank, Kotak Mahindra Bank) and leading regulated NBFCs (including Tata Capital, Bajaj Finserv, Aditya Birla Capital, and L&T Finance). We strictly do not partner with unregulated loan apps.",
  },
  {
    q: "How fast can I receive loan funds after applying?",
    a: "For instant cash micro-loans, disbursal occurs within 10 to 30 minutes via automated UPI/IMPS. For salaried personal loans and MSME business loans, disbursal typically takes between 2 to 24 hours following digital Aadhaar e-KYC and e-NACH setup.",
  },
];

export const LENDERS_PAGE_FAQS: FaqItem[] = [
  {
    q: "Are all lenders listed in the MYST directory RBI-registered?",
    a: "Yes. Every bank and NBFC listed in the MYST directory is either an RBI-licensed Scheduled Commercial Bank or an RBI-registered Non-Banking Financial Company. MYST does not list unregulated lending applications.",
  },
  {
    q: "Why are exact interest rates locked until the ₹99 assessment?",
    a: "Final interest rates depend on your income, employment category, existing EMIs, and credit profile. Completing the ₹99 assessment lets MYST match your profile with pre-qualified RBI-registered lenders and unlock category-wise rates and official portal links without brokerage cuts.",
  },
  {
    q: "Does viewing or filtering lenders affect my CIBIL score?",
    a: "No. Browsing the lender directory and running MYST's soft eligibility profiling does not trigger hard credit bureau inquiries on your CIBIL report.",
  },
];

export const LOAN_CATEGORY_FAQS: Record<string, FaqItem[]> = {
  salaried: [
    {
      q: "What is the minimum monthly salary required for a salaried personal loan?",
      a: "Most RBI-registered banks and NBFCs on MYST require a minimum net monthly salary of ₹20,000 credited via bank transfer, along with 6 months of work experience in the current organization.",
    },
    {
      q: "Can I check salaried loan eligibility without affecting my CIBIL score?",
      a: "Yes. MYST runs a soft eligibility diagnostic during your ₹99 assessment so your CIBIL score is not penalized by multiple bank hard inquiries.",
    },
    {
      q: "How quickly are salaried personal loans disbursed?",
      a: "For pre-qualified salaried profiles with Aadhaar e-KYC and e-NACH setup, participating banks typically disburse funds within 2 to 4 hours.",
    },
  ],
  business: [
    {
      q: "Do I need collateral for an MSME or self-employed business loan?",
      a: "No. Partner banks and NBFCs on MYST offer collateral-free unsecured business loans up to ₹1.5 Crores evaluated on GST turnover, current account cash flows, and ITR filings.",
    },
    {
      q: "What business vintage is required for MSME loan approval?",
      a: "Lenders generally require 1.5 to 2 years of continuous business operations along with ₹15 Lakhs or higher annual turnover and Udyam or GST registration.",
    },
    {
      q: "Which documents should self-employed applicants keep ready?",
      a: "Keep your PAN, Aadhaar, business PAN, past 12 months GSTR-3B/GSTR-1 filings, 12 months current account bank statement PDF, and GST or Udyam certificate ready.",
    },
  ],
  instant: [
    {
      q: "How fast are instant cash micro-loans transferred?",
      a: "Eligible applicants matched with RBI-registered digital NBFCs typically receive approved micro-loan funds up to ₹1.5 Lakhs within 10 to 30 minutes via UPI or IMPS.",
    },
    {
      q: "Are instant loan partners on MYST safe and RBI compliant?",
      a: "Yes. MYST partners exclusively with licensed RBI-registered NBFCs such as MoneyView, KreditBee, CASHe, and Navi, and excludes unregulated apps that demand contact list or gallery access.",
    },
    {
      q: "What repayment tenures are available for instant cash loans?",
      a: "Depending on the matched lender and approved limit, repayment tenures typically range from 3 to 24 months with transparent Key Fact Statement (KFS) APR disclosure.",
    },
  ],
  personal: [
    {
      q: "Are there any end-use restrictions on a multi-purpose personal loan?",
      a: "No. Personal loans matched through MYST up to ₹25 Lakhs carry zero end-use restrictions and can be used for weddings, home renovation, medical bills, travel, or credit card debt consolidation.",
    },
    {
      q: "How does MYST help reduce personal loan interest rates?",
      a: "MYST evaluates your credit profile across 38+ RBI-registered banks and NBFCs and surfaces offers from 10.99% to 16.00% p.a. directly without DSA broker commissions.",
    },
    {
      q: "What tenures are available for multi-utility personal loans?",
      a: "Matched banks and NBFCs typically offer flexible repayment tenures between 12 and 60 months with part-prepayment options depending on lender policy.",
    },
  ],
  home: [
    {
      q: "What interest rates and tenures are available for home loans on MYST?",
      a: "Partner housing finance lenders offer home loans starting from 8.35% p.a. with sanctions up to ₹5 Crores and repayment tenures up to 30 years.",
    },
    {
      q: "Can I transfer my existing high-interest home loan to another bank?",
      a: "Yes. Home loan balance transfers allow you to move an existing housing loan to a lower-rate lender and optionally avail a top-up facility.",
    },
    {
      q: "What tax benefits apply to residential home loans in India?",
      a: "Eligible borrowers can claim income tax deductions on principal repayment under Section 80C and home loan interest under Section 24(b) subject to prevailing tax rules.",
    },
  ],
  gold: [
    {
      q: "Do I need a high CIBIL score or income proof for a gold loan?",
      a: "No. Gold loans are asset-backed against your 18k to 24k gold ornaments, so appraisal depends primarily on gold purity and weight rather than ITRs or salary slips.",
    },
    {
      q: "How much loan amount can I get against my gold jewelry?",
      a: "RBI-registered gold loan banks and NBFCs typically sanction up to 75% Loan-to-Value (LTV) of the assessed gold value, with monthly rates starting from 0.79% p.m.",
    },
    {
      q: "How quickly is a gold loan disbursed and stored safely?",
      a: "After physical purity appraisal at the partner branch, disbursal usually completes in under 30 minutes while ornaments are held in insured vaults.",
    },
  ],
  education: [
    {
      q: "Does an education loan cover international universities as well as Indian colleges?",
      a: "Yes. Partner banks on MYST finance domestic programs (such as IIT, IIM, BITS, and medical institutes) as well as international degrees across countries like the USA, UK, Canada, and Germany.",
    },
    {
      q: "When do education loan EMI repayments begin?",
      a: "Education loans include a moratorium period covering the full course duration plus 1 year after completion so repayments typically start after placement.",
    },
    {
      q: "Is collateral mandatory for student education loans?",
      a: "Education loans up to ₹7.5 Lakhs can qualify for collateral-free coverage under CGFSEL norms, while higher limits up to ₹1.5 Crores are available based on university tier and co-applicant profile.",
    },
  ],
  lap: [
    {
      q: "Can I continue using or renting out my property after taking a Loan Against Property?",
      a: "Yes. With a Loan Against Property (LAP), you retain full ownership and may continue living in, leasing, or operating your business from the mortgaged residential or commercial property.",
    },
    {
      q: "What loan amount and tenure can I get with a Loan Against Property?",
      a: "Lending partners offer up to 65-70% LTV up to ₹10 Crores at interest rates starting from 9.00% p.a. with repayment tenures up to 15 years.",
    },
    {
      q: "Why choose a Loan Against Property instead of an unsecured business loan?",
      a: "Because LAP is backed by real estate collateral, banks offer noticeably lower interest rates and longer 15-year tenures compared to short-term unsecured credit.",
    },
  ],
};
