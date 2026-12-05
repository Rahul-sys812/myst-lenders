"use client";

import Link from "next/link";
import { motion } from "framer-motion";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface SubpageHeaderProps {
  title: string;
  subtitle?: string;
  tag?: string;
  breadcrumbs: BreadcrumbItem[];
}

export default function SubpageHeader({
  title,
  subtitle,
  tag,
  breadcrumbs,
}: SubpageHeaderProps) {
  return (
    <div className="relative py-14 sm:py-20 min-h-[220px] sm:min-h-[260px] flex items-center justify-center bg-slate-950 overflow-hidden border-b border-slate-800">
      
      {/* Background Money Banner with Clear, Light Vignette Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/subpage.jpg"
          alt={`${title} – MYST Money`}
          width={1200}
          height={800}
          loading="eager"
          decoding="sync"
          className="w-full h-full object-cover object-center opacity-85 absolute inset-0 select-none"
          onError={(e) => {
            const target = e.currentTarget as HTMLImageElement;
            if (!target.src.includes("subpage.jpg")) {
              target.src = "/subpage.jpg";
            }
          }}
        />
        {/* Soft, clear transparent gradient so the money image is vividly visible */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/45 via-slate-950/25 to-slate-950/60" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center w-full"
      >
        
        {/* Page Title with strong drop-shadow */}
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)]">
          {title}
        </h1>

        {subtitle && (
          <p className="text-xs sm:text-sm text-slate-200 max-w-2xl mx-auto mt-2.5 font-medium drop-shadow-sm">
            {subtitle}
          </p>
        )}

        {/* Signature Soft Light Accent Divider */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.55, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center justify-center gap-1.5 mt-3"
        >
          <span className="h-[2.5px] w-14 rounded-full bg-gradient-to-r from-emerald-300/85 to-sky-300/85" />
        </motion.div>

        {/* Semantic Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="mt-3.5 text-xs sm:text-sm font-semibold text-slate-200 drop-shadow-sm">
          <ol className="flex items-center justify-center flex-wrap gap-2">
            {breadcrumbs.map((item, index) => {
              const isLast = index === breadcrumbs.length - 1;
              return (
                <li key={item.label} className="flex items-center gap-2">
                  {item.href && !isLast ? (
                    <Link
                      href={item.href}
                      className="text-slate-300 hover:text-white transition-colors underline-offset-4 hover:underline"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-emerald-200 font-bold">
                      {item.label}
                    </span>
                  )}
                  {!isLast && (
                    <span aria-hidden="true" className="text-slate-400 font-bold tracking-tight">
                      »
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

      </motion.div>

    </div>
  );
}
