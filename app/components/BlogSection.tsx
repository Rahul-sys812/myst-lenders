"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Clock, User, Calendar, BookOpen, X } from "lucide-react";
import { SectionHeading, StaggerGrid, StaggerItem } from "./MotionPrimitives";

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  image: string;
  readTime: string;
  date: string;
  author: string;
  content: string[];
}

export default function BlogSection() {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  const posts: BlogPost[] = [
    {
      id: "cibil-score-boost",
      title: "How to Boost Your CIBIL Score Above 750 in 60 Days: Step-by-Step",
      category: "Credit Health",
      image: "/images/blog-cibil.jpg",
      readTime: "5 min read",
      date: "Oct 12, 2026",
      author: "Vikram Malhotra, Credit Risk Specialist",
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
      readTime: "7 min read",
      date: "Oct 08, 2026",
      author: "Sneha Rao, FinTech Legal Consultant",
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
      readTime: "6 min read",
      date: "Sep 28, 2026",
      author: "Arjun Mehta, Wealth & Debt Strategist",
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

  return (
    <section id="blog" className="py-20 lg:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Upgraded Animated Dual-Tone Section Header */}
        <SectionHeading
          eyebrow="Financial Insights & Guides"
          eyebrowIcon={<BookOpen size={14} />}
          accent="emerald"
          titlePrefix="Knowledge to Borrow "
          titleHighlight="Smarter & Cheaper"
          subtitle="Expert insights curated by banking veterans, credit bureau analysts, and fintech compliance specialists."
        />

        {/* 3 Blog Cards with Real Images, Clean Metadata Icons & Stagger Reveal */}
        <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {posts.map((post) => {
            return (
            <StaggerItem key={post.id}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 24 }}
                className="h-full rounded-3xl bg-white border border-slate-200/90 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.06)] hover:shadow-2xl transition-shadow duration-300 flex flex-col overflow-hidden group"
              >
                {/* Image Header */}
                <div className="relative h-52 sm:h-56 w-full bg-gray-100 overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-xs font-extrabold shadow-xs border border-emerald-200/80 text-emerald-700">
                      {post.category}
                    </span>
                  </div>

                  {/* Read time badge */}
                  <div className="absolute bottom-3 right-4 flex items-center gap-1.5 text-white text-xs font-medium bg-black/55 px-2.5 py-1 rounded-full backdrop-blur-xs">
                    <Clock size={12} className="text-emerald-300" />
                    <span>{post.readTime}</span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-xs text-slate-600 font-semibold">
                      <span className="flex items-center gap-1.5">
                        <Calendar size={13} className="text-sky-600" />
                        {post.date}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1.5">
                        <User size={13} className="text-emerald-600" />
                        {post.author.split(",")[0]}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-extrabold text-slate-950 group-hover:text-[#1a7a3c] transition-colors leading-snug line-clamp-2">
                      {post.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-800 font-medium leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>

                  {/* Read Button */}
                  <div className="pt-4 border-t border-gray-100">
                    <button
                      type="button"
                      onClick={() => setSelectedPost(post)}
                      className="w-full py-2.5 px-4 rounded-xl bg-gray-50 hover:bg-[#1a7a3c] text-[#1a7a3c] hover:text-white font-bold text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <span>Read Full Guide</span>
                      <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              </motion.article>
            </StaggerItem>
            );
          })}
        </StaggerGrid>

      </div>

      {/* Reader Modal */}
      {selectedPost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto">
          <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-200">
            
            <button
              onClick={() => setSelectedPost(null)}
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/90 text-gray-700 hover:text-black flex items-center justify-center shadow-md hover:bg-white transition-all"
            >
              <X size={20} />
            </button>

            {/* Modal Image */}
            <div className="relative h-56 w-full">
              <Image
                src={selectedPost.image}
                alt={selectedPost.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/30 to-transparent" />
              <div className="absolute bottom-4 left-6 right-6 text-white">
                <span className="px-3 py-1 rounded-full bg-emerald-500 text-white text-xs font-bold uppercase tracking-wider mb-2 inline-block">
                  {selectedPost.category}
                </span>
                <h3 className="text-xl sm:text-2xl font-black">{selectedPost.title}</h3>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 sm:p-8 space-y-4 max-h-[55vh] overflow-y-auto text-sm text-slate-800 leading-relaxed font-medium">
              <div className="flex items-center gap-4 text-xs text-slate-700 font-semibold pb-3 border-b border-gray-100">
                <span>By {selectedPost.author}</span>
                <span>•</span>
                <span>Published {selectedPost.date}</span>
                <span>•</span>
                <span>{selectedPost.readTime}</span>
              </div>

              {selectedPost.content.map((p, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 text-slate-900 leading-relaxed text-sm font-medium">
                  {p}
                </div>
              ))}
            </div>

            <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-end">
              <button
                onClick={() => setSelectedPost(null)}
                className="px-6 py-2.5 rounded-xl bg-[#1a7a3c] text-white font-bold text-xs shadow-sm hover:brightness-105"
              >
                Close Article
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
