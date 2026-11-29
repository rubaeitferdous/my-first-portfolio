"use client";

import { useState } from "react";
import Image from "next/image";
import { 
  Sparkles, 
  ArrowUpRight, 
  BookOpen
} from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import { ProjectItem } from "@/types/portfolio";
import ProjectModal from "./ProjectModal";

interface ProjectsProps {
  projects: ProjectItem[];
}

export default function Projects({ projects }: ProjectsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];

  const filteredProjects = selectedCategory === "All"
    ? projects
    : projects.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="py-20 md:py-28 relative border-t border-white/[0.06] bg-[#07090e]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-indigo-400 mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>04 / FEATURED WORK (PDF SLIDE 6 &amp; 7)</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Production Projects That{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-violet-400 to-emerald-400">
                Command Attention
              </span>
            </h2>
            <p className="mt-3 text-base text-slate-300">
              No generic tutorial clones. Every project features real-world data, full-stack architecture, defensive code, and one signature standout feature.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 bg-white/[0.03] p-1.5 rounded-xl border border-white/[0.08] backdrop-blur-sm self-start md:self-end">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  selectedCategory === cat
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="glass-card rounded-2xl overflow-hidden border border-white/[0.08] hover:border-indigo-500/40 transition-all duration-300 flex flex-col group shadow-xl shadow-black/40"
            >
              
              {/* Project Preview Image / Visual with interactive overlay */}
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-900 border-b border-white/[0.06]">
                <Image
                  src={project.thumbnail}
                  alt={project.title}
                  width={800}
                  height={500}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
                
                {/* Floating Badges */}
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-[#07090e]/85 backdrop-blur-md text-emerald-400 border border-emerald-500/30 shadow-md">
                    {project.badge}
                  </span>
                  <span className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-[#07090e]/85 backdrop-blur-md text-slate-300 border border-white/[0.1]">
                    {project.category}
                  </span>
                </div>

                {/* Quick Quickview Hover Overlay */}
                <div className="absolute inset-0 bg-indigo-950/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                  <button
                    onClick={() => setActiveProject(project)}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-600/50 transition-all scale-95 group-hover:scale-100"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>View Pitch Deck</span>
                  </button>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-xl text-white bg-white/20 hover:bg-white/30 backdrop-blur-md transition-all scale-95 group-hover:scale-100"
                      aria-label="Open Live Demo"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-indigo-300 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs font-medium text-slate-400 mt-0.5">
                      {project.subtitle}
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {project.oneLiner}
                  </p>

                  {/* "One Surprising Feature" Callout (PDF Slide 7) */}
                  <div className="p-3 rounded-xl bg-amber-500/[0.06] border border-amber-500/20 text-xs">
                    <span className="text-amber-400 font-semibold flex items-center gap-1.5 mb-1">
                      <Sparkles className="w-3.5 h-3.5" />
                      One Surprising Feature (Slide 7):
                    </span>
                    <p className="text-slate-300 line-clamp-2">
                      {project.recruiterFormula.surprisingFeature}
                    </p>
                  </div>

                  {/* Tech stack chips */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.techStack.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded text-[11px] font-mono bg-white/[0.04] text-slate-300 border border-white/[0.06]"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 5 && (
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-mono text-slate-500">
                        +{project.techStack.length - 5} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between gap-3">
                  <button
                    onClick={() => setActiveProject(project)}
                    className="flex items-center gap-1.5 text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Case Study &amp; Pitch Deck</span>
                  </button>

                  <div className="flex items-center gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg text-slate-400 hover:text-white bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.06] transition-colors"
                        aria-label="GitHub Repository"
                        title="GitHub Repository"
                      >
                        <GithubIcon className="w-4 h-4" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-emerald-600/80 hover:bg-emerald-600 shadow-sm transition-all"
                        title="Live Demo"
                      >
                        <span>Demo</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Slide 9 Project Modal */}
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
