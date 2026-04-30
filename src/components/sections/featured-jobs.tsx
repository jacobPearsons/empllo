"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { JobCard } from "@/components/shared/job-card";
import { mockJobs } from "@/types";

export function FeaturedJobsSection() {
  const featuredJobs = mockJobs.filter(job => job.featured).slice(0, 3);

  return (
    <section className="py-20 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center justify-between mb-12"
        >
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Featured <span className="text-blue-500">Jobs</span>
            </h2>
            <p className="text-zinc-400 text-lg">
              Hand-picked opportunities from top companies
            </p>
          </div>
          <Link 
            href="/jobs"
            className="hidden md:flex items-center gap-2 text-blue-500 hover:text-blue-400 transition-colors cursor-pointer"
          >
            View All Jobs
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredJobs.map((job, index) => (
            <JobCard key={job.id} job={job} index={index} />
          ))}
        </div>

        <div className="text-center mt-8 md:hidden">
          <Link 
            href="/jobs"
            className="inline-flex items-center gap-2 text-blue-500 hover:text-blue-400 transition-colors cursor-pointer"
          >
            View All Jobs
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}