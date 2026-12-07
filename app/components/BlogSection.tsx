"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, X } from "lucide-react";
import { SectionHeading, StaggerGrid, StaggerItem } from "./MotionPrimitives";
import { BLOG_POSTS, type BlogPost } from "../data/blogPosts";

export default function BlogSection() {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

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

        {/* 3 Blog Cards with Clean Full-Frame Images & Hover Preview */}
        <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {BLOG_POSTS.map((post) => {
            return (
            <StaggerItem key={post.id}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 24 }}
                className="h-full rounded-xl bg-white border border-slate-200/90 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.06)] hover:shadow-2xl transition-shadow duration-300 flex flex-col overflow-hidden group"
              >
                {/* Clean Unbadged 3:2 Image Header with Hover Snippet */}
                <div className="relative aspect-[3/2] w-full bg-slate-100 overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-left">
                    <span className="text-[11px] font-bold text-emerald-300 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                      {post.category} • {post.readTime}
                    </span>
                    <p className="text-xs text-white/95 font-medium line-clamp-2 mt-1 translate-y-2 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                {/* Minimal Card Body */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                  <h3 className="text-lg font-extrabold text-slate-950 group-hover:text-[#1a7a3c] transition-colors leading-snug line-clamp-2">
                    {post.title}
                  </h3>

                  <button
                    type="button"
                    onClick={() => setSelectedPost(post)}
                    className="w-full py-2.5 px-4 rounded-lg bg-gray-50 hover:bg-[#1a7a3c] text-[#1a7a3c] hover:text-white font-bold text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Read Full Guide</span>
                    <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </motion.article>
            </StaggerItem>
            );
          })}
        </StaggerGrid>

      </div>

      {/* Reader Modal */}
      {selectedPost && (
        <div className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-sm overflow-y-auto">
          <div className="relative w-full max-w-2xl bg-white rounded-xl shadow-2xl overflow-hidden my-auto max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100dvh-2rem)] flex flex-col animate-in fade-in zoom-in-95 duration-200">

            <button
              type="button"
              aria-label="Close article"
              onClick={() => setSelectedPost(null)}
              className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-full bg-white/95 text-gray-700 hover:text-black flex items-center justify-center shadow-md hover:bg-white transition-all cursor-pointer"
            >
              <X size={18} />
            </button>

            {/* Clean Full-Frame Modal Image (no badge clutter) */}
            <div className="relative aspect-[3/2] sm:aspect-[16/9] max-h-52 w-full flex-shrink-0 bg-slate-100 overflow-hidden">
              <Image
                src={selectedPost.image}
                alt={selectedPost.title}
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-cover object-center"
              />
            </div>

            {/* Modal Content */}
            <div className="flex-1 min-h-0 overflow-y-auto p-5 sm:p-7 space-y-4 text-sm text-slate-800 leading-relaxed font-medium">
              <div className="space-y-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#1a7a3c]">
                  {selectedPost.category}
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-slate-950 leading-snug">
                  {selectedPost.title}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600 font-semibold pb-3 border-b border-gray-100">
                <span>By {selectedPost.author}</span>
                <span>•</span>
                <span>Published {selectedPost.date}</span>
                <span>•</span>
                <span>{selectedPost.readTime}</span>
              </div>

              {selectedPost.content.map((p, idx) => (
                <div key={idx} className="p-3.5 rounded-lg bg-slate-50 border border-slate-200/80 text-slate-900 leading-relaxed text-sm font-medium">
                  {p}
                </div>
              ))}
            </div>

            <div className="p-4 sm:px-6 bg-gray-50 border-t border-gray-100 flex items-center justify-end gap-3 flex-shrink-0">
              <button
                type="button"
                onClick={() => setSelectedPost(null)}
                className="px-6 py-2.5 rounded-lg bg-[#1a7a3c] hover:bg-[#156330] text-white font-bold text-xs shadow-sm transition-colors cursor-pointer"
              >
                Cancel
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
