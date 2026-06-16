"use client";

import React, { useState } from "react";
import { Github, ExternalLink, CheckCircle, Info, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Project {
  title: string;
  description: string;
  tech: string[];
  features: string[];
  githubUrl: string;
  liveUrl?: string;
  visualMockup: React.ReactNode;
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      title: "Restaurant Table Booking System",
      description: "Built a full-stack desktop application for restaurant reservations with a Java Swing frontend and MySQL database. Implemented secure authentication, real-time booking, and administrative features.",
      tech: ["Java", "Swing", "MySQL", "JDBC", "MVC"],
      features: [
        "User Authentication & Role Management",
        "Table Reservation Management & CRUD",
        "Real-Time Table Availability Tracking",
        "Admin Dashboard for seating optimization",
        "Robust MVC structural design"
      ],
      githubUrl: "https://github.com/shovon-dey/restaurant-booking",
      visualMockup: (
        <div className="w-full h-full bg-neutral-900 flex flex-col p-4 font-mono text-[10px] text-neutral-300 relative overflow-hidden select-none">
          <div className="flex items-center justify-between border-b border-neutral-800 pb-2 mb-2">
            <span className="font-bold text-teal-400">🍽️ RestaurantAdmin v1.0</span>
            <span className="px-2 py-0.5 rounded bg-teal-500/10 text-teal-400 border border-teal-500/20">Active Session</span>
          </div>
          <div className="grid grid-cols-3 gap-2 mb-2">
            <div className="p-2 bg-neutral-850 rounded border border-neutral-800 flex flex-col">
              <span className="text-[8px] text-neutral-500">TOTAL TABLES</span>
              <span className="text-sm font-bold text-white mt-1">24</span>
            </div>
            <div className="p-2 bg-neutral-850 rounded border border-neutral-800 flex flex-col">
              <span className="text-[8px] text-neutral-500">BOOKED TODAY</span>
              <span className="text-sm font-bold text-teal-400 mt-1">18</span>
            </div>
            <div className="p-2 bg-neutral-850 rounded border border-neutral-800 flex flex-col">
              <span className="text-[8px] text-neutral-500">REVENUE (EST)</span>
              <span className="text-sm font-bold text-indigo-400 mt-1">$1.2K</span>
            </div>
          </div>
          <div className="flex-1 bg-neutral-950 border border-neutral-800 rounded p-2 overflow-hidden">
            <span className="text-[8px] text-neutral-500 mb-1.5 block">UPCOMING RESERVATIONS</span>
            <div className="space-y-1">
              <div className="flex justify-between text-[9px] bg-neutral-900 p-1 rounded">
                <span className="text-white">T-4 (4 Pax)</span>
                <span className="text-yellow-400 font-semibold">19:30</span>
                <span className="text-emerald-400">Confirmed</span>
              </div>
              <div className="flex justify-between text-[9px] bg-neutral-900 p-1 rounded">
                <span className="text-white">T-12 (2 Pax)</span>
                <span className="text-yellow-400 font-semibold">20:00</span>
                <span className="text-emerald-400">Confirmed</span>
              </div>
              <div className="flex justify-between text-[9px] bg-neutral-900 p-1 rounded">
                <span className="text-white">T-2 (6 Pax)</span>
                <span className="text-yellow-400 font-semibold">20:30</span>
                <span className="text-amber-400">Pending</span>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Weather Forecast Application",
      description: "Developed a responsive weather forecasting platform utilizing Python Flask backend and OpenWeatherMap APIs, featuring location searching, 5-day forecasts, and server-side caching to reduce external API overhead.",
      tech: ["Python", "Flask", "OpenWeatherMap API", "JavaScript", "HTML/CSS"],
      features: [
        "Real-Time Weather Metrics",
        "5-Day Extended Weather Forecast",
        "Interactive Location Search",
        "Dynamic UI updates based on weather condition",
        "Server-Side Caching for optimized API queries"
      ],
      githubUrl: "https://github.com/Shovan1234k/Weather-Web-Appilcation.git",
      liveUrl: "https://weather-web-appilcation-pnks.vercel.app/",
      visualMockup: (
        <div className="w-full h-full bg-slate-900 flex flex-col p-4 text-slate-100 relative overflow-hidden select-none">
          <div className="flex justify-between items-center mb-4">
            <span className="text-xs font-bold font-heading">🌤️ WeatherSky</span>
            <span className="text-[9px] bg-white/10 px-2 py-0.5 rounded-full">New York, US</span>
          </div>
          <div className="flex items-center justify-between mb-4">
            <div>
              <span className="text-3xl font-extrabold font-heading text-white">72°F</span>
              <span className="text-[10px] text-slate-400 block mt-0.5">Partly Cloudy</span>
            </div>
            <div className="w-12 h-12 rounded-full bg-yellow-400/20 flex items-center justify-center border border-yellow-400/30 animate-pulse-slow">
              <span className="text-xl">☀️</span>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-1.5 mt-auto">
            {["Wed", "Thu", "Fri", "Sat"].map((day, idx) => (
              <div key={day} className="bg-slate-800/60 border border-slate-700/30 p-1.5 rounded-lg text-center flex flex-col items-center">
                <span className="text-[8px] text-slate-400">{day}</span>
                <span className="text-[10px] my-0.5">{idx % 2 === 0 ? "⛅" : "🌧️"}</span>
                <span className="text-[9px] font-semibold">{70 - idx * 2}°</span>
              </div>
            ))}
          </div>
        </div>
      )
    },
    {
      title: "E-Commerce Product Portal",
      description: "Built a complete web portal for product management using Flask and MySQL, facilitating roles-based authentication, product search/filters, cart mechanics, and structured order processing.",
      tech: ["Python", "Flask", "MySQL", "Bootstrap", "REST APIs"],
      features: [
        "Product CRUD Operation & Database indexing",
        "Interactive Cart Management",
        "Structured Order Processing checkout",
        "Role-Based Access Control (Admin/Customer)",
        "Database-backed Pagination & Search filters"
      ],
      githubUrl: "https://github.com/shovon-dey/ecommerce-portal",
      visualMockup: (
        <div className="w-full h-full bg-zinc-900 flex flex-col p-4 text-zinc-300 relative overflow-hidden select-none">
          <div className="flex justify-between items-center border-b border-zinc-800 pb-2 mb-2">
            <span className="text-xs font-bold text-white font-heading">🛒 ShopBox Admin</span>
            <span className="text-[9px] text-indigo-400 font-mono">24 Orders pending</span>
          </div>
          <div className="grid grid-cols-2 gap-2 flex-1">
            <div className="bg-zinc-950 border border-zinc-800 rounded p-2 flex flex-col justify-between">
              <div>
                <div className="w-8 h-8 rounded bg-zinc-800 flex items-center justify-center text-xs">📦</div>
                <h4 className="text-[9px] font-bold text-white mt-1">Smart Keyboard</h4>
                <p className="text-[8px] text-zinc-500 mt-0.5">$89.99</p>
              </div>
              <span className="text-[8px] text-emerald-400 bg-emerald-500/10 px-1 py-0.5 rounded border border-emerald-500/20 w-fit">In Stock</span>
            </div>
            <div className="bg-zinc-950 border border-zinc-800 rounded p-2 flex flex-col justify-between">
              <div>
                <div className="w-8 h-8 rounded bg-zinc-800 flex items-center justify-center text-xs">🖱️</div>
                <h4 className="text-[9px] font-bold text-white mt-1">Ergonomic Mouse</h4>
                <p className="text-[8px] text-zinc-500 mt-0.5">$49.99</p>
              </div>
              <span className="text-[8px] text-amber-400 bg-amber-500/10 px-1 py-0.5 rounded border border-amber-500/20 w-fit">Low Stock (3)</span>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Student Result Management System",
      description: "Designed a web-based result storage and grading platform using Java Servlets, JSP, and MySQL database, featuring secure session control and user-level grading portals.",
      tech: ["Java", "Servlets", "JSP", "MySQL", "Tomcat"],
      features: [
        "Comprehensive Student Records Management",
        "Grade Card and Result Generation",
        "Role-Based Portals (Admin, Teacher, Student)",
        "Secure User Session Management"
      ],
      githubUrl: "https://github.com/shovon-dey/student-result-system",
      visualMockup: (
        <div className="w-full h-full bg-slate-950 flex flex-col p-4 text-slate-300 relative overflow-hidden select-none">
          <div className="flex justify-between items-center border-b border-slate-800 pb-2 mb-3">
            <span className="text-[10px] font-bold text-white">🎓 ResultPortal v2</span>
            <span className="text-[8px] bg-slate-800 px-2 py-0.5 rounded text-slate-400">Class 10A</span>
          </div>
          <div className="space-y-1.5 flex-1">
            <div className="bg-slate-900 border border-slate-800/80 p-1.5 rounded flex items-center justify-between text-[9px]">
              <span className="text-white font-medium">Shovon Dey</span>
              <span className="text-slate-400">CSE</span>
              <span className="font-semibold text-emerald-400">A+ (92%)</span>
            </div>
            <div className="bg-slate-900 border border-slate-800/80 p-1.5 rounded flex items-center justify-between text-[9px]">
              <span className="text-white font-medium">Amrit Singh</span>
              <span className="text-slate-400">CSE</span>
              <span className="font-semibold text-emerald-400">A (85%)</span>
            </div>
            <div className="bg-slate-900 border border-slate-800/80 p-1.5 rounded flex items-center justify-between text-[9px]">
              <span className="text-white font-medium">Riya Sharma</span>
              <span className="text-slate-400">ECE</span>
              <span className="font-semibold text-blue-400">B+ (78%)</span>
            </div>
          </div>
        </div>
      )
    }
  ];

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-background">
      {/* Decorative Blur Spot */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none -z-10" />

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
            Portfolio
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-bold font-heading"
          >
            Featured Projects
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1.5 w-16 bg-gradient-to-r from-teal-400 to-indigo-500 rounded-full mx-auto mt-4"
          />
        </div>

        {/* Project Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glassmorphism rounded-3xl border border-white/5 overflow-hidden flex flex-col group hover:border-white/15 hover:shadow-xl transition-all duration-300"
            >
              {/* Interactive Visual Mockup */}
              <div className="h-48 border-b border-card-border overflow-hidden relative bg-black flex items-center justify-center p-0.5">
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10" />
                <div className="w-full h-full transform group-hover:scale-[1.02] transition-transform duration-500">
                  {project.visualMockup}
                </div>
              </div>

              {/* Text details */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold font-heading text-white mb-2">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-foreground/60 leading-relaxed mb-4">
                    {project.description.slice(0, 140)}...
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tech.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-semibold px-2 py-0.5 rounded-md glassmorphism border border-white/5 text-foreground/75"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 mt-auto pt-4 border-t border-card-border">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center text-xs font-bold text-teal-400 hover:text-teal-300 transition-colors"
                  >
                    <Info size={14} className="mr-1.5" />
                    Full Features
                  </button>

                  <div className="flex items-center gap-3">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-xl glassmorphism border border-white/5 hover:border-white/20 hover:bg-white/5 text-foreground/70 hover:text-foreground transition-all"
                      title="GitHub Repository"
                    >
                      <Github size={16} />
                    </a>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-xl bg-gradient-to-r from-teal-500 to-indigo-600 hover:from-teal-400 hover:to-indigo-500 text-white shadow-md hover:shadow-lg transition-all"
                        title="Live Demo"
                      >
                        <ExternalLink size={16} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Details Modal Popout */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="glassmorphism w-full max-w-xl rounded-3xl border border-white/10 bg-neutral-950 p-6 relative overflow-hidden shadow-2xl"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 rounded-full glassmorphism text-foreground/60 hover:text-foreground hover:bg-white/10 border border-white/5 transition-all"
              >
                <X size={16} />
              </button>

              <h3 className="text-2xl font-bold font-heading text-white pr-8 mb-4">
                {selectedProject.title}
              </h3>

              <div className="h-40 rounded-xl overflow-hidden mb-6 border border-card-border">
                {selectedProject.visualMockup}
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-semibold text-foreground/40 mb-1.5">Description</h4>
                  <p className="text-sm text-foreground/75 leading-relaxed">
                    {selectedProject.description}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs uppercase tracking-wider font-semibold text-foreground/40 mb-2">Key Features</h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedProject.features.map((feature) => (
                      <li key={feature} className="flex items-start text-xs text-foreground/70">
                        <CheckCircle size={14} className="text-teal-400 mr-2 mt-0.5 shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs uppercase tracking-wider font-semibold text-foreground/40 mb-2">Tech Stack Used</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.tech.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-white/5 border border-white/5 text-foreground/70"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 mt-8 pt-4 border-t border-card-border">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-4 py-2 rounded-xl text-xs font-semibold text-foreground glassmorphism border border-card-border hover:bg-white/5 transition-all duration-300"
                >
                  <Github size={14} className="mr-1.5" />
                  Codebase
                </a>
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-4 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-teal-500 to-indigo-600 hover:from-teal-400 hover:to-indigo-500 transition-all duration-300"
                  >
                    <ExternalLink size={14} className="mr-1.5" />
                    Live Preview
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
