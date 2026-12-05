"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Clock, User, Calendar, BookOpen, X } from "lucide-react";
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

        {/* 3 Blog Cards with Real Images, Clean Metadata Icons & Stagger Reveal */}
        <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {BLOG_POSTS.map((post) => {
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
              type="button"
              aria-label="Close article"
              onClick={() => setSelectedPost(null)}
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/90 text-gray-700 hover:text-black flex items-center justify-center shadow-md hover:bg-white transition-all cursor-pointer"
            >
              <X size={20} />
            </button>

            {/* Modal Image */}
            <div className="relative h-56 w-full">
              <Image
                src={selectedPost.image}
                alt={selectedPost.title}
                fill
                sizes="(max-width: 768px) 100vw, 672px"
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
