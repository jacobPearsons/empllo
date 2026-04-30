"use client";

import { motion, useInView } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { Users, Briefcase, Building2, Award, TrendingUp, Globe } from "lucide-react";

interface CounterProps {
  value: number;
  suffix?: string;
  duration?: number;
}

function Counter({ value, suffix = "", duration = 2000 }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    
    const steps = 60;
    const increment = value / steps;
    let current = 0;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    
    return () => clearInterval(timer);
  }, [isInView, value, duration]);

  return (
    <span ref={ref} className="text-4xl md:text-5xl font-bold text-white">
      {count.toLocaleString()}{suffix}
    </span>
  );
}

const stats = [
  { label: "Jobs Posted", value: 50000, suffix: "+", icon: Briefcase, color: "blue" },
  { label: "Partner Companies", value: 2500, suffix: "+", icon: Building2, color: "purple" },
  { label: "Candidates Placed", value: 15000, suffix: "+", icon: Users, color: "green" },
  { label: "Success Rate", value: 98, suffix: "%", icon: Award, color: "pink" },
];

const colorClasses = {
  blue: "from-blue-500/20 to-blue-500/5 text-blue-500",
  purple: "from-purple-500/20 to-purple-500/5 text-purple-500",
  green: "from-green-500/20 to-green-500/5 text-green-500",
  pink: "from-pink-500/20 to-pink-500/5 text-pink-500",
};

export function StatsSection() {
  return (
    <section className="py-16 bg-zinc-950 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900/5 via-transparent to-purple-900/5" />
      
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-white">
            Trusted by <span className="text-blue-500">thousands</span>
          </h2>
          <p className="text-zinc-400 mt-2">Join the community of successful job seekers and employers</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${colorClasses[stat.color as keyof typeof colorClasses]} flex items-center justify-center`}>
                <stat.icon className="w-8 h-8" />
              </div>
              <Counter value={stat.value} suffix={stat.suffix} />
              <p className="text-zinc-400 mt-2 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="flex flex-wrap justify-center items-center gap-8 mt-12 text-zinc-500 text-sm"
        >
          <span className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-green-500" />
            Growing weekly
          </span>
          <span className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-blue-500" />
            Global reach
          </span>
          <span className="flex items-center gap-2">
            <Award className="w-4 h-4 text-purple-500" />
            Award winning
          </span>
        </motion.div>
      </div>
    </section>
  );
}