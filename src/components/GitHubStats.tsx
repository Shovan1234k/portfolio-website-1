"use client";

import React, { useState } from "react";
import { Github, Star, GitFork, BookOpen, Flame, Award, Calendar } from "lucide-react";
import { motion } from "framer-motion";

export default function GitHubStats() {
  const [hoveredDay, setHoveredDay] = useState<{ count: number; date: string } | null>(null);

  // Mock Contributions Data (52 weeks x 7 days = 364 cells)
  // Let's generate a pattern of contributions
  const contributionsPattern = [0, 1, 2, 4, 0, 1, 3, 0, 0, 2, 4, 3, 1, 0, 2, 3, 4, 0, 1, 2, 0, 4, 3, 1, 2, 0, 0, 1, 3, 4, 2, 1, 0, 4, 3, 2, 0, 1, 0, 2, 4, 3, 1, 0, 3, 4, 2, 1, 0, 4, 3, 2];
  
  const days = Array.from({ length: 350 }).map((_, idx) => {
    const patternVal = contributionsPattern[idx % contributionsPattern.length];
    const date = new Date(new Date().setDate(new Date().getDate() - (350 - idx)));
    const dateString = date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
    
    let count = 0;
    if (patternVal === 1) count = Math.floor(Math.random() * 2) + 1;
    else if (patternVal === 2) count = Math.floor(Math.random() * 3) + 3;
    else if (patternVal === 3) count = Math.floor(Math.random() * 4) + 6;
    else if (patternVal === 4) count = Math.floor(Math.random() * 6) + 10;

    return {
      level: patternVal, // 0 to 4
      count,
      date: dateString
    };
  });

  const levelClasses = [
    "bg-neutral-900 border-neutral-950",            // Level 0 (dark base)
    "bg-emerald-900/40 border-emerald-950/20",       // Level 1
    "bg-emerald-700/60 border-emerald-800/20",       // Level 2
    "bg-emerald-500/85 border-emerald-600/10",       // Level 3
    "bg-emerald-400 border-emerald-500/10"           // Level 4
  ];

  const languages = [
    { name: "Java", percentage: 48, color: "bg-orange-500" },
    { name: "Python", percentage: 32, color: "bg-blue-500" },
    { name: "SQL", percentage: 12, color: "bg-cyan-500" },
    { name: "JavaScript / Web", percentage: 8, color: "bg-yellow-400" },
  ];

  const repos = [
    {
      name: "restaurant-table-booking",
      desc: "Full-stack desk system for table management in Java & Swing with MySQL.",
      lang: "Java",
      langColor: "bg-orange-500",
      stars: 14,
      forks: 5,
    },
    {
      name: "weather-forecast-flask",
      desc: "Responsive flask web app integrating OpenWeather API and cached forecast queries.",
      lang: "Python",
      langColor: "bg-blue-500",
      stars: 11,
      forks: 3,
    },
    {
      name: "ecommerce-product-portal",
      desc: "Complete product management with pagination and CRUD Rest APIs in Python.",
      lang: "Python",
      langColor: "bg-blue-500",
      stars: 12,
      forks: 2,
    }
  ];

  return (
    <section id="github" className="py-24 relative overflow-hidden bg-background/50">
      {/* Background glow spot */}
      <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-teal-500/5 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs uppercase tracking-widest font-bold text-teal-400 mb-2.5"
          >
            Analytics
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-bold font-heading"
          >
            GitHub Activity & Metrics
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1.5 w-16 bg-gradient-to-r from-teal-400 to-indigo-500 rounded-full mx-auto mt-4"
          />
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-6xl mx-auto">
          
          {/* Main contribution chart - 8 Cols */}
          <motion.div
            className="lg:col-span-8 glassmorphism p-6 sm:p-8 rounded-3xl border border-white/5 flex flex-col justify-between"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-2">
                  <Github size={20} className="text-teal-400" />
                  <h3 className="text-lg font-bold font-heading text-white">shovon-dey Contributions</h3>
                </div>
                <div className="text-xs text-foreground/50 flex items-center space-x-1">
                  <Calendar size={12} />
                  <span>350 days grid representation</span>
                </div>
              </div>

              {/* Grid Box */}
              <div className="relative">
                {/* Tooltip */}
                <div className="h-6 mb-2 flex items-center justify-start">
                  {hoveredDay ? (
                    <span className="text-xs font-semibold text-teal-400 bg-teal-500/10 border border-teal-500/20 px-2.5 py-0.5 rounded-full">
                      {hoveredDay.count} contributions on {hoveredDay.date}
                    </span>
                  ) : (
                    <span className="text-xs text-foreground/45 italic">Hover over squares to check contributions</span>
                  )}
                </div>

                <div className="grid grid-cols-[repeat(50,minmax(0,1fr))] gap-1 md:gap-1.5 select-none overflow-x-auto pb-2">
                  {days.map((day, i) => (
                    <div
                      key={i}
                      onMouseEnter={() => setHoveredDay(day)}
                      onMouseLeave={() => setHoveredDay(null)}
                      className={`aspect-square w-full rounded-sm border transition-all duration-150 hover:scale-125 cursor-pointer ${
                        levelClasses[day.level]
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Metrics Footer */}
            <div className="grid grid-cols-3 gap-4 border-t border-card-border pt-6 mt-6">
              <div className="text-center sm:text-left">
                <p className="text-[10px] text-foreground/40 uppercase tracking-wider font-semibold">Yearly Total</p>
                <p className="text-xl font-bold text-white mt-1">1,492</p>
              </div>
              <div className="text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start gap-1 text-orange-400">
                  <Flame size={14} className="animate-bounce" />
                  <p className="text-[10px] text-foreground/40 uppercase tracking-wider font-semibold">Active Streak</p>
                </div>
                <p className="text-xl font-bold text-white mt-1">42 Days</p>
              </div>
              <div className="text-center sm:text-left">
                <p className="text-[10px] text-foreground/40 uppercase tracking-wider font-semibold">Max Streak</p>
                <p className="text-xl font-bold text-white mt-1">156 Days</p>
              </div>
            </div>
          </motion.div>

          {/* Languages breakdown - 4 Cols */}
          <motion.div
            className="lg:col-span-4 glassmorphism p-6 sm:p-8 rounded-3xl border border-white/5 flex flex-col justify-between"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div>
              <div className="flex items-center space-x-2 mb-6">
                <Award size={18} className="text-teal-400" />
                <h3 className="text-lg font-bold font-heading text-white">Most Used Languages</h3>
              </div>

              {/* Progress bars */}
              <div className="space-y-4">
                {languages.map((lang) => (
                  <div key={lang.name}>
                    <div className="flex items-center justify-between text-xs font-semibold mb-1">
                      <span className="text-foreground/85 flex items-center">
                        <span className={`w-2.5 h-2.5 rounded-full ${lang.color} mr-2`} />
                        {lang.name}
                      </span>
                      <span className="text-foreground/50">{lang.percentage}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-neutral-900 overflow-hidden">
                      <motion.div
                        className={`h-full rounded-full ${lang.color}`}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${lang.percentage}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-card-border text-[10px] text-foreground/40 leading-relaxed">
              Calculated based on index parameters across private and public repository codebases.
            </div>
          </motion.div>
        </div>

        {/* Featured Repository Cards */}
        <div className="mt-12 max-w-6xl mx-auto">
          <p className="text-xs uppercase tracking-wider font-bold text-foreground/45 mb-4 flex items-center">
            <BookOpen size={14} className="mr-1.5 text-teal-400" /> Repository Showcase
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {repos.map((repo, i) => (
              <motion.a
                href={`https://github.com/shovon-dey/${repo.name}`}
                target="_blank"
                rel="noopener noreferrer"
                key={repo.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="glassmorphism p-5 rounded-2xl border border-white/5 flex flex-col justify-between group hover:border-white/12 hover:bg-white/[0.03] transition-all"
              >
                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <BookOpen size={14} className="text-indigo-400" />
                    <h4 className="text-sm font-bold text-white group-hover:text-teal-400 transition-colors">
                      {repo.name}
                    </h4>
                  </div>
                  <p className="text-xs text-foreground/60 leading-relaxed mb-4">
                    {repo.desc}
                  </p>
                </div>

                <div className="flex items-center justify-between text-xs text-foreground/50 pt-2 border-t border-card-border/50">
                  <div className="flex items-center">
                    <span className={`w-2.5 h-2.5 rounded-full ${repo.langColor} mr-1.5`} />
                    <span>{repo.lang}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="flex items-center gap-0.5">
                      <Star size={12} className="text-yellow-500/80" /> {repo.stars}
                    </span>
                    <span className="flex items-center gap-0.5">
                      <GitFork size={12} className="text-indigo-400" /> {repo.forks}
                    </span>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
