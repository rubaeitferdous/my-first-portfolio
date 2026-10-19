"use client";

import { useState } from "react";
import { 
  Code2, 
  Database, 
  Wrench, 
  Sparkles, 
  Layers, 
  Flame 
} from "lucide-react";
import { SkillItem, MasteringItem } from "@/types/portfolio";

interface SkillsProps {
  skills: {
    frontend: SkillItem[];
    backend: SkillItem[];
    tools: SkillItem[];
    currentlyMastering: MasteringItem[];
  };
}

export default function Skills({ skills }: SkillsProps) {
  type SkillTab = "all" | "frontend" | "backend" | "tools" | "mastering";
  const [activeTab, setActiveTab] = useState<SkillTab>("all");

  const categories = [
    { id: "all", label: "All Technologies", icon: Layers, count: skills.frontend.length + skills.backend.length + skills.tools.length },
    { id: "frontend", label: "Frontend Architecture", icon: Code2, count: skills.frontend.length },
    { id: "backend", label: "Backend & Database", icon: Database, count: skills.backend.length },
    { id: "tools", label: "Tools & DevOps", icon: Wrench, count: skills.tools.length },
    { id: "mastering", label: "Currently Mastering", icon: Flame, count: skills.currentlyMastering.length },
  ];

  const getLevelBadgeClass = (level: string) => {
    switch (level) {
      case "Advanced":
        return "bg-emerald-500/15 text-emerald-400 border-emerald-500/30";
      case "Proficient":
        return "bg-indigo-500/15 text-indigo-400 border-indigo-500/30";
      case "Intermediate":
        return "bg-amber-500/15 text-amber-400 border-amber-500/30";
      default:
        return "bg-cyan-500/15 text-cyan-400 border-cyan-500/30";
    }
  };

  return (
    <section id="skills" className="py-20 md:py-28 relative border-t border-white/[0.06] bg-[#07090e]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-semibold text-emerald-400 mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>03 / TECHNICAL CAPABILITIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Grouped Tech Stack &amp;{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-indigo-400">
              Production Tools
            </span>
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-300">
            Categorized clearly into frontend, backend, tools, and current mastery areas with practical context.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-10 pb-2 border-b border-white/[0.06]">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id as SkillTab)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 border border-indigo-400/30"
                    : "text-slate-400 hover:text-white bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.06]"
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? "text-emerald-300" : "text-slate-400"}`} />
                <span>{cat.label}</span>
                <span className={`text-[11px] px-1.5 py-0.2 rounded-full font-mono ${isActive ? "bg-white/20 text-white" : "bg-white/[0.06] text-slate-400"}`}>
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <div className="space-y-12">
          
          {/* Frontend Section */}
          {(activeTab === "all" || activeTab === "frontend") && (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  <Code2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Frontend Architecture</h3>
                  <p className="text-xs text-slate-400">Next.js 16, React 19, TypeScript, and fluid responsive styling</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {skills.frontend.map((skill) => (
                  <div
                    key={skill.name}
                    className="glass-card p-4 rounded-xl border border-white/[0.08] hover:border-indigo-500/30 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <span className="text-xs font-mono text-slate-400">{skill.category}</span>
                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${getLevelBadgeClass(skill.level)}`}>
                          {skill.level}
                        </span>
                      </div>
                      <h4 className="text-base font-bold text-white">{skill.name}</h4>
                    </div>
                    <p className="mt-3 text-xs text-slate-400 border-t border-white/[0.06] pt-2 leading-relaxed">
                      {skill.highlight}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Backend Section */}
          {(activeTab === "all" || activeTab === "backend") && (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <Database className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Backend &amp; Database Architecture</h3>
                  <p className="text-xs text-slate-400">Node.js, Express, MongoDB Atlas, Better Auth, and secure APIs</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {skills.backend.map((skill) => (
                  <div
                    key={skill.name}
                    className="glass-card p-4 rounded-xl border border-white/[0.08] hover:border-emerald-500/30 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <span className="text-xs font-mono text-slate-400">{skill.category}</span>
                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${getLevelBadgeClass(skill.level)}`}>
                          {skill.level}
                        </span>
                      </div>
                      <h4 className="text-base font-bold text-white">{skill.name}</h4>
                    </div>
                    <p className="mt-3 text-xs text-slate-400 border-t border-white/[0.06] pt-2 leading-relaxed">
                      {skill.highlight}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tools & Workflow Section */}
          {(activeTab === "all" || activeTab === "tools") && (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  <Wrench className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Developer Tools &amp; Deployment</h3>
                  <p className="text-xs text-slate-400">VCS, automated CI/CD, Postman, Vite, and foundational algorithms</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {skills.tools.map((skill) => (
                  <div
                    key={skill.name}
                    className="glass-card p-4 rounded-xl border border-white/[0.08] hover:border-cyan-500/30 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <span className="text-xs font-mono text-slate-400">{skill.category}</span>
                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${getLevelBadgeClass(skill.level)}`}>
                          {skill.level}
                        </span>
                      </div>
                      <h4 className="text-base font-bold text-white">{skill.name}</h4>
                    </div>
                    <p className="mt-3 text-xs text-slate-400 border-t border-white/[0.06] pt-2 leading-relaxed">
                      {skill.highlight}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Currently Mastering Section */}
          {(activeTab === "all" || activeTab === "mastering") && (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  <Flame className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Currently Mastering</h3>
                  <p className="text-xs text-slate-400">Next-level backend and scalability topics under active focus</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {skills.currentlyMastering.map((item) => (
                  <div
                    key={item.name}
                    className="glass-card p-4 rounded-xl border border-amber-500/20 bg-amber-500/[0.02] hover:border-amber-500/40 transition-all"
                  >
                    <div className="flex items-center gap-1.5 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-2">
                      <Sparkles className="w-3.5 h-3.5" />
                      In Progress
                    </div>
                    <h4 className="text-sm font-bold text-white">{item.name}</h4>
                    <p className="mt-2 text-xs text-slate-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
