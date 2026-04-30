"use client";

import { motion } from "framer-motion";
import { CardContainer, CardBody, CardItem } from "@/components/ui/3d-card";
import { MapPin, Clock, DollarSign, Briefcase, Bookmark } from "lucide-react";
import Link from "next/link";
import { Job } from "@/types";

interface JobCardProps {
  job: Job;
  index: number;
}

export function JobCard({ job, index }: JobCardProps) {
  const formatSalary = (min: number, max: number, currency: string) => {
    return `$${(min / 1000).toFixed(0)}k - $${(max / 1000).toFixed(0)}k`;
  };

  const formatDate = (date: Date) => {
    const now = new Date();
    const diff = Math.floor((now.getTime() - new Date(date).getTime()) / (1000 * 60 * 60 * 24));
    if (diff === 0) return 'Today';
    if (diff === 1) return 'Yesterday';
    if (diff < 7) return `${diff} days ago`;
    if (diff < 30) return `${Math.floor(diff / 7)} weeks ago`;
    return `${Math.floor(diff / 30)} months ago`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
    >
      <Link href={`/jobs/${job.slug}`}>
        <CardContainer className="inter-var">
          <CardBody className="bg-zinc-900/50 relative group/card border border-white/10 w-full h-auto rounded-xl p-5 hover:border-blue-500/30 transition-all duration-300 cursor-pointer">
            <CardItem translateZ={50} className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-zinc-800 flex items-center justify-center overflow-hidden">
                  <span className="text-lg font-bold text-blue-500">
                    {job.company.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white group-hover/card:text-blue-400 transition-colors">
                    {job.title}
                  </h3>
                  <p className="text-sm text-zinc-400">{job.company.name}</p>
                </div>
              </div>
              <button 
                className="text-zinc-500 hover:text-blue-500 transition-colors cursor-pointer"
                onClick={(e) => e.preventDefault()}
                aria-label="Save job"
              >
                <Bookmark className="w-5 h-5" />
              </button>
            </CardItem>

            <CardItem translateZ={40} className="flex flex-wrap gap-2 mb-3">
              <span className="flex items-center gap-1 text-xs text-zinc-400 bg-zinc-800/50 px-2 py-1 rounded-md">
                <MapPin className="w-3 h-3" />
                {job.location.remote ? 'Remote' : job.location.city}
              </span>
              <span className="flex items-center gap-1 text-xs text-zinc-400 bg-zinc-800/50 px-2 py-1 rounded-md">
                <Briefcase className="w-3 h-3" />
                {job.type.replace('-', ' ')}
              </span>
              <span className="flex items-center gap-1 text-xs text-blue-400 bg-blue-500/10 px-2 py-1 rounded-md">
                <DollarSign className="w-3 h-3" />
                {formatSalary(job.salary.min, job.salary.max, job.salary.currency)}
              </span>
            </CardItem>

            <CardItem translateZ={30} className="text-sm text-zinc-400 mb-3 line-clamp-2">
              {job.description}
            </CardItem>

            <CardItem translateZ={20} className="flex flex-wrap gap-2 mb-3">
              {job.tags.map((tag) => (
                <span 
                  key={tag} 
                  className="text-xs text-zinc-500 bg-zinc-800 px-2 py-1 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </CardItem>

            <CardItem translateZ={10} className="flex items-center justify-between mt-auto pt-3 border-t border-white/5">
              <span className="text-xs text-zinc-500 flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {formatDate(job.postedAt)}
              </span>
              <span className="text-sm font-medium text-blue-500 group-hover/card:text-blue-400 transition-colors">
                Apply Now →
              </span>
            </CardItem>
          </CardBody>
        </CardContainer>
      </Link>
    </motion.div>
  );
}