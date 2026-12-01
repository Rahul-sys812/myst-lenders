"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Users, Star, Headphones } from "lucide-react";

function useCountUp(target: number, duration = 1800, start = false, isDecimal = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    let animId: number;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out-cubic
      
      if (isDecimal) {
        setCount(parseFloat((eased * target).toFixed(1)));
      } else {
        setCount(Math.floor(eased * target));
      }

      if (progress < 1) {
        animId = requestAnimationFrame(step);
      }
    };

    animId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animId);
  }, [start, target, duration, isDecimal]);

  return count;
}

export default function StatsBanner() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const countLenders = useCountUp(38, 1600, inView);
  const countUsers = useCountUp(200000, 2000, inView);
  const countRating = useCountUp(4.9, 1500, inView, true);
  const countSupport = useCountUp(24, 1400, inView);

  const stats = [
    {
      icon: <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 transition-colors" />,
      iconBox: "bg-emerald-50/70 border-emerald-200/75 group-hover:bg-emerald-100/80 group-hover:border-emerald-300",
      numColor: "text-slate-950",
      display: inView ? `${countLenders}+` : "38+",
      label: "Lending Partners",
      sublabel: "RBI Regulated Banks & NBFCs",
      badge: "RBI Verified",
    },
    {
      icon: <Users className="w-4 h-4 sm:w-5 sm:h-5 text-sky-600 transition-colors" />,
      iconBox: "bg-sky-50/70 border-sky-200/75 group-hover:bg-sky-100/80 group-hover:border-sky-300",
      numColor: "text-slate-950",
      display: inView ? `${countUsers.toLocaleString("en-IN")}+` : "2,00,000+",
      label: "Loans Disbursed",
      sublabel: "Across 450+ Indian Cities",
      badge: "Pan-India",
    },
    {
      icon: <Star className="w-4 h-4 sm:w-5 sm:h-5 text-amber-500 fill-amber-400/50 transition-colors" />,
      iconBox: "bg-amber-50/65 border-amber-200/70 group-hover:bg-amber-100/75 group-hover:border-amber-300",
      numColor: "text-slate-950",
      display: inView ? `${countRating.toFixed(1)}/5` : "4.9/5",
      label: "Customer Rating",
      sublabel: "Over 45,000+ Verified Reviews",
      badge: "Top Rated",
    },
    {
      icon: <Headphones className="w-4 h-4 sm:w-5 sm:h-5 text-teal-600 transition-colors" />,
      iconBox: "bg-teal-50/70 border-teal-200/75 group-hover:bg-teal-100/80 group-hover:border-teal-300",
      numColor: "text-slate-950",
      display: inView ? `${countSupport}/7` : "24/7",
      label: "Dedicated Support",
      sublabel: "Instant Live Advisors & Toll-Free",
      badge: "Always Open",
    },
  ];

  return (
    <section ref={ref} className="relative z-30 -mt-6 sm:-mt-10 mb-8 sm:mb-12 px-3 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-6xl mx-auto"
      >
        {/* Main Floating Executive Card with Modern Tech Net Jali Background */}
        <div className="relative bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 shadow-[0_16px_48px_-12px_rgba(15,23,42,0.12),0_2px_8px_rgba(15,23,42,0.04)] p-3 sm:p-5 lg:p-6 overflow-hidden">
          
          {/* Net Jali (High-Precision Tech Mesh / Grid Wireframe Pattern) */}
          <div className="absolute inset-0 z-0 select-none pointer-events-none bg-gradient-to-b from-slate-50/70 via-white to-slate-50/50">
            {/* SVG Net Jali Grid Pattern */}
            <svg
              className="absolute inset-0 w-full h-full stroke-slate-300/70"
              aria-hidden="true"
            >
              <defs>
                <pattern
                  id="stats-net-jali"
                  width="20"
                  height="20"
                  patternUnits="userSpaceOnUse"
                >
                  {/* Grid Lines forming the Net / Jali */}
                  <path d="M 20 0 L 0 0 0 20" fill="none" strokeWidth="1" />
                  {/* Micro Accent Dot at Intersections for Premium Fintech Look */}
                  <circle cx="0" cy="0" r="1.2" fill="#10b981" fillOpacity="0.45" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#stats-net-jali)" />
            </svg>

            {/* Soft Ambient Radial Light Accents */}
            <div className="absolute top-0 right-1/4 w-80 h-28 bg-emerald-100/30 rounded-full blur-2xl" />
            <div className="absolute bottom-0 left-1/4 w-80 h-28 bg-slate-100/60 rounded-full blur-2xl" />
          </div>

          {/* Subtle top architectural hairline */}
          <div className="absolute top-0 inset-x-0 h-[1.5px] bg-slate-900/80 z-10" />

          {/* Grid: 4 Metric Columns with Clean Proportional Dividers & Vibrant Colorful Icons */}
          <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4 divide-y-0 lg:divide-x lg:divide-slate-200/80">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
                className={`flex items-center gap-2.5 sm:gap-3.5 p-2 sm:p-3 lg:px-5 rounded-xl transition-colors duration-200 hover:bg-white/90 group ${
                  idx > 0 ? "lg:pl-5" : ""
                }`}
              >
                {/* Colorful Icon Container */}
                <div
                  className={`w-9 h-9 sm:w-11 sm:h-11 rounded-xl border flex items-center justify-center flex-shrink-0 group-hover:scale-105 group-hover:text-white transition-all duration-300 shadow-xs ${stat.iconBox}`}
                >
                  {stat.icon}
                </div>

                {/* Metric & Label */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className={`text-base sm:text-xl lg:text-2xl font-black tracking-tight leading-none transition-colors ${stat.numColor}`}>
                      {stat.display}
                    </span>
                  </div>
                  <div className="text-[11px] sm:text-xs font-extrabold text-slate-900 leading-tight truncate mt-0.5">
                    {stat.label}
                  </div>
                  <div className="text-[10px] text-slate-700 font-semibold leading-none hidden sm:block mt-1 truncate">
                    {stat.sublabel}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </motion.div>
    </section>
  );
}
