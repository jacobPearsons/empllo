"use client";

import { motion } from "framer-motion";
import { Target, Heart, Lightbulb, Users, Award, Globe } from "lucide-react";
import { Footer } from "@/components/sections/footer";

const values = [
  {
    icon: Target,
    title: "Client Focus",
    description: "We put our clients and candidates at the center of everything we do."
  },
  {
    icon: Heart,
    title: "Integrity",
    description: "We build trust through transparency, honesty, and ethical practices."
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "We constantly evolve our tools and processes to deliver better results."
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "We work as partners, combining expertise for mutual success."
  },
];

const team = [
  { name: "Alex Thompson", role: "CEO & Founder", initials: "AT" },
  { name: "Sarah Chen", role: "COO", initials: "SC" },
  { name: "Marcus Williams", role: "CTO", initials: "MW" },
  { name: "Emily Rodriguez", role: "Head of Recruiting", initials: "ER" },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-black">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/20 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              About <span className="text-blue-500">Empllo</span>
            </h1>
            <p className="text-xl text-zinc-400">
              We're on a mission to transform how people find jobs and how companies find talent.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-white mb-6">
                Our <span className="text-blue-500">Mission</span>
              </h2>
              <p className="text-zinc-300 text-lg leading-relaxed mb-6">
                Founded in 2020, Empllo was born from a simple idea: hiring should be simple, 
                transparent, and effective for everyone involved.
              </p>
              <p className="text-zinc-400 leading-relaxed">
                We believe that the right job can transform a life, and the right hire can 
                transform a company. Our platform connects exceptional talent with world-class 
                opportunities, making the hiring process faster, smarter, and more human.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              <div className="bg-blue-500/10 rounded-xl p-6 text-center">
                <Award className="w-8 h-8 text-blue-500 mx-auto mb-3" />
                <div className="text-2xl font-bold text-white">98%</div>
                <div className="text-sm text-zinc-400">Success Rate</div>
              </div>
              <div className="bg-purple-500/10 rounded-xl p-6 text-center">
                <Users className="w-8 h-8 text-purple-500 mx-auto mb-3" />
                <div className="text-2xl font-bold text-white">15k+</div>
                <div className="text-sm text-zinc-400">Placements</div>
              </div>
              <div className="bg-green-500/10 rounded-xl p-6 text-center">
                <Globe className="w-8 h-8 text-green-500 mx-auto mb-3" />
                <div className="text-2xl font-bold text-white">50+</div>
                <div className="text-sm text-zinc-400">Countries</div>
              </div>
              <div className="bg-pink-500/10 rounded-xl p-6 text-center">
                <Target className="w-8 h-8 text-pink-500 mx-auto mb-3" />
                <div className="text-2xl font-bold text-white">2.5k+</div>
                <div className="text-sm text-zinc-400">Companies</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Our <span className="text-blue-500">Values</span>
            </h2>
            <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-zinc-900/30 border border-white/5 rounded-xl p-6 hover:border-blue-500/20 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center mb-4">
                  <value.icon className="w-6 h-6 text-blue-500" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{value.title}</h3>
                <p className="text-sm text-zinc-400">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Meet Our <span className="text-blue-500">Team</span>
            </h2>
            <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
              The people behind Empllo's success
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-zinc-900/30 border border-white/5 rounded-xl p-6 text-center hover:border-blue-500/20 transition-all duration-300"
              >
                <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">{member.initials}</span>
                </div>
                <h3 className="text-white font-semibold">{member.name}</h3>
                <p className="text-sm text-zinc-500">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-black">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-blue-900/20 to-purple-900/20 border border-white/10 rounded-2xl p-12"
          >
            <h2 className="text-3xl font-bold text-white mb-4">
              Join Our Journey
            </h2>
            <p className="text-zinc-400 text-lg mb-8 max-w-xl mx-auto">
              Whether you're looking for your next opportunity or need to hire top talent, we're here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="/jobs"
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-medium transition-colors cursor-pointer"
              >
                Find Jobs
              </a>
              <a 
                href="/employers"
                className="px-6 py-3 border border-white/20 text-white hover:bg-white/10 rounded-full font-medium transition-colors cursor-pointer"
              >
                Hire Talent
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}