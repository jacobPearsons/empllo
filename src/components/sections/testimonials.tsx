"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Software Engineer at Google",
    avatar: "S",
    company: "Google",
    content: "Empllo helped me land my dream job within just 2 weeks. The personalized job matches and easy application process made all the difference.",
    rating: 5
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Product Manager at Stripe",
    avatar: "M",
    company: "Stripe",
    content: "The quality of candidates from Empllo is outstanding. We found the perfect fit for our team within days. Highly recommend!",
    rating: 5
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "UX Designer at Figma",
    avatar: "E",
    company: "Figma",
    content: "I love how easy it is to filter jobs by remote work and salary. Found exactly what I was looking for without the hassle.",
    rating: 5
  },
  {
    id: 4,
    name: "David Kim",
    role: "Data Scientist at Netflix",
    avatar: "D",
    company: "Netflix",
    content: "The resume tips and interview prep resources were incredibly helpful. Got offers from multiple top companies!",
    rating: 5
  }
];

export function TestimonialsSection() {
  return (
    <section className="py-20 bg-zinc-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            What <span className="text-blue-500">People Say</span>
          </h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            Success stories from candidates and employers who found their perfect match
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-zinc-900/30 border border-white/5 rounded-xl p-6 hover:border-blue-500/20 transition-all duration-300"
            >
              <Quote className="w-8 h-8 text-blue-500/30 mb-4" />
              
              <p className="text-zinc-300 mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold">{testimonial.avatar}</span>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold">{testimonial.name}</h4>
                    <p className="text-sm text-zinc-500">{testimonial.role}</p>
                  </div>
                </div>
                
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-500">★</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}