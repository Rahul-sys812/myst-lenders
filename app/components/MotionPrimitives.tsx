"use client";

import React from "react";
import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export type AccentColor = "emerald" | "blue" | "amber" | "purple" | "teal";

export const ACCENT_THEMES: Record<
  AccentColor,
  {
    pillBg: string;
    pillBorder: string;
    pillText: string;
    iconBg: string;
    iconBorder: string;
    iconText: string;
    iconGradient: string;
    dotBg: string;
    dotPing: string;
    titleGradient: string;
    barGradient: string;
    numberBadge: string;
    numberText: string;
    topStripe: string;
    cardHoverBorder: string;
    glowOrb: string;
  }
> = {
  emerald: {
    pillBg: "bg-emerald-50/70",
    pillBorder: "border-emerald-200/75",
    pillText: "text-emerald-700",
    iconBg: "bg-emerald-50/70",
    iconBorder: "border-emerald-200/75",
    iconText: "text-emerald-600",
    iconGradient: "from-emerald-600 to-teal-600",
    dotBg: "bg-emerald-500",
    dotPing: "bg-emerald-400",
    titleGradient: "from-[#1a7a3c] to-teal-600",
    barGradient: "from-emerald-400 to-teal-400",
    numberBadge: "bg-emerald-50/70 border-emerald-200/75 text-emerald-700",
    numberText: "from-emerald-600 to-teal-600",
    topStripe: "from-emerald-300 via-emerald-400 to-teal-300",
    cardHoverBorder: "hover:border-emerald-200",
    glowOrb: "bg-emerald-200/30",
  },
  blue: {
    pillBg: "bg-sky-50/70",
    pillBorder: "border-sky-200/75",
    pillText: "text-sky-700",
    iconBg: "bg-sky-50/70",
    iconBorder: "border-sky-200/75",
    iconText: "text-sky-600",
    iconGradient: "from-sky-600 to-teal-600",
    dotBg: "bg-sky-500",
    dotPing: "bg-sky-400",
    titleGradient: "from-sky-600 to-emerald-600",
    barGradient: "from-sky-400 to-emerald-400",
    numberBadge: "bg-sky-50/70 border-sky-200/75 text-sky-700",
    numberText: "from-sky-600 to-teal-600",
    topStripe: "from-sky-300 via-sky-400 to-emerald-300",
    cardHoverBorder: "hover:border-sky-200",
    glowOrb: "bg-sky-200/30",
  },
  amber: {
    pillBg: "bg-amber-50/65",
    pillBorder: "border-amber-200/70",
    pillText: "text-amber-700",
    iconBg: "bg-amber-50/65",
    iconBorder: "border-amber-200/70",
    iconText: "text-amber-600",
    iconGradient: "from-amber-500 to-emerald-600",
    dotBg: "bg-amber-500",
    dotPing: "bg-amber-400",
    titleGradient: "from-emerald-600 to-teal-600",
    barGradient: "from-amber-400/80 to-emerald-400",
    numberBadge: "bg-amber-50/65 border-amber-200/70 text-amber-700",
    numberText: "from-amber-600 to-emerald-600",
    topStripe: "from-amber-300 via-amber-400 to-emerald-300",
    cardHoverBorder: "hover:border-amber-200",
    glowOrb: "bg-amber-200/25",
  },
  purple: {
    pillBg: "bg-indigo-50/65",
    pillBorder: "border-indigo-200/70",
    pillText: "text-indigo-700",
    iconBg: "bg-indigo-50/65",
    iconBorder: "border-indigo-200/70",
    iconText: "text-indigo-600",
    iconGradient: "from-indigo-500 to-sky-600",
    dotBg: "bg-indigo-500",
    dotPing: "bg-indigo-400",
    titleGradient: "from-indigo-600 to-emerald-600",
    barGradient: "from-indigo-400/80 to-emerald-400",
    numberBadge: "bg-indigo-50/65 border-indigo-200/70 text-indigo-700",
    numberText: "from-indigo-600 to-sky-600",
    topStripe: "from-indigo-300 via-sky-300 to-emerald-300",
    cardHoverBorder: "hover:border-indigo-200",
    glowOrb: "bg-indigo-200/25",
  },
  teal: {
    pillBg: "bg-teal-50/70",
    pillBorder: "border-teal-200/75",
    pillText: "text-teal-700",
    iconBg: "bg-teal-50/70",
    iconBorder: "border-teal-200/75",
    iconText: "text-teal-600",
    iconGradient: "from-teal-600 to-emerald-600",
    dotBg: "bg-teal-500",
    dotPing: "bg-teal-400",
    titleGradient: "from-teal-600 to-[#1a7a3c]",
    barGradient: "from-teal-400 to-emerald-400",
    numberBadge: "bg-teal-50/70 border-teal-200/75 text-teal-700",
    numberText: "from-teal-600 to-emerald-600",
    topStripe: "from-teal-300 via-emerald-400 to-sky-300",
    cardHoverBorder: "hover:border-teal-200",
    glowOrb: "bg-teal-200/30",
  },
};

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  yOffset = 24,
}: ScrollRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGridProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
}

export function StaggerGrid({
  children,
  className = "",
  staggerDelay = 0.09,
}: StaggerGridProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.04 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 24, scale: 0.98 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  eyebrowIcon?: React.ReactNode;
  accent?: AccentColor;
  titlePrefix?: string;
  titleHighlight: string;
  titleSuffix?: string;
  subtitle?: string;
  align?: "center" | "left";
  className?: string;
}

/**
 * Animated dual-tone section header with pulsing eyebrow badge and signature gradient accent bar.
 */
export function SectionHeading({
  eyebrow,
  eyebrowIcon,
  accent = "emerald",
  titlePrefix = "",
  titleHighlight,
  titleSuffix = "",
  subtitle,
  align = "center",
  className = "mb-14 lg:mb-16",
}: SectionHeadingProps) {
  const theme = ACCENT_THEMES[accent];
  const isCenter = align === "center";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className={`${isCenter ? "text-center max-w-3xl mx-auto" : "text-left"} space-y-4 ${className}`}
    >
      {/* Airy Pastel Eyebrow Pill */}
      <div className={`flex ${isCenter ? "justify-center" : "justify-start"}`}>
        <div
          className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border ${theme.pillBg} ${theme.pillBorder} ${theme.pillText} text-xs font-bold uppercase tracking-wider shadow-2xs`}
        >
          <span className={`inline-flex rounded-full h-1.5 w-1.5 ${theme.dotBg}`} />
          {eyebrowIcon && <span className={theme.iconText}>{eyebrowIcon}</span>}
          <span>{eyebrow}</span>
        </div>
      </div>

      {/* Executive Heading with Soft Light Accent Highlight */}
      <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-black text-slate-950 tracking-tight leading-[1.15]">
        {titlePrefix}
        <span className={`bg-gradient-to-r ${theme.titleGradient} bg-clip-text text-transparent`}>
          {titleHighlight}
        </span>
        {titleSuffix}
      </h2>

      {/* Soft Tinted Hairline Divider */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className={`flex items-center ${isCenter ? "justify-center origin-center" : "justify-start origin-left"}`}
      >
        <span className={`h-[2.5px] w-12 rounded-full bg-gradient-to-r ${theme.barGradient}`} />
      </motion.div>

      {/* Subtitle */}
      {subtitle && (
        <p
          className={`text-sm sm:text-base lg:text-lg text-slate-600 leading-relaxed font-medium ${
            isCenter ? "max-w-2xl mx-auto" : "max-w-xl"
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

interface AnimatedCtaBannerProps {
  eyebrow?: string;
  title: string;
  description: string;
  buttonLabel: string;
  onClick?: () => void;
  href?: string;
  icon?: React.ReactNode;
  variant?: "light" | "dark";
  accent?: AccentColor;
  className?: string;
}

/**
 * Interactive CTA banner powered by Framer Motion with ambient floating orbs,
 * light-sweep sheen, animated icon badge, and spring button feedback.
 */
export function AnimatedCtaBanner({
  eyebrow = "Instant Pre-Qualified Match • 2-Min Check",
  title,
  description,
  buttonLabel,
  onClick,
  href,
  icon,
  variant = "light",
  accent = "emerald",
  className = "",
}: AnimatedCtaBannerProps) {
  const theme = ACCENT_THEMES[accent];
  const isDark = variant === "dark";

  const buttonInner = (
    <>
      <span className="relative z-10 font-bold">{buttonLabel}</span>
      <motion.span
        animate={{ x: [0, 3, 0] }}
        transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        className="relative z-10 inline-flex items-center"
      >
        <ArrowRight size={17} />
      </motion.span>
    </>
  );

  const buttonClasses =
    "btn-shine relative px-7 sm:px-8 py-3.5 sm:py-4 rounded-xl text-white font-bold text-sm bg-gradient-to-r from-[#1a7a3c] to-[#145e2e] hover:from-[#145e2e] hover:to-[#0f4a24] shadow-[0_6px_18px_-4px_rgba(20,94,46,0.35)] hover:shadow-[0_10px_24px_-4px_rgba(20,94,46,0.48)] ring-1 ring-white/20 transition-all inline-flex items-center justify-center gap-2.5 whitespace-nowrap cursor-pointer";

  return (
    <motion.div
      initial={{ opacity: 0, y: 26, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.08 }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className={`relative rounded-3xl p-[1px] ${
        isDark
          ? "bg-slate-800 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.45)]"
          : "bg-slate-200/95 shadow-[0_18px_48px_-14px_rgba(15,23,42,0.10)]"
      } group overflow-hidden ${className}`}
    >
      {/* Inner Card Surface with Architectural Cool-Slate / Obsidian Canvas */}
      <div
        className={`relative rounded-[23px] p-6 sm:p-8 lg:p-10 overflow-hidden ${
          isDark ? "bg-[#0b0f17] text-white" : "bg-[#f4f6f9] text-slate-950"
        }`}
      >
        {/* Subtle Editorial Monochrome Spotlight Mesh */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background: isDark
              ? "radial-gradient(ellipse 75% 95% at 10% 0%, rgba(255,255,255,0.06), transparent 60%), radial-gradient(ellipse 65% 85% at 95% 100%, rgba(148,163,184,0.07), transparent 55%), linear-gradient(135deg, #090d14 0%, #0e1420 55%, #090d14 100%)"
              : "radial-gradient(ellipse 75% 95% at 0% 0%, rgba(255,255,255,0.85), transparent 60%), radial-gradient(ellipse 65% 85% at 100% 100%, rgba(15,23,42,0.06), transparent 55%), linear-gradient(135deg, #f8fafc 0%, #f1f5f9 55%, #e8edf3 100%)",
          }}
        />

        {/* Architectural Hairline Grid */}
        <svg
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none"
        >
          <defs>
            <pattern
              id={isDark ? "cta-arch-grid-dark" : "cta-arch-grid-light"}
              width="28"
              height="28"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 28 0 L 0 0 0 28"
                fill="none"
                stroke={isDark ? "rgba(255,255,255,0.035)" : "rgba(15,23,42,0.045)"}
                strokeWidth="1"
              />
              <circle
                cx="0"
                cy="0"
                r="1"
                fill={isDark ? "rgba(255,255,255,0.10)" : "rgba(15,23,42,0.12)"}
              />
            </pattern>
          </defs>
          <rect
            width="100%"
            height="100%"
            fill={`url(#${isDark ? "cta-arch-grid-dark" : "cta-arch-grid-light"})`}
          />
        </svg>

        {/* Minimalist Concentric Geometry Arcs on Right */}
        <div
          aria-hidden="true"
          className={`absolute -right-20 -bottom-24 w-80 h-80 rounded-full border pointer-events-none ${
            isDark ? "border-white/[0.06]" : "border-slate-300/45"
          }`}
        />
        <div
          aria-hidden="true"
          className={`absolute -right-10 -bottom-14 w-56 h-56 rounded-full border pointer-events-none ${
            isDark ? "border-white/[0.06]" : "border-slate-300/45"
          }`}
        />

        {/* Soft Neutral Specular Sheen */}
        <motion.div
          aria-hidden="true"
          animate={{ x: ["-130%", "260%"] }}
          transition={{
            repeat: Infinity,
            duration: 3.8,
            repeatDelay: 3.2,
            ease: "easeInOut",
          }}
          className={`absolute inset-y-0 w-1/3 -skew-x-12 pointer-events-none bg-gradient-to-r from-transparent ${
            isDark ? "via-white/[0.04]" : "via-white/55"
          } to-transparent`}
        />

        {/* Foreground Content */}
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-5 text-center sm:text-left">
            {/* Soft Airy Icon Badge */}
            <motion.div
              animate={{ y: [0, -3, 0] }}
              transition={{ repeat: Infinity, duration: 3.6, ease: "easeInOut" }}
              className={`w-13 h-13 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm border ${
                isDark
                  ? "bg-emerald-500/15 border-emerald-400/25 text-emerald-300"
                  : "bg-emerald-50/85 border-emerald-200/80 text-emerald-700"
              }`}
            >
              {icon || <Sparkles size={23} />}
            </motion.div>

            <div className="space-y-1.5">
              {/* Soft Tinted Eyebrow Pill */}
              <div
                className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-wider border ${
                  isDark
                    ? "bg-emerald-500/10 border-emerald-400/20 text-emerald-200"
                    : "bg-emerald-50/75 border-emerald-200/75 text-emerald-700 shadow-2xs"
                }`}
              >
                <span className={`inline-flex rounded-full h-1.5 w-1.5 ${isDark ? "bg-emerald-400" : "bg-emerald-500"}`} />
                <span>{eyebrow}</span>
              </div>

              <h4
                className={`text-xl sm:text-2xl font-black tracking-tight ${
                  isDark ? "text-white" : "text-slate-950"
                }`}
              >
                {title}
              </h4>
              <p
                className={`text-xs sm:text-sm font-medium max-w-xl ${
                  isDark ? "text-slate-300" : "text-slate-600"
                }`}
              >
                {description}
              </p>
            </div>
          </div>

          {/* Primary MYST CTA Button */}
          <div className="relative flex-shrink-0 w-full sm:w-auto flex justify-center">
            {href ? (
              <motion.div whileHover={{ scale: 1.02, y: -1 }} whileTap={{ scale: 0.98 }} className="w-full sm:w-auto">
                <Link href={href} className={`${buttonClasses} w-full sm:w-auto`}>
                  {buttonInner}
                </Link>
              </motion.div>
            ) : (
              <motion.button
                type="button"
                onClick={onClick}
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                className={`${buttonClasses} w-full sm:w-auto`}
              >
                {buttonInner}
              </motion.button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
