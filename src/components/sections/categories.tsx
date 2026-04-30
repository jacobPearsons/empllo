"use client";

import { motion } from "framer-motion";
import { Code, Palette, TrendingUp, Target, DollarSign, Heart, GraduationCap, Cpu } from "lucide-react";
import Link from "next/link";
import { jobCategories } from "@/types";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Code,
  Palette,
  TrendingUp,
  Target,
  DollarSign,
  Heart,
  GraduationCap,
  Cpu,
};

export function CategoriesSection() {
  return (
    <section className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Browse by <span className="text-blue-500">Category</span>
          </h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            Explore opportunities across different industries and find your perfect fit
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {jobCategories.map((category, index) => {
            const Icon = iconMap[category.icon] || Code;
            
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Link href={`/jobs?category=${category.slug}`}>
                  <div className="group bg-zinc-900/30 border border-white/5 rounded-xl p-6 hover:border-blue-500/30 hover:bg-zinc-800/30 transition-all duration-300 cursor-pointer">
                    <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6 text-blue-500" />
                    </div>
                    <h3 className="text-white font-semibold mb-1 group-hover:text-blue-400 transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-xs text-zinc-500 mb-2">{category.description}</p>
                    <p className="text-sm text-blue-500">
                      {category.jobCount.toLocaleString()} jobs
                    </p>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}