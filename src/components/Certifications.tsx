"use client";

import React from "react";
import { Award, CheckCircle2, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

interface Certification {
  title: string;
  issuer: string;
  badgeInitials: string;
  badgeBg: string;
  badgeBorder: string;
  badgeTextColor: string;
  competencies: string[];
  credentialUrl?: string;
}

export default function Certifications() {
  const certifications: Certification[] = [
    {
      title: "IBM Full Stack Software Developer",
      issuer: "IBM (via Coursera)",
      badgeInitials: "IBM",
      badgeBg: "bg-blue-600/10",
      badgeBorder: "border-blue-500/20",
      badgeTextColor: "text-blue-400",
      competencies: [
        "Cloud Application Development (Node.js/React)",
        "Docker & Kubernetes Containerization",
        "Microservices & Serverless Architecture",
        "CI/CD Pipelines & DevOps Fundamentals"
      ],
      credentialUrl: "https://www.coursera.org/verify/professional-cert/IBM-FULL-STACK-DEV" // placeholder
    },
    {
      title: "Google IT Automation with Python",
      issuer: "Google (via Coursera)",
      badgeInitials: "G",
      badgeBg: "bg-red-500/10",
      badgeBorder: "border-red-500/20",
      badgeTextColor: "text-red-400",
      competencies: [
        "Automating Systems Tasks with Python",
        "Git & GitHub version control workflows",
        "Troubleshooting & Debugging Complex Codebases",
        "Configuration Management & Cloud Systems"
      ],
      credentialUrl: "https://www.coursera.org/verify/professional-cert/GOOGLE-PYTHON-AUTOMATION" // placeholder
    },
    {
      title: "Meta Back-End Developer",
      issuer: "Meta (via Coursera)",
      badgeInitials: "Meta",
      badgeBg: "bg-sky-500/10",
      badgeBorder: "border-sky-500/20",
      badgeTextColor: "text-sky-400",
      competencies: [
        "Python Backend Programming & Django Framework",
        "Relational Databases & SQL queries",
        "Developing secure RESTful APIs",
        "System Architecture & Backend testing"
      ],
      credentialUrl: "https://www.coursera.org/verify/professional-cert/META-BACKEND-DEVELOPER" // placeholder
    },
    {
      title: "Meta Front-End Developer",
      issuer: "Meta (via Coursera)",
      badgeInitials: "Meta",
      badgeBg: "bg-violet-600/10",
      badgeBorder: "border-violet-500/20",
      badgeTextColor: "text-violet-400",
      competencies: [
        "Responsive HTML5, CSS3, & Modern UI Layouts",
        "Advanced React development & state management",
        "Frontend engineering, validation, & DOM APIs",
        "UX/UI design principles & design systems"
      ],
      credentialUrl: "https://www.coursera.org/verify/professional-cert/META-FRONTEND-DEVELOPER" // placeholder
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    show: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 80, damping: 15 },
    },
  };

  return (
    <section id="certifications" className="py-24 relative overflow-hidden bg-background">
      {/* Background radial glow */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none -z-10" />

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
            Credentials
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-bold font-heading"
          >
            Certifications
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1.5 w-16 bg-gradient-to-r from-teal-400 to-indigo-500 rounded-full mx-auto mt-4"
          />
        </div>

        {/* Certifications Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto"
        >
          {certifications.map((cert) => (
            <motion.div
              key={cert.title}
              variants={itemVariants}
              className="glassmorphism p-6 sm:p-8 rounded-3xl border border-white/5 flex flex-col justify-between shadow-md group hover:border-white/10 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <div>
                {/* Issuer Header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-3.5">
                    {/* Visual Badge representational icon */}
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold border font-heading ${cert.badgeBg} ${cert.badgeBorder} ${cert.badgeTextColor} text-sm`}>
                      {cert.badgeInitials}
                    </div>
                    <div>
                      <h4 className="text-xs text-foreground/45 uppercase tracking-wider font-semibold">{cert.issuer}</h4>
                      <h3 className="text-lg sm:text-xl font-bold text-white mt-0.5 group-hover:text-teal-400 transition-colors">
                        {cert.title}
                      </h3>
                    </div>
                  </div>
                </div>

                {/* Core Competencies Gained */}
                <div className="space-y-2.5 mt-4">
                  <p className="text-[10px] text-foreground/35 uppercase tracking-wider font-bold">Acquired Competencies</p>
                  {cert.competencies.map((comp) => (
                    <div key={comp} className="flex items-start text-xs text-foreground/70 leading-relaxed">
                      <CheckCircle2 size={13} className="text-teal-400 mr-2 mt-0.5 shrink-0" />
                      <span>{comp}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* View Verification Link */}
              <div className="mt-8 pt-4 border-t border-card-border/60 flex items-center justify-between">
                <span className="inline-flex items-center text-xs text-foreground/45">
                  <Award size={14} className="mr-1 text-teal-500" /> Professional Certification
                </span>

                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-xs font-bold text-indigo-400 hover:text-indigo-300 transition-colors"
                  >
                    Verify Credential
                    <ArrowUpRight size={14} className="ml-1" />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
