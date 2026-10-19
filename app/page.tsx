"use client";

import { useState } from "react";
import portfolioDataRaw from "@/data/portfolio-data.json";
import { PortfolioData } from "@/types/portfolio";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import RecruiterProof from "@/components/RecruiterProof";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ResumeModal from "@/components/ResumeModal";

const portfolioData = portfolioDataRaw as unknown as PortfolioData;

export default function Home() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#07090e] text-slate-100 selection:bg-indigo-600 selection:text-white">
      {/* Fixed Sticky Header */}
      <Navbar 
        onOpenResume={() => setIsResumeOpen(true)} 
        status={portfolioData.profile.status} 
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {/* 1. Hero Intro (Slide 5: Name, role, value statement above fold) */}
        <Hero 
          profile={portfolioData.profile} 
          onOpenResume={() => setIsResumeOpen(true)} 
        />

        {/* 2. About Me (Slide 5: Story, background, what makes you different) */}
        <About 
          profile={portfolioData.profile} 
        />

        {/* 3. Skills (Slide 5: Frontend, Backend, Tools grouped clearly) */}
        <Skills 
          skills={portfolioData.skills} 
        />

        {/* 4. Projects (Slide 5, 6, 7 & 9: Real projects, pitch decks, surprising features) */}
        <Projects 
          projects={portfolioData.projects} 
        />

        {/* 5. Recruiter Proof & GitHub (Slide 4, 8 & 11: Inside recruiter's mind & GitHub checklist) */}
        <RecruiterProof 
          checklist={portfolioData.recruiterChecklist} 
          githubUrl={portfolioData.profile.github} 
        />

        {/* 6. Contact (Slide 5: Email, LinkedIn, GitHub, 1-click copy & functional form) */}
        <Contact 
          profile={portfolioData.profile} 
        />
      </main>

      {/* Footer */}
      <Footer 
        onOpenResume={() => setIsResumeOpen(true)} 
      />

      {/* 6. Resume Modal (Slide 5: One-click interactive view & download) */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
        data={portfolioData}
      />
    </div>
  );
}
