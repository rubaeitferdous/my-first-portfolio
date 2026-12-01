"use client";

import Image from "next/image";
import { 
  ArrowRight, 
  FileText, 
  MapPin, 
  Terminal, 
  Sparkles, 
  CheckCircle2, 
  ExternalLink,
  Code2
} from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import { ProfileData } from "@/types/portfolio";

interface HeroProps {
  profile: ProfileData;
  onOpenResume: () => void;
}

export default function Hero({ profile, onOpenResume }: HeroProps) {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden radial-gradient-hero bg-grid-pattern">
      {/* Decorative ambient blurred orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] bg-gradient-to-tr from-indigo-600/20 via-violet-600/15 to-emerald-500/10 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute -top-20 -right-20 w-80 h-80 bg-emerald-500/10 blur-[100px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Hero Intro & Value Statement (Slide 5: Above the fold) */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
            
            {/* Live Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.1] text-xs font-medium text-slate-300 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>{profile.status}</span>
              <span className="text-slate-500">•</span>
              <span className="text-slate-400 flex items-center gap-1">
                <MapPin className="w-3 h-3 text-indigo-400" />
                {profile.location}
              </span>
            </div>

            {/* Main Heading (Single H1) */}
            <div className="space-y-3">
              <h2 className="text-base sm:text-lg font-mono text-indigo-400 tracking-wide font-semibold flex items-center gap-2">
                <Terminal className="w-4 h-4 text-emerald-400" />
                Hello, I am {profile.name} <span className="text-slate-400">({profile.nickname})</span>
              </h2>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.12]">
                Aspiring{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-violet-400 to-emerald-400">
                  Full Stack Web Developer
                </span>
              </h1>
            </div>

            {/* One-Line Value Statement Above the Fold (Slide 5 Requirement) */}
            <p className="text-lg sm:text-xl text-slate-300 font-normal leading-relaxed max-w-2xl border-l-2 border-indigo-500/40 pl-4 py-0.5">
              {profile.tagline}.{" "}
              <span className="text-slate-400">
                {profile.valueProposition}
              </span>
            </p>

            {/* Action CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2 w-full sm:w-auto">
              <a
                href="#projects"
                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-600 via-indigo-500 to-violet-600 hover:from-indigo-500 hover:to-violet-500 shadow-lg shadow-indigo-600/25 hover:shadow-indigo-600/40 transition-all duration-200 active:scale-95 border border-indigo-400/30 group w-full sm:w-auto"
              >
                <span>Explore Flagship Projects</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>

              <button
                onClick={onOpenResume}
                className="flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-medium text-slate-200 bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.1] hover:border-indigo-400/30 transition-all duration-200 active:scale-95 w-full sm:w-auto"
              >
                <FileText className="w-4 h-4 text-indigo-400" />
                <span>View Resume</span>
              </button>

              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-xl text-slate-300 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.1] transition-all hover:scale-105 hidden sm:flex items-center"
                aria-label="GitHub Profile"
              >
                <GithubIcon className="w-5 h-5" />
              </a>
            </div>

            {/* Core Tech Stack Badges */}
            <div className="pt-4 border-t border-white/[0.08] w-full">
              <p className="text-xs uppercase tracking-wider font-semibold text-slate-400 mb-3 flex items-center gap-1.5">
                <Code2 className="w-3.5 h-3.5 text-indigo-400" />
                Primary Core Stack
              </p>
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                {["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Better Auth"].map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md bg-white/[0.04] text-slate-300 border border-white/[0.07] hover:border-indigo-400/40 hover:text-white transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Profile & Proof Showcase Card */}
          <div className="lg:col-span-5 relative">
            <div className="glass-card rounded-2xl p-6 sm:p-7 relative overflow-hidden border border-white/[0.1] shadow-2xl shadow-indigo-950/40">
              
              {/* Header inside card */}
              <div className="flex items-center justify-between pb-5 border-b border-white/[0.08]">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Image
                      src={profile.avatar}
                      alt={profile.name}
                      width={64}
                      height={64}
                      priority
                      className="w-16 h-16 rounded-full border-2 border-indigo-500/40 object-cover shadow-md"
                    />
                    <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-[#090d16]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white flex items-center gap-1.5">
                      {profile.name}
                      <Sparkles className="w-4 h-4 text-emerald-400 inline" />
                    </h3>
                    <p className="text-xs text-indigo-300 font-mono">@{profile.handle}</p>
                  </div>
                </div>

                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-slate-400 hover:text-white flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.06]"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              </div>

              {/* Recruiter Formula Card Highlight (PDF Slide 4 & 6) */}
              <div className="mt-5 p-4 rounded-xl bg-indigo-500/[0.08] border border-indigo-500/20 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-indigo-300 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    Recruiter-Tested Formula
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-mono">
                    100% Live
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  &quot;Proof beats promises. No tutorial clones or to-do apps — only deployed, full-stack applications with auth, real data, and defensive code.&quot;
                </p>
              </div>

              {/* Stats Grid from profile data */}
              <div className="grid grid-cols-2 gap-3 mt-5">
                {profile.stats.map((stat) => (
                  <div 
                    key={stat.label}
                    className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:border-white/[0.12] transition-colors"
                  >
                    <div className="text-2xl font-extrabold font-mono tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-200 to-emerald-200">
                      {stat.value}
                    </div>
                    <div className="text-xs font-medium text-slate-200 mt-0.5">
                      {stat.label}
                    </div>
                    <div className="text-[11px] text-slate-400 truncate">
                      {stat.subtext}
                    </div>
                  </div>
                ))}
              </div>

              {/* Terminal Snippet Box */}
              <div className="mt-5 p-3 rounded-xl bg-[#04060b] border border-white/[0.06] font-mono text-xs text-slate-300">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/[0.06] text-[10px] text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-red-500/70 inline-block"></span>
                    <span className="w-2 h-2 rounded-full bg-amber-500/70 inline-block"></span>
                    <span className="w-2 h-2 rounded-full bg-emerald-500/70 inline-block"></span>
                    bash - rubaeit@portfolio
                  </span>
                  <span className="text-indigo-400">Next.js 16</span>
                </div>
                <p className="text-emerald-400">$ npx verify-readiness --candidate</p>
                <p className="text-slate-400 mt-1">✔ Full-Stack MERN + Next.js App Router</p>
                <p className="text-slate-400">✔ BetterAuth, MongoDB &amp; REST APIs</p>
                <p className="text-indigo-300 font-semibold mt-1">Status: Ready to deliver immediate value.</p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
