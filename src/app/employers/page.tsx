"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Building2, Users, CheckCircle, ArrowRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Footer } from "@/components/sections/footer";

const services = [
  {
    title: "Contingency Search",
    description: "Pay only when we successfully place a candidate. No upfront costs.",
    features: ["No placement, no fee", "Dedicated account manager", "Screening & vetting"],
    popular: false,
  },
  {
    title: "Retained Search",
    description: "For senior-level and hard-to-fill positions with committed partnership.",
    features: ["Priority access to talent", "Executive screening", "Market intelligence"],
    popular: true,
  },
  {
    title: "Executive Search",
    description: "C-level and board-level placements with global reach and confidentiality.",
    features: ["Global talent network", "Confidential process", "Board advisory"],
    popular: false,
  },
];

const process = [
  { step: 1, title: "Consultation", description: "We learn about your needs and culture" },
  { step: 2, title: "Sourcing", description: "We identify and approach ideal candidates" },
  { step: 3, title: "Screening", description: "Rigorous vetting of all applicants" },
  { step: 4, title: "Presentation", description: "Shortlist of top-qualified candidates" },
  { step: 5, title: "Interview", description: "Coordinate interviews and feedback" },
  { step: 6, title: "Offer & Onboarding", description: "Support through acceptance and start" },
];

export default function EmployersPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <main className="min-h-screen bg-black">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/20 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Find <span className="text-blue-500">Top Talent</span> for Your Team
            </h1>
            <p className="text-xl text-zinc-400 max-w-2xl mx-auto mb-8">
              Partner with Empllo to source, screen, and hire exceptional candidates across all industries.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full cursor-pointer">
                <Building2 className="w-5 h-5 mr-2" />
                Post a Job
              </Button>
              <Button 
                variant="outline" 
                className="border-white/20 text-white hover:bg-white/10 px-8 py-3 rounded-full cursor-pointer"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Talk to Us
              </Button>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-3 gap-8 mt-16 max-w-2xl mx-auto text-center"
          >
            <div>
              <div className="text-3xl font-bold text-white">15k+</div>
              <div className="text-sm text-zinc-500">Candidates Placed</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white">2.5k+</div>
              <div className="text-sm text-zinc-500">Companies Served</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white">98%</div>
              <div className="text-sm text-zinc-500">Success Rate</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Our <span className="text-blue-500">Services</span>
            </h2>
            <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
              Flexible hiring solutions tailored to your needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`bg-zinc-900/30 border rounded-xl p-6 ${
                  service.popular 
                    ? 'border-blue-500/50 bg-blue-500/5' 
                    : 'border-white/5 hover:border-blue-500/20'
                } transition-all duration-300`}
              >
                {service.popular && (
                  <span className="text-xs font-medium text-blue-500 bg-blue-500/20 px-2 py-1 rounded-full">
                    Most Popular
                  </span>
                )}
                <h3 className="text-xl font-semibold text-white mt-3 mb-2">{service.title}</h3>
                <p className="text-zinc-400 text-sm mb-4">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-zinc-300">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button className="w-full mt-6 bg-blue-600 hover:bg-blue-700 cursor-pointer">
                  Get Started
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Our <span className="text-blue-500">Process</span>
            </h2>
            <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
              A proven methodology that delivers results
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {process.map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-zinc-900/30 border border-white/5 rounded-xl p-4 text-center hover:border-blue-500/20 transition-all"
              >
                <div className="w-8 h-8 mx-auto mb-3 bg-blue-500/20 rounded-full flex items-center justify-center">
                  <span className="text-blue-500 font-bold text-sm">{item.step}</span>
                </div>
                <h3 className="text-white font-medium text-sm mb-1">{item.title}</h3>
                <p className="text-xs text-zinc-500">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact" className="py-20 bg-zinc-950">
        <div className="max-w-3xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-zinc-900/30 border border-white/5 rounded-2xl p-8"
          >
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-white mb-2">Let's Talk</h2>
              <p className="text-zinc-400">Tell us about your hiring needs</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="bg-zinc-800/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-zinc-500 outline-none focus:border-blue-500/50"
                  required
                />
                <input
                  type="email"
                  placeholder="Work Email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="bg-zinc-800/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-zinc-500 outline-none focus:border-blue-500/50"
                  required
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Company Name"
                  value={formData.company}
                  onChange={(e) => setFormData({...formData, company: e.target.value})}
                  className="bg-zinc-800/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-zinc-500 outline-none focus:border-blue-500/50"
                  required
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="bg-zinc-800/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-zinc-500 outline-none focus:border-blue-500/50"
                />
              </div>
              <textarea
                placeholder="Tell us about your hiring needs..."
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                rows={4}
                className="w-full bg-zinc-800/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-zinc-500 outline-none focus:border-blue-500/50 resize-none"
              />
              <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-xl cursor-pointer">
                Send Message
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </form>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}