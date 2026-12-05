export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  readTime: string;
  date: string;
  publishedIso: string;
  author: string;
  authorName: string;
  content: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "cibil-score-boost",
    title: "How to Boost Your CIBIL Score Above 750 in 60 Days: Step-by-Step",
    category: "Credit Health",
    image: "/images/blog-cibil.jpg",
    imageWidth: 1200,
    imageHeight: 1800,
    readTime: "5 min read",
    date: "Oct 12, 2026",
    publishedIso: "2026-10-12",
    author: "Vikram Malhotra, Credit Risk Specialist",
    authorName: "Vikram Malhotra",
    excerpt:
      "Learn the exact algorithmic levers that influence your credit bureau score. Why credit utilization below 30% and zero hard inquiries fast-track bank loan approvals.",
    content: [
      "A CIBIL score above 750 unlocks preferential interest rates (saving up to 2.5% p.a.) and instantaneous loan sanctions across India's top Scheduled Commercial Banks.",
      "Rule 1: Keep Credit Utilization Under 30%. If your total credit limit across cards is ₹1,00,000, never let statement balance exceed ₹30,000. Paying before statement generation keeps reported utilization ultra-low.",
      "Rule 2: Stop Applying Randomly Across Banking Portals. Every rejected direct application triggers a 'Hard Inquiry' which docks 5 to 10 points off your score. Instead, use soft discovery platforms like MYST that verify eligibility with zero bureau penalties.",
      "Rule 3: Maintain a Healthy Mix of Secured and Unsecured Debt. Having only credit cards makes your credit mix narrow. Adding an auto or consumer durable loan with on-time EMIs diversifies your repayment profile.",
    ],
  },
  {
    id: "rbi-digital-lending-norms",
    title: "RBI Digital Lending Guidelines 2026: What Indian Borrowers Must Know",
    category: "Regulatory Safety",
    image: "/images/blog-rbi.jpg",
    imageWidth: 1200,
    imageHeight: 802,
    readTime: "7 min read",
    date: "Oct 08, 2026",
    publishedIso: "2026-10-08",
    author: "Sneha Rao, FinTech Legal Consultant",
    authorName: "Sneha Rao",
    excerpt:
      "The Reserve Bank of India has introduced strict regulations curbing predatory lending apps, data harvesting, and unverified recovery tactics. Here is your legal shield.",
    content: [
      "In 2026, the Reserve Bank of India (RBI) reinforced stringent compliance standards for all Digital Lending Applications (DLAs) and Lending Service Providers (LSPs).",
      "Direct Disbursement Mandate: Loan funds can only flow directly between the bank account of the borrower and the regulated entity (Bank/NBFC), without passing through third-party pool accounts or DSA wallets.",
      "No Contact or Gallery Access: Lending apps are legally forbidden from accessing your phone contacts, private photo galleries, or biometric directories. If an app requests contact permissions to approve a loan, report it immediately to the RBI Sachet portal.",
      "Key Fact Statement (KFS): Every regulated lender must provide a standardized KFS detailing the All-Inclusive APR (Annual Percentage Rate), penal charges, and cooling-off period before loan execution.",
    ],
  },
  {
    id: "smart-loan-interest-guide",
    title: "Smart Loan Interest Comparison: How Choosing the Right Lender Saves ₹45,000",
    category: "Borrowing Strategy",
    image: "/images/blog-smart.jpg",
    imageWidth: 1200,
    imageHeight: 801,
    readTime: "6 min read",
    date: "Sep 28, 2026",
    publishedIso: "2026-09-28",
    author: "Arjun Mehta, Wealth & Debt Strategist",
    authorName: "Arjun Mehta",
    excerpt:
      "A difference of just 1.5% in personal loan interest rates compounds into tens of thousands of rupees. Discover how to evaluate reducing balance vs flat rates.",
    content: [
      "Most first-time borrowers get deceived by 'Flat Rate' quotes (e.g., 7% flat) which actually translate to an effective Reducing Balance rate of nearly 13.5% p.a.!",
      "Understanding Reducing Balance: Always insist on knowing the Reducing Balance APR. In a reducing balance loan, interest is calculated only on the remaining principal balance after every EMI payment.",
      "Evaluating Processing Fees and Prepayment Penalties: A lender offering 10.75% with a 3% processing fee might cost more than a lender at 11.25% with zero processing fee. Calculate the total cost of credit over your expected repayment horizon.",
      "How MYST Bridges the Gap: Our assessment engine normalizes all offers into clear APR metrics so you compare true apples to apples without deceptive marketing jargon.",
    ],
  },
];
