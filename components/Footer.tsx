"use client";

import { ArrowUp, Heart, Code2 } from "lucide-react";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "./BrandIcons";

interface FooterProps {
  onOpenResume: () => void;
}

export default function Footer({ onOpenResume }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#05070b] py-12 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/[0.06]">
          {/* Left Brand */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-1">
            <span className="text-base font-bold text-white tracking-tight">
              S M Rubaeit Ferdus (Himel)
            </span>
            <p className="text-slate-400 text-xs">
              Aspiring Full Stack Web Developer • Dhaka, Bangladesh
            </p>
          </div>

          {/* Quick Nav Links */}
          <div className="flex flex-wrap items-center justify-center gap-5 text-slate-300">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#skills" className="hover:text-white transition-colors">Skills</a>
            <a href="#projects" className="hover:text-white transition-colors">Projects</a>
            <a href="#proof" className="hover:text-white transition-colors">Recruiter Proof</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
            <button onClick={onOpenResume} className="hover:text-white text-indigo-400 transition-colors">
              Resume
            </button>
          </div>

          {/* Socials & Scroll Top */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/rubaeitferdous"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-white/[0.03] hover:bg-white/[0.08] text-slate-400 hover:text-white border border-white/[0.06] transition-colors"
              aria-label="GitHub"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href="https://linkedin.com/in/rubaeitferdous"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-white/[0.03] hover:bg-white/[0.08] text-slate-400 hover:text-white border border-white/[0.06] transition-colors"
              aria-label="LinkedIn"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href="https://x.com/rubaeitf"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-white/[0.03] hover:bg-white/[0.08] text-slate-400 hover:text-white border border-white/[0.06] transition-colors"
              aria-label="X (Twitter)"
            >
              <TwitterIcon className="w-4 h-4" />
            </a>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-indigo-600/20 hover:bg-indigo-600 text-indigo-300 hover:text-white border border-indigo-500/30 transition-all ml-2"
              title="Back to Top"
              aria-label="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bottom Attribution */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>
            © 2026 S M Rubaeit Ferdus. Built in accordance with &quot;Building a Professional Developer Portfolio&quot;.
          </p>
          <div className="flex items-center gap-2">
            <Code2 className="w-3.5 h-3.5 text-indigo-400" />
            <span>Next.js 16 (App Router) • React 19 • TypeScript • Tailwind CSS</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
