"use client";

import { 
  UserCheck, 
  Terminal, 
  Rocket, 
  ShieldCheck, 
  Sparkles,
  CheckCircle2
} from "lucide-react";
import { ProfileData } from "@/types/portfolio";

interface AboutProps {
  profile: ProfileData;
}

export default function About({ profile }: AboutProps) {
  const pillars = [
    {
      icon: Terminal,
      title: "Strong Engineering Roots",
      desc: "Started with foundational problem-solving in C, C++, and Python before mastering JavaScript & TypeScript. This algorithmic mindset translates to performant, clean architecture."
    },
    {
      icon: Rocket,
      title: "Modern React & Next.js 16",
      desc: "Deep hands-on experience with Next.js App Router, React Server Components (RSC), Server Actions, TypeScript typing, and Tailwind CSS for lightning-fast digital experiences."
    },
    {
      icon: ShieldCheck,
      title: "Backend & System Design",
      desc: "Actively engineering full-stack systems with Node.js, Express, MongoDB Atlas, and session/OAuth authentication via BetterAuth and NextAuth with role-based access control."
    },
    {
      icon: UserCheck,
      title: "Proof Over Promises",
      desc: "No unfinished tutorials or generic to-do apps. Every flagship project addresses a tangible problem, features real data, and is deployed live with comprehensive documentation."
    }
  ];

  return (
    <section id="about" className="py-20 md:py-28 relative border-t border-white/[0.06] bg-[#07090e]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-indigo-400 mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>02 / ABOUT ME</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            The Journey, Mindset &amp;{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-emerald-400">
              What Sets Me Apart
            </span>
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-300">
            From low-level computing principles to production full-stack web applications.
          </p>
        </div>

        {/* Story Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Detailed Story Narrative */}
          <div className="lg:col-span-7 space-y-6 text-slate-300 text-base leading-relaxed">
            <div className="glass-card p-6 sm:p-8 rounded-2xl border border-white/[0.08] space-y-5">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <span className="text-indigo-400 font-mono">01.</span>
                Building for Real Impact
              </h3>
              <p>
                I am an aspiring full-stack software engineer based in Dhaka, Bangladesh. My obsession with software began when I realized that a few lines of well-crafted code could directly solve everyday inefficiencies. Rather than assembling isolated frontend mockups, I focus on the whole lifecycle — from database schema design to responsive, accessible client interfaces.
              </p>
              <p>
                My technical journey started with fundamental computing and algorithms in C, C++, and Python, which taught me memory consideration, data structures, and edge-case testing. When I entered the web ecosystem, I brought this rigor directly into modern TypeScript, React, and Next.js.
              </p>
              <p>
                Currently, I am deeply focused on backend engineering with Node.js, Express, and MongoDB. I spend my days building protected APIs, configuring BetterAuth session security, fine-tuning Next.js 16 server-side caching, and deploying production builds on Vercel.
              </p>

              {/* Quote Block adhering to Slide 3 */}
              <div className="p-4 rounded-xl bg-indigo-950/40 border-l-4 border-indigo-500 text-sm text-slate-200 italic space-y-1">
                <p>
                  &ldquo;Resumes are skimmed in seconds; portfolios are explored in minutes. A live portfolio proves you can ship real, working software.&rdquo;
                </p>
                <p className="text-xs text-indigo-300 not-italic font-semibold">
                  — Recruiter Principle (Slide 3)
                </p>
              </div>
            </div>

            {/* Quick Principles Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {[
                "Clean, defensive TypeScript code",
                "100% Deployed & mobile-responsive",
                "Full-stack auth & MongoDB persistence",
                "5-Section Pitch Deck READMEs",
                "Zero placeholder / to-do clones",
                "Continuous Git commit discipline"
              ].map((item) => (
                <div key={item} className="flex items-center gap-2.5 text-xs text-slate-300 font-medium p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.05]">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Pillars & Quick Facts */}
          <div className="lg:col-span-5 space-y-4">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div 
                  key={pillar.title} 
                  className="glass-card p-5 rounded-xl border border-white/[0.08] hover:border-indigo-500/30 transition-all group"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 group-hover:text-emerald-400 group-hover:bg-emerald-500/10 group-hover:border-emerald-500/20 transition-colors flex-shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white group-hover:text-indigo-300 transition-colors">
                        {pillar.title}
                      </h4>
                      <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Location & Contact info card */}
            <div className="p-5 rounded-xl bg-gradient-to-br from-indigo-950/30 via-slate-900/50 to-emerald-950/20 border border-white/[0.08]">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold text-slate-400">Current Availability</div>
                  <div className="text-sm font-bold text-emerald-400 mt-0.5">{profile.status}</div>
                </div>
                <a
                  href="#contact"
                  className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/30 transition-colors"
                >
                  Let&apos;s Connect →
                </a>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 text-left">
                <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-3">
                  <div className="text-[10px] uppercase tracking-[0.18em] text-slate-400">Location</div>
                  <div className="mt-1 text-sm font-semibold text-white">{profile.location}</div>
                </div>
                <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-3">
                  <div className="text-[10px] uppercase tracking-[0.18em] text-slate-400">Experience</div>
                  <div className="mt-1 text-sm font-semibold text-white">{profile.yearsCoding}</div>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
