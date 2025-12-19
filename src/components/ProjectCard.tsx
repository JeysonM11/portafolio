"use client";

import { Project } from "@/types";
import { motion } from "framer-motion";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="group bg-zinc-900/50 backdrop-blur border border-zinc-800 rounded-xl overflow-hidden hover:border-cyan-500/50 transition-all duration-300"
    >
      <div className="h-48 bg-gradient-to-br from-cyan-600/20 via-cyan-500/10 to-transparent flex items-center justify-center p-6">
        <h3 className="text-2xl font-bold text-white text-center">{project.title}</h3>
      </div>
      
      <div className="p-6 space-y-4">
        <p className="text-zinc-400 text-sm leading-relaxed">
          {project.description}
        </p>
        
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="bg-zinc-800 text-zinc-300 px-3 py-1 rounded-full text-xs font-medium"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex gap-4 pt-2">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-zinc-400 hover:text-white transition-colors"
            >
              GitHub →
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-cyan-400 hover:text-cyan-300 transition-colors font-medium"
            >
              Ver Proyecto →
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
