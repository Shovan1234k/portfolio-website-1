"use client";

import React from "react";
import { GraduationCap, Calendar, MapPin, Award } from "lucide-react";
import { motion } from "framer-motion";

export default function Education() {
  const educationTimeline = [
    {
      institution: "Chandigarh University",
      degree: "Bachelor of Engineering (B.E.)",
      major: "Computer Science & Engineering",
      duration: "2023 – 2027",
      location: "Mohali, Punjab, India",
      stats: [
        { label: "Current Grade", value: "CGPA: 7.07/10", icon: Award },
        { label: "Status", value: "Expected Graduation: 2027", icon: Calendar }
      ],
      description: "Acquiring strong foundations in key computer science disciplines: Data Structures & Algorithms, Object-Oriented Programming (OOP), Database Management Systems (DBMS), Operating Systems, and Computer Networks. Actively building hands-on projects, participating in coding challenges, and expanding full-stack development skills."
    }
  ];

  return (
    <section id="education" className="py-24 relative overflow-hidden bg-background/50">
      {/* Decorative background glow */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none -z-10" />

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
            Academic
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-bold font-heading"
          >
            Education Timeline
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1.5 w-16 bg-gradient-to-r from-teal-400 to-indigo-500 rounded-full mx-auto mt-4"
          />
        </div>

        {/* Timeline Layout */}
        <div className="max-w-3xl mx-auto relative pl-6 sm:pl-8 border-l border-card-border/80 space-y-12">
          {educationTimeline.map((item) => (
            <motion.div
              key={item.institution}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, type: "spring" }}
              className="relative"
            >
              {/* Glowing timeline dot node */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-6 h-6 rounded-full bg-background border-2 border-teal-400 flex items-center justify-center shadow-lg shadow-teal-500/20">
                <GraduationCap size={12} className="text-teal-400" />
              </div>

              {/* Card Container */}
              <div className="glassmorphism rounded-3xl border border-white/5 p-6 sm:p-8 hover:border-white/10 hover:shadow-lg transition-all duration-300">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold font-heading text-white">
                      {item.institution}
                    </h3>
                    <p className="text-sm sm:text-base font-semibold text-teal-400 mt-1">
                      {item.degree} — <span className="text-foreground/85 font-medium">{item.major}</span>
                    </p>
                  </div>
                  <span className="inline-flex items-center text-xs font-semibold px-3.5 py-1.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 w-fit h-fit self-start sm:self-center">
                    <Calendar size={12} className="mr-1.5" />
                    {item.duration}
                  </span>
                </div>

                <div className="flex items-center text-xs text-foreground/50 mb-6 space-x-1">
                  <MapPin size={12} />
                  <span>{item.location}</span>
                </div>

                <p className="text-sm text-foreground/70 leading-relaxed mb-6">
                  {item.description}
                </p>

                {/* Score Indicators */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-card-border">
                  {item.stats.map((stat) => (
                    <div key={stat.label} className="flex items-center space-x-3">
                      <div className="p-2.5 rounded-xl bg-teal-500/10 text-teal-400 border border-teal-500/20">
                        <stat.icon size={16} />
                      </div>
                      <div>
                        <p className="text-[10px] text-foreground/40 uppercase tracking-wider font-semibold">{stat.label}</p>
                        <p className="text-sm font-bold text-foreground/90 mt-0.5">{stat.value}</p>
                      </div>
                    </div>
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
