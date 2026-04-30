"use client";

import { useParams, notFound } from "next/navigation";
import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Clock, DollarSign, Briefcase, Globe, ArrowLeft, Bookmark, Share2, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { mockJobs } from "@/types";
import { submitApplication } from "@/lib/actions/applications";

export default function JobDetailPage() {
  const params = useParams();
  const job = mockJobs.find((j) => j.slug === params.slug);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  if (!job) {
    notFound();
  }

  const formatSalary = (min: number, max: number, currency: string, period: string) => {
    const prefix = period === 'yearly' ? '$' : '$';
    return `${prefix}${(min / 1000).toFixed(0)}k - ${prefix}${(max / 1000).toFixed(0)}k`;
  };

  return (
    <main className="min-h-screen bg-black">
      {/* Header */}
      <div className="bg-zinc-900/50 border-b border-white/5">
        <div className="max-w-5xl mx-auto px-4 py-6">
          <Link 
            href="/jobs" 
            className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition-colors mb-6 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Jobs
          </Link>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Job Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-zinc-900/30 border border-white/5 rounded-xl p-6"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-white mb-2">{job.title}</h1>
                  <p className="text-lg text-zinc-400">{job.company.name}</p>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 bg-zinc-800 rounded-lg text-zinc-400 hover:text-white transition-colors cursor-pointer" aria-label="Save job">
                    <Bookmark className="w-5 h-5" />
                  </button>
                  <button className="p-2 bg-zinc-800 rounded-lg text-zinc-400 hover:text-white transition-colors cursor-pointer" aria-label="Share job">
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <span className="flex items-center gap-2 text-zinc-400 bg-zinc-800/50 px-3 py-2 rounded-lg">
                  <MapPin className="w-4 h-4" />
                  {job.location.remote ? 'Remote' : `${job.location.city}, ${job.location.state}`}
                </span>
                <span className="flex items-center gap-2 text-zinc-400 bg-zinc-800/50 px-3 py-2 rounded-lg">
                  <Briefcase className="w-4 h-4" />
                  {job.type.replace('-', ' ')}
                </span>
                <span className="flex items-center gap-2 text-blue-400 bg-blue-500/10 px-3 py-2 rounded-lg">
                  <DollarSign className="w-4 h-4" />
                  {formatSalary(job.salary.min, job.salary.max, job.salary.currency, job.salary.period)}/yr
                </span>
                <span className="flex items-center gap-2 text-zinc-400 bg-zinc-800/50 px-3 py-2 rounded-lg">
                  <Clock className="w-4 h-4" />
                  Posted {new Date(job.postedAt).toLocaleDateString()}
                </span>
              </div>
            </motion.div>

            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-zinc-900/30 border border-white/5 rounded-xl p-6"
            >
              <h2 className="text-xl font-semibold text-white mb-4">About this role</h2>
              <p className="text-zinc-300 leading-relaxed">{job.description}</p>
            </motion.div>

            {/* Requirements */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-zinc-900/30 border border-white/5 rounded-xl p-6"
            >
              <h2 className="text-xl font-semibold text-white mb-4">Requirements</h2>
              <ul className="space-y-3">
                {job.requirements.map((req, index) => (
                  <li key={index} className="flex items-start gap-3 text-zinc-300">
                    <span className="w-2 h-2 mt-2 rounded-full bg-blue-500 flex-shrink-0" />
                    {req}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Responsibilities */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-zinc-900/30 border border-white/5 rounded-xl p-6"
            >
              <h2 className="text-xl font-semibold text-white mb-4">Responsibilities</h2>
              <ul className="space-y-3">
                {job.responsibilities.map((resp, index) => (
                  <li key={index} className="flex items-start gap-3 text-zinc-300">
                    <span className="w-2 h-2 mt-2 rounded-full bg-purple-500 flex-shrink-0" />
                    {resp}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Benefits */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-zinc-900/30 border border-white/5 rounded-xl p-6"
            >
              <h2 className="text-xl font-semibold text-white mb-4">Benefits</h2>
              <div className="flex flex-wrap gap-2">
                {job.benefits.map((benefit, index) => (
                  <span 
                    key={index} 
                    className="bg-green-500/10 text-green-400 px-3 py-1.5 rounded-full text-sm"
                  >
                    {benefit}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Tags */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-zinc-900/30 border border-white/5 rounded-xl p-6"
            >
              <h2 className="text-xl font-semibold text-white mb-4">Skills & Tags</h2>
              <div className="flex flex-wrap gap-2">
                {job.tags.map((tag) => (
                  <span 
                    key={tag} 
                    className="bg-zinc-800 text-zinc-300 px-3 py-1.5 rounded-full text-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Apply Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-zinc-900/50 border border-white/10 rounded-xl p-6 sticky top-24"
            >
              <div className="text-center mb-6">
                <div className="w-16 h-16 mx-auto mb-4 bg-zinc-800 rounded-xl flex items-center justify-center">
                  <span className="text-2xl font-bold text-blue-500">
                    {job.company.name.charAt(0)}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-white">{job.company.name}</h3>
                <a 
                  href={job.company.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-blue-500 hover:text-blue-400 flex items-center justify-center gap-1 mt-1 cursor-pointer"
                >
                  <Globe className="w-3 h-3" />
                  Visit website
                </a>
              </div>

              <Button 
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-medium cursor-pointer"
                onClick={() => setShowApplyModal(true)}
              >
                Apply Now
              </Button>
              
              {/* Apply Modal */}
              {showApplyModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-zinc-900 border border-white/10 rounded-2xl p-6 w-full max-w-md"
                  >
                    {submitSuccess ? (
                      <div className="text-center py-8">
                        <div className="w-16 h-16 mx-auto mb-4 bg-green-500/10 rounded-full flex items-center justify-center">
                          <CheckCircle className="w-8 h-8 text-green-500" />
                        </div>
                        <h3 className="text-xl font-semibold text-white mb-2">Application Submitted!</h3>
                        <p className="text-zinc-400 mb-4">We'll be in touch soon.</p>
                        <Button 
                          className="bg-blue-600 hover:bg-blue-700 cursor-pointer"
                          onClick={() => setShowApplyModal(false)}
                        >
                          Close
                        </Button>
                      </div>
                    ) : (
                      <>
                        <div className="flex items-center justify-between mb-6">
                          <h3 className="text-xl font-semibold text-white">Apply for this position</h3>
                          <button 
                            onClick={() => setShowApplyModal(false)}
                            className="text-zinc-400 hover:text-white cursor-pointer"
                          >
                            ✕
                          </button>
                        </div>
                        <form 
                          onSubmit={async (e) => {
                            e.preventDefault();
                            setIsSubmitting(true);
                            const formData = new FormData(e.currentTarget);
                            try {
                              await submitApplication({
                                jobId: job.id,
                                candidateName: formData.get('name') as string,
                                candidateEmail: formData.get('email') as string,
                                candidatePhone: formData.get('phone') as string,
                                coverLetter: formData.get('coverLetter') as string,
                                linkedIn: formData.get('linkedIn') as string,
                              });
                              setSubmitSuccess(true);
                            } catch (error) {
                              console.error('Application error:', error);
                            } finally {
                              setIsSubmitting(false);
                            }
                          }}
                          className="space-y-4"
                        >
                          <div>
                            <label className="text-sm text-zinc-400 mb-1 block">Full Name *</label>
                            <input
                              name="name"
                              required
                              className="w-full bg-zinc-800/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-zinc-500 outline-none focus:border-blue-500/50"
                              placeholder="John Doe"
                            />
                          </div>
                          <div>
                            <label className="text-sm text-zinc-400 mb-1 block">Email *</label>
                            <input
                              name="email"
                              type="email"
                              required
                              className="w-full bg-zinc-800/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-zinc-500 outline-none focus:border-blue-500/50"
                              placeholder="john@example.com"
                            />
                          </div>
                          <div>
                            <label className="text-sm text-zinc-400 mb-1 block">Phone</label>
                            <input
                              name="phone"
                              className="w-full bg-zinc-800/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-zinc-500 outline-none focus:border-blue-500/50"
                              placeholder="+1 (555) 123-4567"
                            />
                          </div>
                          <div>
                            <label className="text-sm text-zinc-400 mb-1 block">LinkedIn URL</label>
                            <input
                              name="linkedIn"
                              className="w-full bg-zinc-800/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-zinc-500 outline-none focus:border-blue-500/50"
                              placeholder="https://linkedin.com/in/johndoe"
                            />
                          </div>
                          <div>
                            <label className="text-sm text-zinc-400 mb-1 block">Cover Letter</label>
                            <textarea
                              name="coverLetter"
                              rows={3}
                              className="w-full bg-zinc-800/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-zinc-500 outline-none focus:border-blue-500/50 resize-none"
                              placeholder="Tell us why you're a great fit..."
                            />
                          </div>
                          <Button 
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-medium cursor-pointer disabled:opacity-50"
                          >
                            {isSubmitting ? 'Submitting...' : 'Submit Application'}
                          </Button>
                        </form>
                      </>
                    )}
                  </motion.div>
                </div>
              )}
              
              <p className="text-xs text-zinc-500 text-center mt-4">
                Application closes {new Date(job.expiresAt).toLocaleDateString()}
              </p>
            </motion.div>

            {/* Similar Jobs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-zinc-900/30 border border-white/5 rounded-xl p-6"
            >
              <h3 className="text-lg font-semibold text-white mb-4">Similar Jobs</h3>
              <div className="space-y-4">
                {mockJobs
                  .filter((j) => j.category === job.category && j.id !== job.id)
                  .slice(0, 3)
                  .map((similarJob) => (
                    <Link 
                      key={similarJob.id}
                      href={`/jobs/${similarJob.slug}`}
                      className="block group cursor-pointer"
                    >
                      <h4 className="text-white font-medium group-hover:text-blue-400 transition-colors">
                        {similarJob.title}
                      </h4>
                      <p className="text-sm text-zinc-400">{similarJob.company.name}</p>
                      <p className="text-xs text-zinc-500 mt-1">
                        {similarJob.location.remote ? 'Remote' : similarJob.location.city}
                      </p>
                    </Link>
                  ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </main>
  );
}