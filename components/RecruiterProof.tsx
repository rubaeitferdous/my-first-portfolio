"use client";

import { 
  CheckCircle2, 
  ExternalLink, 
  ShieldCheck, 
  Layers, 
  Terminal, 
  GitBranch, 
  Sparkles,
  GitCommit,
  Check
} from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import { RecruiterChecklistItem } from "@/types/portfolio";

interface RecruiterProofProps {
  checklist: RecruiterChecklistItem[];
  githubUrl: string;
}

export default function RecruiterProof({ checklist, githubUrl }: RecruiterProofProps) {
  const pinnedRepos = [
    {
      name: "bazar-dor-rubaeitferdous",
      displayName: "bazar-dor",
      desc: "Bangla daily grocery & commodity price tracker with live tickers, BetterAuth & MongoDB",
      language: "TypeScript",
      langColor: "#3178c6",
      stars: 1,
      forks: 0,
      link: "https://github.com/rubaeitferdous/bazar-dor-rubaeitferdous",
      demo: "https://bazar-dor-rubaeitferdous.vercel.app/"
    },
    {
      name: "nextjs-better-auth-pro",
      displayName: "nextjs-better-auth-pro",
      desc: "Full-stack authentication starter with Next.js 16, React 19, Resend emails & MongoDB",
      language: "JavaScript",
      langColor: "#f1e05a",
      stars: 1,
      forks: 0,
      link: "https://github.com/rubaeitferdous/nextjs-better-auth-pro",
      demo: "https://github.com/rubaeitferdous/nextjs-better-auth-pro"
    },
    {
      name: "b14-a6-fit-log-rubaeitferdous-final",
      displayName: "fitlog-tracker",
      desc: "Kinetic workout planner with real-time calorie calculation & local storage synchronization",
      language: "JavaScript",
      langColor: "#f1e05a",
      stars: 1,
      forks: 0,
      link: "https://github.com/rubaeitferdous/b14-a6-fit-log-rubaeitferdous-final",
      demo: "https://github.com/rubaeitferdous/b14-a6-fit-log-rubaeitferdous-final"
    },
    {
      name: "my-dream-bpl-team-rubaeitferdous",
      displayName: "my-dream-bpl-team",
      desc: "Fantasy cricket squad auction engine with purse cap & overseas quota validation",
      language: "TypeScript",
      langColor: "#3178c6",
      stars: 0,
      forks: 0,
      link: "https://github.com/rubaeitferdous/my-dream-bpl-team-rubaeitferdous",
      demo: "https://github.com/rubaeitferdous/my-dream-bpl-team-rubaeitferdous"
    }
  ];

  const githubChecklist = [
    { item: "Profile photo + clear bio", status: true },
    { item: "Pinned standout repositories (4-6)", status: true },
    { item: "Custom Profile README with tech stack", status: true },
    { item: "Steady commit consistency on real repos", status: true },
    { item: "Zero unedited tutorial clones", status: true },
  ];

  return (
    <section id="proof" className="py-20 md:py-28 relative border-t border-white/[0.06] bg-[#07090e]/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-semibold text-cyan-400 mb-3">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>05 / RECRUITER AUDIT (PDF SLIDES 4, 8 &amp; 11)</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Inside a Recruiter&apos;s Mind:{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-400 to-emerald-400">
              Proof Over Promises
            </span>
          </h2>
          <p className="mt-3 text-base text-slate-300">
            &quot;Your resume gets you noticed. Your portfolio gets you hired.&quot; Here is how this portfolio strictly aligns with the hiring rubric.
          </p>
        </div>

        {/* 2-Column Grid: Left: Recruiter Rubric, Right: GitHub Second Resume */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: The 5-Point Recruiter Rubric */}
          <div className="lg:col-span-6 space-y-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              Verified Hiring Checklist
            </h3>

            <div className="space-y-3">
              {checklist.map((item, index) => (
                <div
                  key={item.title}
                  className="glass-card p-4 rounded-xl border border-white/[0.07] hover:border-emerald-500/30 transition-all"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div className="p-1 rounded-full bg-emerald-500/20 text-emerald-400 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-white">
                          {item.title}
                        </h4>
                        <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 flex-shrink-0">
                      {item.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Slide 11 Callout: One Story, Three Platforms */}
            <div className="p-4 rounded-xl bg-indigo-950/30 border border-indigo-500/25 space-y-2 mt-4">
              <span className="text-xs font-semibold text-indigo-300 uppercase tracking-wide flex items-center gap-1.5">
                <GitBranch className="w-3.5 h-3.5" />
                Slide 11: One Story, Three Platforms
              </span>
              <p className="text-xs text-slate-300 leading-relaxed">
                Resume, LinkedIn, and Portfolio stay in sync — presenting the same project titles, actual technical outcomes, and defensible architectures.
              </p>
            </div>
          </div>

          {/* Right Column: Slide 8 - "Your GitHub Is Your Second Resume" */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <GithubIcon className="w-4 h-4 text-indigo-400" />
                Your GitHub Is Your Second Resume (Slide 8)
              </h3>
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
              >
                <span>github.com/rubaeitferdous</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {/* GitHub Profile Verification Checklist */}
            <div className="glass-panel p-5 rounded-xl border border-white/[0.08] space-y-3">
              <div className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                GitHub Readiness Checklist
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
                {githubChecklist.map((c) => (
                  <div key={c.item} className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                    <span>{c.item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Pinned Repos Grid (Direct from Slide 8) */}
            <div className="space-y-3">
              <div className="text-xs font-mono text-slate-400 flex items-center justify-between">
                <span>PINNED REPOSITORIES ({pinnedRepos.length})</span>
                <span>Sorted by Recruiter Impact</span>
              </div>

              {pinnedRepos.map((repo) => (
                <div
                  key={repo.name}
                  className="glass-card p-4 rounded-xl border border-white/[0.07] hover:border-indigo-500/40 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <a
                        href={repo.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-bold text-indigo-300 hover:text-indigo-200 hover:underline flex items-center gap-1.5"
                      >
                        <Terminal className="w-3.5 h-3.5 text-slate-400" />
                        <span>{repo.name}</span>
                      </a>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/[0.05] text-slate-400 border border-white/[0.08]">
                        Public
                      </span>
                    </div>
                    <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                      {repo.desc}
                    </p>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-white/[0.06] flex items-center justify-between text-xs text-slate-400">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 rounded-full inline-block"
                        style={{ backgroundColor: repo.langColor }}
                      />
                      <span className="font-mono text-[11px]">{repo.language}</span>
                    </div>

                    <div className="flex items-center gap-3">
                      {repo.demo && (
                        <a
                          href={repo.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[11px] text-emerald-400 hover:underline flex items-center gap-1 font-medium"
                        >
                          <span>Live Link</span>
                          <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      )}
                      <a
                        href={repo.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] text-slate-400 hover:text-white"
                      >
                        Code →
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
