"use client";

import { useEffect } from "react";
import Image from "next/image";
import { 
  X, 
  ExternalLink, 
  CheckCircle2, 
  Sparkles, 
  Layers, 
  Code2, 
  Compass,
  ArrowUpRight 
} from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import { ProjectItem } from "@/types/portfolio";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (project) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-4xl max-h-[92vh] flex flex-col rounded-2xl bg-[#090d16] border border-white/[0.12] shadow-2xl shadow-indigo-950/60 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Top Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.08] bg-[#0c121e]">
          <div className="flex items-center gap-2.5">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
              {project.badge}
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Architecture Case Study
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="overflow-y-auto px-6 py-6 sm:px-8 sm:py-8 space-y-8">
          
          {/* Section 1: Title & Value Statement (Slide 9) */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider font-semibold">
                  1. Title &amp; Value Statement
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                  {project.title}
                </h3>
                <p className="text-sm font-medium text-indigo-300">
                  {project.subtitle}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 shadow-md shadow-emerald-500/20 transition-all active:scale-95"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium text-slate-200 bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] transition-all"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                    <span>Source Code</span>
                  </a>
                )}
              </div>
            </div>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed bg-white/[0.02] p-4 rounded-xl border border-white/[0.06]">
              {project.oneLiner}
            </p>
          </div>

          {/* Section 2: Live Demo & Visual Architecture (Slide 9) */}
          <div className="space-y-3">
            <span className="text-xs font-mono text-indigo-400 uppercase tracking-wider font-semibold flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" />
              2. Live Visual Architecture
            </span>
            <div className="relative rounded-xl overflow-hidden border border-white/[0.1] shadow-lg group">
              <Image
                src={project.thumbnail}
                alt={project.title}
                width={800}
                height={380}
                className="w-full h-auto object-cover max-h-[380px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                <a
                  href={project.liveUrl || project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-white flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600/80 backdrop-blur-sm"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Launch Interactive Application
                </a>
              </div>
            </div>
          </div>

          {/* Section 3: Tech Stack & Key Features (Slide 9) */}
          <div className="space-y-4">
            <span className="text-xs font-mono text-violet-400 uppercase tracking-wider font-semibold flex items-center gap-1.5">
              <Code2 className="w-3.5 h-3.5" />
              3. Tech Stack &amp; Implemented Features
            </span>
            
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-lg text-xs font-mono bg-white/[0.04] text-indigo-200 border border-white/[0.08]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {project.keyFeatures.map((feat, index) => (
                <div
                  key={index}
                  className="flex items-start gap-2.5 p-3 rounded-xl bg-white/[0.02] border border-white/[0.05] text-xs text-slate-300"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Section 4: Engineering Formula & The "One Surprising Feature" (Slide 7) */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-amber-400 uppercase tracking-wider font-semibold flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                4. Recruiter Formula: &quot;The One Surprising Feature&quot;
              </span>
              <span className="text-[11px] font-mono text-slate-400">Production Verified</span>
            </div>

            {/* The Killer Surprising Feature Box */}
            <div className="p-4 sm:p-5 rounded-xl bg-gradient-to-br from-amber-500/[0.08] to-indigo-500/[0.05] border border-amber-500/30 space-y-2">
              <div className="flex items-center gap-2 text-sm font-bold text-amber-300">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>&quot;Wait, how did you build that?&quot;</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-medium">
                {project.recruiterFormula.surprisingFeature}
              </p>
            </div>

            {/* Real Problem & Auth breakdown */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-1">
                <div className="text-[11px] font-semibold uppercase text-slate-400">Real Problem Solved</div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {project.recruiterFormula.realProblem}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-1">
                <div className="text-[11px] font-semibold uppercase text-slate-400">Authentication &amp; Roles</div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {project.recruiterFormula.authAndRoles}
                </p>
              </div>
            </div>
          </div>

          {/* Section 5: What You Would Improve (Slide 9 - Self-awareness & growth mindset) */}
          <div className="space-y-3 pt-2 border-t border-white/[0.08]">
            <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider font-semibold flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5" />
              5. Self-Awareness: What I Would Improve in Next Sprint
            </span>
            <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-xs sm:text-sm text-slate-300 leading-relaxed">
              <p>{project.recruiterFormula.whatIWouldImprove}</p>
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-white/[0.08] bg-[#0c121e] flex items-center justify-between">
          <span className="text-xs text-slate-400">
            Repository on GitHub: <code className="text-indigo-300 font-mono">{project.githubUrl.replace("https://github.com/", "")}</code>
          </span>

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] transition-colors"
          >
            Close Pitch Deck
          </button>
        </div>

      </div>
    </div>
  );
}
