"use client";

import { motion } from "framer-motion";
import { Calendar, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Footer } from "@/components/sections/footer";

const blogPosts = [
  {
    id: 1,
    title: "How to Write a Resume That Gets Noticed",
    excerpt: "Learn the key elements of a compelling resume that will grab recruiters' attention and land you more interviews.",
    category: "Career Advice",
    date: "April 28, 2026",
    readTime: "5 min read",
    slug: "how-to-write-a-resume",
  },
  {
    id: 2,
    title: "Top 10 Tech Skills in Demand for 2026",
    excerpt: "Discover the most sought-after technical skills that employers are looking for this year.",
    category: "Industry Insights",
    date: "April 25, 2026",
    readTime: "7 min read",
    slug: "top-tech-skills-2026",
  },
  {
    id: 3,
    title: "Ace Your Next Interview with These Tips",
    excerpt: "Expert-backed strategies to help you prepare for and excel in your next job interview.",
    category: "Interview Prep",
    date: "April 22, 2026",
    readTime: "6 min read",
    slug: "ace-your-interview",
  },
  {
    id: 4,
    title: "Remote Work: Best Practices for Success",
    excerpt: "Tips and tricks for staying productive and maintaining work-life balance while working remotely.",
    category: "Remote Work",
    date: "April 20, 2026",
    readTime: "5 min read",
    slug: "remote-work-best-practices",
  },
  {
    id: 5,
    title: "How to Negotiate Your Salary Like a Pro",
    excerpt: "Don't leave money on the table. Learn effective salary negotiation techniques to get what you deserve.",
    category: "Career Advice",
    date: "April 18, 2026",
    readTime: "8 min read",
    slug: "salary-negotiation-tips",
  },
  {
    id: 6,
    title: "The Future of AI in Recruitment",
    excerpt: "Explore how artificial intelligence is transforming the hiring landscape and what it means for job seekers.",
    category: "Technology",
    date: "April 15, 2026",
    readTime: "6 min read",
    slug: "ai-in-recruitment",
  },
];

const categories = ["All", "Career Advice", "Industry Insights", "Interview Prep", "Remote Work", "Technology"];

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-black">
      {/* Header */}
      <section className="py-20 bg-zinc-950 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Our <span className="text-blue-500">Blog</span>
            </h1>
            <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
              Insights, tips, and resources to help you advance your career
            </p>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                className={`px-4 py-2 rounded-full text-sm transition-colors cursor-pointer ${
                  category === "All"
                    ? "bg-blue-600 text-white"
                    : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-white"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-zinc-900/30 border border-white/5 rounded-xl overflow-hidden hover:border-blue-500/20 transition-all duration-300 group"
              >
                <div className="h-40 bg-gradient-to-br from-blue-500/20 to-purple-500/20" />
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-medium text-blue-500 bg-blue-500/10 px-2 py-1 rounded-full">
                      {post.category}
                    </span>
                  </div>
                  <h2 className="text-xl font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-zinc-400 text-sm mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs text-zinc-500">
                      <Calendar className="w-3 h-3" />
                      {post.date}
                      <span>•</span>
                      {post.readTime}
                    </div>
                    <ArrowRight className="w-4 h-4 text-blue-500 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16 bg-zinc-950 border-t border-white/5">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Never Miss an Update</h2>
          <p className="text-zinc-400 mb-6">Get the latest career tips and job insights delivered to your inbox.</p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 bg-zinc-800/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-zinc-500 outline-none focus:border-blue-500/50"
            />
            <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium cursor-pointer">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}