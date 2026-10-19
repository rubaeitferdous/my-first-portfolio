"use client";

import { useEffect } from "react";
import { 
  X, 
  Download, 
  Printer, 
  ExternalLink, 
  Mail, 
  MapPin, 
  Globe, 
  FileText,
  CheckCircle2,
  Sparkles
} from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import { PortfolioData } from "@/types/portfolio";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: PortfolioData;
}

export default function ResumeModal({ isOpen, onClose, data }: ResumeModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    const element = document.createElement("a");
    const resumeText = `
# ${data.profile.name} (${data.profile.nickname})
${data.profile.role} | ${data.profile.location}
Email: ${data.profile.email} | GitHub: ${data.profile.github} | X: ${data.profile.twitter}

## Summary
${data.profile.bio}

## Core Technologies
- Frontend: Next.js 16 (App Router), React 19, TypeScript, JavaScript (ES6+), Tailwind CSS, DaisyUI, HTML5, CSS3
- Backend & DB: Node.js, Express.js, MongoDB Atlas, Better Auth, RESTful APIs, Resend
- Tools: Git, GitHub, Vercel, Postman, Vite, Turbopack, VS Code

## Featured Full-Stack Projects
1. বাজার দর (BazarDor) - https://bazar-dor-rubaeitferdous.vercel.app/
   - Bangla grocery & daily commodity price marketplace built with Next.js 16, TypeScript, BetterAuth, and MongoDB.
   - Features animated real-time commodity tickers, role-based price verifications, and protected product inspection.

2. Northstar Auth Pro - https://github.com/rubaeitferdous/nextjs-better-auth-pro
   - Full-stack production auth starter with Better Auth, Resend email verification, Google/GitHub OAuth, and encrypted session cookies.

3. FitLog Tracker - https://github.com/rubaeitferdous/b14-a6-fit-log-rubaeitferdous-final
   - Kinetic workout planner with 5-lift daily routine capacity limit, real-time metabolic energy calculation, and offline local storage sync.

## Education
- ${data.experienceEducation.education[0]?.degree} - ${data.experienceEducation.education[0]?.institution}
- ${data.experienceEducation.education[1]?.degree} - ${data.experienceEducation.education[1]?.institution}
    `.trim();

    const file = new Blob([resumeText], { type: "text/plain;charset=utf-8" });
    element.href = URL.createObjectURL(file);
    element.download = `Rubaeit_Ferdous_Resume.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-y-auto bg-black/85 backdrop-blur-md animate-in fade-in duration-200 print:p-0 print:bg-white">
      <div 
        className="relative w-full max-w-4xl max-h-[92vh] flex flex-col rounded-2xl bg-[#090d16] border border-white/[0.12] shadow-2xl shadow-indigo-950/60 overflow-hidden print:max-h-none print:border-none print:shadow-none print:rounded-none print:bg-white print:text-black"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.08] bg-[#0c121e] print:hidden">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-indigo-400" />
            <span className="text-sm font-semibold text-white">
              Resume Preview (Slide 5: One-Click Verified)
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] transition-colors"
              title="Print Resume"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Print</span>
            </button>

            <button
              onClick={handleDownload}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 shadow-md shadow-indigo-600/30 transition-all active:scale-95"
              title="Download Resume"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] transition-colors ml-2"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Resume Content Body */}
        <div className="overflow-y-auto px-6 py-8 sm:px-10 sm:py-10 space-y-8 print:p-0 print:text-black">
          
          {/* Header */}
          <div className="border-b border-white/[0.1] pb-6 space-y-3 print:border-neutral-300">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h1 className="text-3xl font-extrabold text-white print:text-black">
                  {data.profile.name}{" "}
                  <span className="text-indigo-400 text-xl font-normal print:text-neutral-700">
                    ({data.profile.nickname})
                  </span>
                </h1>
                <p className="text-base font-semibold text-indigo-300 print:text-neutral-800 mt-0.5">
                  {data.profile.role}
                </p>
              </div>

              <div className="text-xs font-mono text-slate-400 print:text-neutral-600 space-y-1 sm:text-right">
                <p className="flex items-center gap-1 sm:justify-end">
                  <MapPin className="w-3 h-3 text-indigo-400" />
                  {data.profile.location}
                </p>
                <p className="flex items-center gap-1 sm:justify-end">
                  <Mail className="w-3 h-3 text-indigo-400" />
                  <a href={`mailto:${data.profile.email}`} className="hover:underline">
                    {data.profile.email}
                  </a>
                </p>
                <p className="flex items-center gap-1 sm:justify-end">
                  <GithubIcon className="w-3 h-3 text-indigo-400" />
                  <a href={data.profile.github} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    github.com/{data.profile.handle}
                  </a>
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 print:text-neutral-700 leading-relaxed pt-2">
              {data.profile.valueProposition}
            </p>
          </div>

          {/* Technical Skills Matrix */}
          <div className="space-y-3">
            <h2 className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold flex items-center gap-1.5 print:text-black">
              <Sparkles className="w-3.5 h-3.5" />
              Technical Competencies
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.06] print:border-neutral-300">
                <div className="font-bold text-white print:text-black mb-1">Frontend</div>
                <div className="text-slate-300 print:text-neutral-700 leading-relaxed">
                  Next.js 16 (App Router), React 19, TypeScript, JavaScript (ES6+), Tailwind CSS, DaisyUI, HTML5/CSS3.
                </div>
              </div>
              <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.06] print:border-neutral-300">
                <div className="font-bold text-white print:text-black mb-1">Backend &amp; DB</div>
                <div className="text-slate-300 print:text-neutral-700 leading-relaxed">
                  Node.js, Express.js, MongoDB Atlas, Better Auth, NextAuth, REST APIs, Resend.
                </div>
              </div>
              <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.06] print:border-neutral-300">
                <div className="font-bold text-white print:text-black mb-1">Tools &amp; DevOps</div>
                <div className="text-slate-300 print:text-neutral-700 leading-relaxed">
                  Git/GitHub, Vercel, Netlify, VS Code, Postman, Vite, Turbopack, C/C++, Python.
                </div>
              </div>
            </div>
          </div>

          {/* Featured Full-Stack Projects */}
          <div className="space-y-4">
            <h2 className="text-xs font-mono uppercase tracking-wider text-indigo-400 font-bold print:text-black">
              Featured Flagship Projects (Full Stack)
            </h2>

            <div className="space-y-4">
              {data.projects.map((proj) => (
                <div 
                  key={proj.id}
                  className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.07] print:border-neutral-300 space-y-2"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-white print:text-black">
                        {proj.title}
                      </span>
                      <span className="text-xs text-indigo-300 print:text-neutral-600 font-medium">
                        — {proj.subtitle}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400 print:text-neutral-600">
                      {proj.liveUrl && (
                        <a href={proj.liveUrl} target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:underline">
                          [Live Demo]
                        </a>
                      )}
                      <a href={proj.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                        [GitHub Repo]
                      </a>
                    </div>
                  </div>

                  <p className="text-xs text-slate-300 print:text-neutral-700 leading-relaxed">
                    {proj.oneLiner}
                  </p>

                  <div className="text-[11px] text-slate-400 print:text-neutral-600">
                    <span className="text-slate-300 font-semibold print:text-black">Key Engineering: </span>
                    {proj.recruiterFormula.surprisingFeature}
                  </div>

                  <div className="flex flex-wrap gap-1 pt-1">
                    {proj.techStack.map((t) => (
                      <span key={t} className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-white/[0.05] text-slate-300 print:text-neutral-800 print:border print:border-neutral-300">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Experience */}
          <div className="space-y-3">
            <h2 className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-bold print:text-black">
              Education &amp; Training
            </h2>
            <div className="space-y-2">
              {data.experienceEducation.education.map((edu, idx) => (
                <div key={idx} className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.05] print:border-neutral-300 text-xs">
                  <div className="flex items-center justify-between text-white print:text-black font-semibold">
                    <span>{edu.degree}</span>
                    <span className="text-[11px] font-mono text-slate-400 print:text-neutral-600">{edu.period}</span>
                  </div>
                  <div className="text-indigo-300 print:text-neutral-700 mt-0.5">{edu.institution}</div>
                  <p className="text-slate-400 print:text-neutral-600 mt-1 leading-relaxed">{edu.description}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-white/[0.08] bg-[#0c121e] flex items-center justify-between print:hidden">
          <span className="text-xs text-slate-400">
            Looking for hiring discussions? Contact: <a href={`mailto:${data.profile.email}`} className="text-indigo-300 hover:underline">{data.profile.email}</a>
          </span>

          <div className="flex items-center gap-2">
            <button
              onClick={handleDownload}
              className="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 transition-colors flex items-center gap-1"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Text/MD</span>
            </button>
            <button
              onClick={onClose}
              className="px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white bg-white/[0.04] transition-colors"
            >
              Close
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
