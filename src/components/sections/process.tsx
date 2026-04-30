"use client";

import { motion } from "framer-motion";
import { UserPlus, FileText, MessageCircle, Rocket } from "lucide-react";

const steps = [
  {
    number: 1,
    title: "Create Your Profile",
    description: "Sign up and build your profile with your resume, skills, and preferences.",
    icon: UserPlus,
  },
  {
    number: 2,
    title: "Browse & Apply",
    description: "Search through thousands of jobs and apply to positions that match your goals.",
    icon: FileText,
  },
  {
    number: 3,
    title: "Interview Process",
    description: "We'll connect you with employers and help you prepare for interviews.",
    icon: MessageCircle,
  },
  {
    number: 4,
    title: "Get Hired",
    description: "Accept your offer and start your new career journey!",
    icon: Rocket,
  },
];

export function ProcessSection() {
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
            How It <span className="text-blue-500">Works</span>
          </h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            Your journey to the perfect job in four simple steps
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              <div className="bg-zinc-900/30 border border-white/5 rounded-xl p-6 text-center hover:border-blue-500/20 transition-all duration-300 h-full">
                <div className="w-12 h-12 mx-auto mb-4 bg-blue-500/10 rounded-full flex items-center justify-center relative">
                  <step.icon className="w-6 h-6 text-blue-500" />
                  <span className="absolute -top-2 -right-2 w-6 h-6 bg-blue-500 rounded-full text-xs text-white font-bold flex items-center justify-center">
                    {step.number}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
                <p className="text-sm text-zinc-400">{step.description}</p>
              </div>
              
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2">
                  <div className="w-6 h-6 bg-zinc-800 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-blue-500 rounded-full" />
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}