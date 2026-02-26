import React from "react";
import { motion } from "framer-motion";
import GlassCard from "../components/GlassCard";
import { Github, ExternalLink, Code } from "lucide-react";

const projects = [
  {
    title: "Heavy Metals Pollution Indices Web App",
    tech: ["MERN", "TailwindCSS", "Vite"],
    description: "Scientific platform computing pollution indices (HPI, MPI, CF, PLI), dashboards, authentication, MongoDB storage.",
    github: "https://github.com/AyushRanjan",
    demo: "#",
    icon: <Activity className="text-white" />
  },
  {
    title: "AICTE Server Log Monitoring System",
    tech: ["HTML", "TailwindCSS", "JS", "PHP", "MySQL"],
    description: "Real-time log monitoring, role-based access, alerts, analytics dashboards.",
    github: "https://github.com/AyushRanjan",
    demo: "#",
    icon: <ShieldCheck className="text-white" />
  },
  {
    title: "Community Impact Tracker",
    tech: ["HTML", "JavaScript", "REST API"],
    description: "Platform tracking community initiatives, dashboards, statistics, submission system.",
    github: "https://github.com/AyushRanjan",
    demo: "#",
    icon: <Activity className="text-white" />
  },
  {
    title: "Bank Fraud Detection System",
    tech: ["Java Swing", "C++"],
    description: "Fraud detection platform with risk classification and secure account monitoring.",
    github: "https://github.com/AyushRanjan",
    demo: "#",
    icon: <ShieldCheck className="text-white" />
  }
];

import { Activity, ShieldCheck } from "lucide-react";

const Projects = () => {
  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black mb-4"
          >
            Featured <span className="gradient-text">Projects</span>
          </motion.h2>
          <div className="w-20 h-1.5 bg-primary rounded-full" />
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <GlassCard className="p-0 overflow-hidden group h-full flex flex-col">
                <div className="h-48 bg-linear-to-br from-primary/20 via-secondary/20 to-accent/20 relative group-hover:scale-105 transition-transform duration-500 overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="p-4 rounded-full bg-white/10 backdrop-blur-md">
                      {project.icon}
                    </div>
                  </div>
                  <div className="absolute top-4 right-4 flex gap-2">
                    {project.tech.map((t, i) => (
                      <span key={i} className="px-2 py-0.5 rounded-md bg-white/10 backdrop-blur-md text-[10px] font-bold text-white uppercase tracking-wider border border-white/10">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="p-8 flex flex-col flex-grow">
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">{project.title}</h3>
                  <p className="text-foreground/60 mb-6 flex-grow">{project.description}</p>
                  
                  <div className="flex gap-4">
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-bold text-foreground/80 hover:text-primary transition-colors">
                      <Github size={18} /> Github
                    </a>
                    <a href={project.demo} className="flex items-center gap-2 text-sm font-bold text-foreground/80 hover:text-primary transition-colors">
                      <ExternalLink size={18} /> Live Demo
                    </a>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
