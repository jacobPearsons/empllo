"use client";

import { motion } from "framer-motion";
import { UserPlus, FileText, MessageCircle, Rocket, CheckCircle2 } from "lucide-react";

const steps = [
  {
    number: 1,
    title: "Create Your Profile",
    description: "Sign up and build your profile with your resume, skills, and preferences.",
    icon: UserPlus,
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    number: 2,
    title: "Browse & Apply",
    description: "Search through thousands of jobs and apply to positions that match your goals.",
    icon: FileText,
    gradient: "from-purple-500 to-pink-500",
  },
  {
    number: 3,
    title: "Interview Process",
    description: "We'll connect you with employers and help you prepare for interviews.",
    icon: MessageCircle,
    gradient: "from-orange-500 to-red-500",
  },
  {
    number: 4,
    title: "Get Hired",
    description: "Accept your offer and start your new career journey!",
    icon: Rocket,
    gradient: "from-green-500 to-emerald-500",
  },
];

export function ProcessSection() {
  return (
    <section className="py-20 bg-black relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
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
              className="relative group"
            >
              <div className="bg-zinc-900/40 border border-white/5 rounded-2xl p-6 text-center hover:border-blue-500/30 hover:bg-zinc-800/40 transition-all duration-300 h-full relative overflow-hidden">
                {/* Gradient overlay on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${step.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                
                <div className="relative z-10">
                  <div className="relative inline-block mb-4">
                    <div className={`w-14 h-14 bg-gradient-to-br ${step.gradient} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <step.icon className="w-7 h-7 text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-lg">
                      <span className="text-xs font-bold text-black">{step.number}</span>
                    </div>
                  </div>
                  
                  <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
              
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2 z-20">
                  <div className="w-8 h-[2px] bg-gradient-to-r from-blue-500/50 to-purple-500/50" />
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-12"
        >
          <a
            href="/jobs"
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-medium transition-colors cursor-pointer"
          >
            Start Your Journey
            <CheckCircle2 className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}