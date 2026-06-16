"use client";

import React from "react";
import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";
import { motion } from "framer-motion";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative border-t border-card-border bg-background/50 backdrop-blur-md py-12 overflow-hidden">
      {/* Decorative gradient blur */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <span className="text-xl font-bold font-heading bg-gradient-to-r from-teal-400 to-indigo-500 bg-clip-text text-transparent">
              Shovon Dey
            </span>
            <p className="mt-2 text-sm text-foreground/60 max-w-xs">
              Computer Science student & Aspiring Software Development Engineer.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex space-x-4">
            <motion.a
              href="https://github.com/shovon-dey" // replace or placeholder
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full glassmorphism text-foreground/70 hover:text-foreground border border-white/10 hover:bg-white/10 transition-colors"
              whileHover={{ y: -3, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label="GitHub Profile"
            >
              <Github size={20} />
            </motion.a>
            <motion.a
              href="https://linkedin.com/in/shovondey" // replace or placeholder
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full glassmorphism text-foreground/70 hover:text-foreground border border-white/10 hover:bg-white/10 transition-colors"
              whileHover={{ y: -3, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label="LinkedIn Profile"
            >
              <Linkedin size={20} />
            </motion.a>
            <motion.a
              href="mailto:shovondey.cu@gmail.com" // replace or placeholder
              className="p-3 rounded-full glassmorphism text-foreground/70 hover:text-foreground border border-white/10 hover:bg-white/10 transition-colors"
              whileHover={{ y: -3, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Email Shovon"
            >
              <Mail size={20} />
            </motion.a>
          </div>
        </div>

        <hr className="my-8 border-card-border" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-foreground/50">
          <p>© {new Date().getFullYear()} Shovon Dey. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <p>Designed & Developed with Next.js 14</p>
            <motion.button
              onClick={scrollToTop}
              className="p-2.5 rounded-full glassmorphism hover:bg-indigo-600/20 text-foreground border border-white/10 transition-all"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              title="Back to Top"
              aria-label="Scroll back to top"
            >
              <ArrowUp size={16} />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
}
