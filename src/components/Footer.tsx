import React from "react";
import { Cpu, Github, Linkedin, Mail } from "lucide-react";

export const Footer: React.FC = () => {
  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#050816] border-t border-white/5 py-12 px-6 overflow-hidden">
      {/* Background soft blur */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[150px] bg-brand-cyan/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Brand logo */}
        <div 
          onClick={() => handleScrollTo("hero")}
          className="flex items-center gap-2 cursor-pointer group"
        >
          <div className="relative w-7 h-7 rounded-lg bg-gradient-to-tr from-brand-cyan to-brand-purple flex items-center justify-center">
            <Cpu className="w-4 h-4 text-white group-hover:rotate-180 transition-transform duration-500" />
          </div>
          <span className="font-display font-bold text-base tracking-wider text-white">
            ARISH VIJAY<span className="text-brand-cyan font-mono">.</span>IO
          </span>
        </div>

        {/* Quick links */}
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 font-mono text-xs text-white/50">
          <button onClick={() => handleScrollTo("hero")} className="hover:text-brand-cyan transition-colors cursor-pointer">HOME</button>
          <button onClick={() => handleScrollTo("about")} className="hover:text-brand-cyan transition-colors cursor-pointer">ABOUT</button>
          <button onClick={() => handleScrollTo("skills")} className="hover:text-brand-cyan transition-colors cursor-pointer">SKILLS</button>
          <button onClick={() => handleScrollTo("projects")} className="hover:text-brand-cyan transition-colors cursor-pointer">PROJECTS</button>
          <button onClick={() => handleScrollTo("experience")} className="hover:text-brand-cyan transition-colors cursor-pointer">TIMELINE</button>
        </div>

        {/* Social channels */}
        <div className="flex gap-4">
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-white transition-colors">
            <Github className="w-4 h-4" />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-white transition-colors">
            <Linkedin className="w-4 h-4" />
          </a>
          <a href="mailto:arishvijay@gmail.com" className="text-white/40 hover:text-white transition-colors">
            <Mail className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Copy note */}
      <div className="max-w-7xl mx-auto relative z-10 border-t border-white/5 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-[10px] font-mono text-white/30">
        <span>© {new Date().getFullYear()} ARISH VIJAY. ALL RIGHTS RESERVED.</span>
        <span>DESIGNED FOR SECURE DIGITAL IMMERSION</span>
      </div>
    </footer>
  );
};
