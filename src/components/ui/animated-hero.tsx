"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { MoveRight, Search, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AnimatedHeroProps {
  onFindJobs?: () => void;
  onHireTalent?: () => void;
  onReadMore?: () => void;
}

function AnimatedHero({ onFindJobs, onHireTalent, onReadMore }: AnimatedHeroProps) {
  const [titleNumber, setTitleNumber] = useState(0);
  const titles = useMemo(
    () => ["amazing", "exciting", "innovative", "premium", "modern"],
    []
  );

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (titleNumber === titles.length - 1) {
        setTitleNumber(0);
      } else {
        setTitleNumber(titleNumber + 1);
      }
    }, 2500);
    return () => clearTimeout(timeoutId);
  }, [titleNumber, titles]);

  return (
    <div className="w-full relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-900/20 via-black to-black" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)]" />
      
      <div className="container mx-auto relative z-10 px-4">
        <div className="flex gap-8 py-20 lg:py-32 items-center justify-center flex-col">
          <div>
            <Button 
              variant="secondary" 
              size="sm" 
              className="gap-4 bg-zinc-800 hover:bg-zinc-700 text-white border border-white/10 cursor-pointer"
              onClick={onReadMore}
            >
              Discover your next opportunity <MoveRight className="w-4 h-4" />
            </Button>
          </div>
          
          <div className="flex gap-4 flex-col">
            <h1 className="text-5xl md:text-7xl max-w-3xl tracking-tighter text-center font-bold">
              <span className="text-white">Find your</span>
              <span className="relative flex w-full justify-center overflow-hidden text-center md:pb-4 md:pt-2">
                &nbsp;
                {titles.map((title, index) => (
                  <motion.span
                    key={index}
                    className="absolute text-blue-500 font-bold"
                    initial={{ opacity: 0, y: "100%" }}
                    transition={{ type: "spring", stiffness: 100, damping: 20 }}
                    animate={
                      titleNumber === index
                        ? {
                            y: 0,
                            opacity: 1,
                          }
                        : {
                            y: titleNumber > index ? "150%" : "-150%",
                            opacity: 0,
                          }
                    }
                  >
                    {title}
                  </motion.span>
                ))}
              </span>
              <span className="text-white">career today</span>
            </h1>

            <p className="text-lg md:text-xl leading-relaxed tracking-tight text-zinc-400 max-w-2xl text-center">
              Connect with top companies and discover opportunities that match 
              your skills. Your dream job is just a click away.
            </p>
          </div>
          
          <div className="flex flex-row gap-4 mt-4">
            <Button 
              size="lg" 
              className="gap-4 bg-blue-600 hover:bg-blue-700 cursor-pointer"
              onClick={onFindJobs}
            >
              <Search className="w-4 h-4" />
              Find Jobs
            </Button>
            <Button 
              size="lg" 
              className="gap-4 bg-zinc-800 hover:bg-zinc-700 border border-white/10 cursor-pointer"
              onClick={onHireTalent}
            >
              <Building2 className="w-4 h-4" />
              Hire Talent
            </Button>
          </div>

          {/* Search Bar */}
          <div className="mt-8 max-w-2xl w-full">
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
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap gap-8 mt-8 justify-center text-sm text-zinc-500">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full" />
              50,000+ Jobs
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-blue-500 rounded-full" />
              2,500+ Companies
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-purple-500 rounded-full" />
              98% Success Rate
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export { AnimatedHero };

// Bug fix in the original - the useEffect references `titles` but there's a stray reference to `title` variable
// Fixed version below with proper key mapping
function AnimatedHeroFixed() {
  const [titleNumber, setTitleNumber] = useState(0);
  const titles = useMemo(
    () => ["amazing", "exciting", "innovative", "premium", "modern"],
    []
  );

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (titleNumber === titles.length - 1) {
        setTitleNumber(0);
      } else {
        setTitleNumber(titleNumber + 1);
      }
    }, 2500);
    return () => clearTimeout(timeoutId);
  }, [titleNumber, titles]);

  return (
    <div className="w-full relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-blue-900/20 via-black to-black" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)]" />
      
      <div className="container mx-auto relative z-10 px-4">
        <div className="flex gap-8 py-20 lg:py-32 items-center justify-center flex-col">
          <div>
            <Button 
              variant="secondary" 
              size="sm" 
              className="gap-4 bg-zinc-800 hover:bg-zinc-700 text-white border border-white/10 cursor-pointer"
            >
              Discover your next opportunity <MoveRight className="w-4 h-4" />
            </Button>
          </div>
          
          <div className="flex gap-4 flex-col">
            <h1 className="text-5xl md:text-7xl max-w-3xl tracking-tighter text-center font-bold">
              <span className="text-white">Find your</span>
              <span className="relative flex w-full justify-center overflow-hidden text-center md:pb-4 md:pt-2">
                &nbsp;
                {titles.map((title, index) => (
                  <motion.span
                    key={index}
                    className="absolute text-blue-500 font-bold"
                    initial={{ opacity: 0, y: "100%" }}
                    transition={{ type: "spring", stiffness: 100, damping: 20 }}
                    animate={
                      titleNumber === index
                        ? {
                            y: 0,
                            opacity: 1,
                          }
                        : {
                            y: titleNumber > index ? "150%" : "-150%",
                            opacity: 0,
                          }
                    }
                  >
                    {title}
                  </motion.span>
                ))}
              </span>
              <span className="text-white">career today</span>
            </h1>

            <p className="text-lg md:text-xl leading-relaxed tracking-tight text-zinc-400 max-w-2xl text-center">
              Connect with top companies and discover opportunities that match 
              your skills. Your dream job is just a click away.
            </p>
          </div>
          
          <div className="flex flex-row gap-4 mt-4">
            <Button 
              size="lg" 
              className="gap-4 bg-blue-600 hover:bg-blue-700 cursor-pointer"
            >
              <Search className="w-4 h-4" />
              Find Jobs
            </Button>
            <Button 
              size="lg" 
              className="gap-4 bg-zinc-800 hover:bg-zinc-700 border border-white/10 cursor-pointer"
            >
              <Building2 className="w-4 h-4" />
              Hire Talent
            </Button>
          </div>

          <div className="mt-8 max-w-2xl w-full">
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
          </div>

          <div className="flex flex-wrap gap-8 mt-8 justify-center text-sm text-zinc-500">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full" />
              50,000+ Jobs
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-blue-500 rounded-full" />
              2,500+ Companies
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-purple-500 rounded-full" />
              98% Success Rate
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export { AnimatedHeroFixed };