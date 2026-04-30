"use client";

import { BackgroundBeams } from "@/components/ui/background-beams";
import { HeroHighlight, Highlight } from "@/components/ui/hero-highlight";
import { motion } from "framer-motion";
import { Search, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      <BackgroundBeams className="absolute inset-0 opacity-50" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        <HeroHighlight>
          <motion.h1
            className="text-5xl md:text-7xl font-bold text-white mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Find Your <Highlight>Dream Career</Highlight>
            <br />
            Or <Highlight>Top Talent</Highlight>
          </motion.h1>
        </HeroHighlight>

        <motion.p
          className="text-xl text-zinc-400 mb-8 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          Connecting exceptional talent with world-class opportunities.
          Your next career move or perfect hire starts here.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <Button
            size="lg"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg rounded-full cursor-pointer"
          >
            <Search className="w-5 h-5 mr-2" />
            Find Jobs
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-white/20 text-white hover:bg-white/10 px-8 py-6 text-lg rounded-full cursor-pointer"
          >
            <Building2 className="w-5 h-5 mr-2" />
            Hire Talent
          </Button>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          className="mt-12 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <div className="relative bg-zinc-900/80 backdrop-blur-xl border border-white/10 rounded-2xl p-2 flex items-center">
            <Search className="w-5 h-5 text-zinc-500 ml-4" />
            <input
              type="text"
              placeholder="Job title, keywords, or company..."
              className="flex-1 bg-transparent border-none outline-none text-white placeholder:text-zinc-500 px-4 py-3"
            />
            <Button className="bg-blue-600 hover:bg-blue-700 rounded-xl cursor-pointer">
              Search
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}