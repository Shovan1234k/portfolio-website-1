"use client";

import React from "react";
import { GraduationCap, Award, Calendar, BookOpen, Layers } from "lucide-react";
import { motion } from "framer-motion";

export default function About() {
  const stats = [
    {
      label: "CGPA Score",
      value: "7.07 / 10",
      icon: Award,
      color: "text-amber-400 bg-amber-500/10 border-amber-500/20",
    },
    {
      label: "Institution",
      value: "Chandigarh University",
      icon: GraduationCap,
      color: "text-teal-400 bg-teal-500/10 border-teal-500/20",
    },
    {
      label: "Graduation Year",
      value: "Expected 2027",
      icon: Calendar,
      color: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",
    },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-background">
      {/* Decorative Blur Spot */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-80 h-80 bg-teal-600/10 rounded-full blur-3xl pointer-events-none -z-10" />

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
            About Me
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-bold font-heading"
          >
            My Journey & Background
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1.5 w-16 bg-gradient-to-r from-teal-400 to-indigo-500 rounded-full mx-auto mt-4"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Bio Description */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, type: "spring" }}
            className="lg:col-span-7 space-y-6"
          >
            <h3 className="text-2xl font-bold font-heading text-foreground/90">
              Aspiring Software Development Engineer
            </h3>
            <p className="text-foreground/75 leading-relaxed text-base sm:text-lg">
              I am a Computer Science Engineering student at Chandigarh University with strong foundations in Data Structures & Algorithms, Object-Oriented Programming, DBMS, Operating Systems, and Computer Networks. I enjoy building full-stack applications and solving real-world problems through software engineering.
            </p>
            <p className="text-foreground/60 leading-relaxed text-sm sm:text-base">
              My engineering approach centers on code readability, optimized database queries, and modular software designs. Whether designing multi-tier desktop tools with Java Swing and JDBC, or micro-services with Flask and RESTful endpoints, I strive to write performant code that scales cleanly.
            </p>

            {/* Micro details / Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="flex items-start space-x-3">
                <div className="mt-1 p-2 rounded-lg bg-teal-500/10 text-teal-400">
                  <BookOpen size={16} />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-foreground/90">Theoretical Focus</h4>
                  <p className="text-xs text-foreground/50 mt-0.5">Algorithms, OS, DBMS & Networks</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="mt-1 p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
                  <Layers size={16} />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-foreground/90">Practical Focus</h4>
                  <p className="text-xs text-foreground/50 mt-0.5">Full-stack web apps, CRUD, and REST APIs</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Stats Cards Display */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, type: "spring" }}
            className="lg:col-span-5 flex flex-col space-y-4"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                className="glassmorphism p-5 rounded-2xl border border-white/5 flex items-center space-x-4 shadow-md group hover:border-white/10 transition-all duration-300 hover:translate-x-1"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <div className={`p-3.5 rounded-xl border ${stat.color} transition-transform duration-300 group-hover:scale-105`}>
                  <stat.icon size={22} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-foreground/40 uppercase tracking-wider">{stat.label}</p>
                  <p className="text-lg sm:text-xl font-bold text-foreground/90 mt-0.5">{stat.value}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
