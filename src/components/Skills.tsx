"use client";

import React, { useState } from "react";
import { Code, Layers, Database, Terminal, BookOpen } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const skillCategories = [
  {
    id: "all",
    name: "All Skills",
    icon: Code,
  },
  {
    id: "languages",
    name: "Languages",
    icon: Code,
  },
  {
    id: "fullstack",
    name: "Full Stack",
    icon: Layers,
  },
  {
    id: "databases",
    name: "Databases",
    icon: Database,
  },
  {
    id: "tools",
    name: "Tools",
    icon: Terminal,
  },
  {
    id: "fundamentals",
    name: "Fundamentals",
    icon: BookOpen,
  },
];

const skills = [
  // Programming Languages
  { name: "Java", category: "languages", level: "Advanced", icon: "☕" },
  { name: "Python", category: "languages", level: "Advanced", icon: "🐍" },
  { name: "C++", category: "languages", level: "Intermediate", icon: "🤖" },
  { name: "SQL", category: "languages", level: "Advanced", icon: "📊" },
  { name: "JavaScript", category: "languages", level: "Intermediate", icon: "🌐" },

  // Full-Stack Development
  { name: "HTML", category: "fullstack", level: "Advanced", icon: "📄" },
  { name: "CSS", category: "fullstack", level: "Advanced", icon: "🎨" },
  { name: "Flask", category: "fullstack", level: "Advanced", icon: "🧪" },
  { name: "Spring Boot", category: "fullstack", level: "Intermediate", icon: "🍃" },
  { name: "JDBC", category: "fullstack", level: "Advanced", icon: "🔌" },
  { name: "REST APIs", category: "fullstack", level: "Advanced", icon: "⚡" },
  { name: "Swing", category: "fullstack", level: "Intermediate", icon: "🎛️" },

  // Databases
  { name: "MySQL", category: "databases", level: "Advanced", icon: "🐬" },
  { name: "SQLite", category: "databases", level: "Intermediate", icon: "💾" },

  // Tools
  { name: "Git", category: "tools", level: "Advanced", icon: "🌿" },
  { name: "GitHub", category: "tools", level: "Advanced", icon: "🐙" },
  { name: "VS Code", category: "tools", level: "Advanced", icon: "💻" },
  { name: "IntelliJ IDEA", category: "tools", level: "Advanced", icon: "💡" },
  { name: "Postman", category: "tools", level: "Advanced", icon: "🚀" },

  // CS Fundamentals
  { name: "DSA", category: "fundamentals", level: "Advanced", icon: "🧠" },
  { name: "OOP", category: "fundamentals", level: "Advanced", icon: "🧱" },
  { name: "DBMS", category: "fundamentals", level: "Advanced", icon: "🗄️" },
  { name: "Operating Systems", category: "fundamentals", level: "Intermediate", icon: "⚙️" },
  { name: "Computer Networks", category: "fundamentals", level: "Intermediate", icon: "🔌" },
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredSkills = activeCategory === "all"
    ? skills
    : skills.filter((skill) => skill.category === activeCategory);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 100 } },
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-background/50">
      {/* Background Gradient */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-indigo-600/5 rounded-full blur-3xl pointer-events-none -z-10" />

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
            Capabilities
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-bold font-heading"
          >
            Technical Skillset
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1.5 w-16 bg-gradient-to-r from-teal-400 to-indigo-500 rounded-full mx-auto mt-4"
          />
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 max-w-4xl mx-auto">
          {skillCategories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <motion.button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`relative flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all border ${
                  isActive
                    ? "text-white border-transparent bg-gradient-to-r from-teal-500 to-indigo-600 shadow-[0_4px_15px_rgba(79,70,229,0.35)]"
                    : "text-foreground/70 border-white/5 glassmorphism hover:bg-white/5 hover:text-foreground"
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <cat.icon size={16} className={isActive ? "text-white" : "text-teal-400"} />
                {cat.name}
              </motion.button>
            );
          })}
        </div>

        {/* Skill Card Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
              <motion.div
                key={skill.name}
                layout
                variants={itemVariants}
                initial="hidden"
                animate="show"
                exit={{ opacity: 0, scale: 0.9, y: 10 }}
                transition={{ type: "spring", stiffness: 120, damping: 20 }}
                className="glassmorphism p-5 rounded-2xl border border-white/5 flex flex-col justify-between shadow-sm group hover:border-white/10 hover:shadow-md hover:bg-white/[0.04] transition-all duration-300 transform hover:-translate-y-0.5"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl" role="img" aria-label={skill.name}>
                    {skill.icon}
                  </span>
                  <span
                    className={`text-[9px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full border ${
                      skill.level === "Advanced"
                        ? "text-teal-400 border-teal-500/20 bg-teal-500/5"
                        : "text-indigo-400 border-indigo-500/20 bg-indigo-500/5"
                    }`}
                  >
                    {skill.level}
                  </span>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-foreground/90 transition-colors group-hover:text-white">
                    {skill.name}
                  </h3>
                  <p className="text-[10px] text-foreground/45 uppercase mt-1">
                    {skill.category}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
