"use client";

import React from "react";
import { ArrowRight, Download, Mail, Terminal, Code, Cpu, Database } from "lucide-react";
import { motion } from "framer-motion";

const techBadges = [
  { name: "Java", icon: Cpu, color: "from-orange-500 to-red-600" },
  { name: "Python", icon: Code, color: "from-blue-500 to-yellow-500" },
  { name: "MySQL", icon: Database, color: "from-cyan-600 to-blue-700" },
  { name: "Flask", icon: Terminal, color: "from-emerald-400 to-teal-600" },
  { name: "Spring Boot", icon: Cpu, color: "from-green-500 to-emerald-700" },
  { name: "JavaScript", icon: Code, color: "from-yellow-400 to-orange-500" },
  { name: "HTML", icon: Code, color: "from-orange-600 to-red-500" },
  { name: "CSS", icon: Code, color: "from-blue-600 to-indigo-500" },
  { name: "Git", icon: Terminal, color: "from-red-500 to-orange-600" },
  { name: "GitHub", icon: Terminal, color: "from-neutral-700 to-neutral-900" },
  { name: "REST APIs", icon: Cpu, color: "from-teal-500 to-indigo-500" },
];

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <section
      id="home"
      className="min-h-screen relative flex items-center justify-center pt-24 pb-16 overflow-hidden bg-grid-pattern"
    >
      {/* Dynamic background glow spots */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl animate-pulse-slow -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl animate-pulse-slow -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Content */}
          <motion.div
            className="lg:col-span-7 flex flex-col justify-center text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants} className="inline-flex items-center space-x-2 glassmorphism px-3.5 py-1.5 rounded-full border border-teal-500/30 text-teal-400 text-sm font-medium w-fit mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
              </span>
              <span>Available for SDE Internships & Roles</span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold font-heading tracking-tight leading-none"
            >
              Hi, I&apos;m{" "}
              <span className="text-gradient-teal-indigo relative">
                Shovon Dey
              </span>
            </motion.h1>

            <motion.h2
              variants={itemVariants}
              className="text-xl sm:text-2xl md:text-3xl font-medium mt-4 text-foreground/85"
            >
              Software Development Engineer | Full-Stack Developer
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className="mt-6 text-base sm:text-lg text-foreground/60 max-w-xl leading-relaxed"
            >
              Building scalable web applications, REST APIs, and software solutions with Java, Python, and modern technologies.
            </motion.p>

            {/* Call To Actions */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-wrap gap-4 items-center"
            >
              <a
                href="#projects"
                className="group inline-flex items-center justify-center px-6 py-3.5 rounded-xl text-base font-semibold text-white bg-gradient-to-r from-teal-500 to-indigo-600 hover:from-teal-400 hover:to-indigo-500 shadow-[0_4px_20px_0_rgba(13,148,136,0.3)] hover:shadow-[0_4px_25px_0_rgba(79,70,229,0.4)] transition-all duration-300 transform hover:-translate-y-0.5"
              >
                View Projects
                <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl text-base font-semibold text-foreground glassmorphism border border-card-border hover:bg-white/5 transition-all duration-300 transform hover:-translate-y-0.5"
              >
                Contact Me
                <Mail size={18} className="ml-2" />
              </a>

              <a
                href="/resume.pdf" // Placeholder path, can be replaced by real file later
                download="Shovon_Dey_Resume.pdf"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl text-base font-semibold text-foreground/80 hover:text-foreground glassmorphism border border-card-border hover:bg-white/5 transition-all duration-300 transform hover:-translate-y-0.5"
              >
                Resume
                <Download size={18} className="ml-2" />
              </a>
            </motion.div>

            {/* Badges Grid */}
            <motion.div variants={itemVariants} className="mt-12">
              <p className="text-xs uppercase tracking-wider font-semibold text-foreground/40 mb-4">Tech Stack Highlights</p>
              <div className="flex flex-wrap gap-2.5 max-w-2xl">
                {techBadges.map((tech) => (
                  <span
                    key={tech.name}
                    className="inline-flex items-center px-3 py-1.5 rounded-xl text-xs font-semibold glassmorphism border border-white/5 shadow-sm text-foreground/80 hover:text-foreground hover:border-white/20 transition-all duration-300 hover:scale-105"
                  >
                    <tech.icon size={13} className="mr-1.5 text-teal-400" />
                    {tech.name}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Interactive Hero Graphic */}
          <motion.div
            className="lg:col-span-5 flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, type: "spring", stiffness: 50 }}
          >
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96">
              {/* Spinning glow ring */}
              <div className="absolute inset-0 bg-gradient-to-r from-teal-500/20 to-indigo-600/20 rounded-full blur-xl animate-pulse-slow" />
              <div className="absolute -inset-4 border border-dashed border-teal-500/30 rounded-full animate-spin-slow pointer-events-none" />
              <div className="absolute -inset-10 border border-dotted border-indigo-500/20 rounded-full animate-spin-slow [animation-direction:reverse] pointer-events-none" />

              {/* Developer Mockup Graphic */}
              <div className="absolute inset-0 glassmorphism rounded-3xl border border-white/10 overflow-hidden flex flex-col shadow-2xl p-6 select-none animate-float">
                {/* Header bar */}
                <div className="flex items-center justify-between pb-4 border-b border-card-border">
                  <div className="flex space-x-1.5">
                    <span className="w-3 h-3 rounded-full bg-red-500/80" />
                    <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <span className="w-3 h-3 rounded-full bg-green-500/80" />
                  </div>
                  <span className="text-xs text-foreground/40 font-mono">shovon-dey.tsx</span>
                </div>

                {/* Editor Content */}
                <div className="flex-1 font-mono text-xs sm:text-sm pt-4 space-y-2.5 overflow-hidden text-foreground/70">
                  <p className="text-indigo-400">
                    const <span className="text-teal-400">developer</span> = &#123;
                  </p>
                  <p className="pl-4">
                    name: <span className="text-amber-500">&quot;Shovon Dey&quot;</span>,
                  </p>
                  <p className="pl-4">
                    role: <span className="text-amber-500">&quot;Software Engineer&quot;</span>,
                  </p>
                  <p className="pl-4 text-emerald-400">
                    skills: <span className="text-foreground">[</span>
                  </p>
                  <p className="pl-8 text-amber-500">
                    &quot;Java&quot;, &quot;Python&quot;, &quot;SQL&quot;,
                  </p>
                  <p className="pl-8 text-amber-500">
                    &quot;Spring Boot&quot;, &quot;Flask&quot;, &quot;APIs&quot;
                  </p>
                  <p className="pl-4 text-emerald-400">
                    <span className="text-foreground">]</span>,
                  </p>
                  <p className="pl-4">
                    cgpa: <span className="text-teal-400">6.98</span>,
                  </p>
                  <p className="pl-4">
                    gradYear: <span className="text-teal-400">2027</span>
                  </p>
                  <p className="text-indigo-400">&#125;;</p>

                  <div className="pt-2 border-t border-card-border/50 text-[10px] sm:text-xs text-foreground/45 flex items-center justify-between">
                    <span>CU - Chandigarh University</span>
                    <span className="text-teal-400 font-bold">Line 15, Col 1</span>
                  </div>
                </div>
              </div>

              {/* Float floating details */}
              <div className="absolute -bottom-4 -left-4 glassmorphism border border-white/10 px-4 py-2.5 rounded-2xl shadow-xl flex items-center space-x-2 animate-float-delayed">
                <div className="w-8 h-8 rounded-full bg-teal-500/20 flex items-center justify-center">
                  <Terminal size={14} className="text-teal-400" />
                </div>
                <div>
                  <p className="text-[10px] text-foreground/50 leading-none">Status</p>
                  <p className="text-xs font-semibold text-foreground/90 mt-0.5">Always Coding</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
