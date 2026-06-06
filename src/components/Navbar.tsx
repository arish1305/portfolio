import React, { useState, useEffect } from "react";
import { Menu, X, Cpu } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Home", href: "hero" },
  { name: "About", href: "about" },
  { name: "Skills", href: "skills" },
  { name: "Projects", href: "projects" },
  { name: "Timeline", href: "experience" },
  { name: "Metrics", href: "github" },
  { name: "Contact", href: "contact" },
];

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Check which section is in view
      const sections = navLinks.map(link => document.getElementById(link.href));
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navLinks[i].href);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollTo = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 py-4 ${
        scrolled 
          ? "bg-[#050816]/80 backdrop-blur-md border-b border-white/5 py-3" 
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div 
          onClick={() => handleScrollTo("hero")}
          className="flex items-center gap-2 cursor-pointer group"
        >
          <div className="relative w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-cyan to-brand-purple flex items-center justify-center overflow-hidden">
            <Cpu className="w-4.5 h-4.5 text-white group-hover:rotate-180 transition-transform duration-500" />
            <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <span className="font-display font-bold text-lg tracking-wider bg-gradient-to-r from-white via-white to-white/70 bg-clip-text text-transparent group-hover:from-brand-cyan group-hover:to-brand-purple transition-all duration-300">
            AV<span className="text-brand-cyan font-mono">.</span>IO
          </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-1.5 glassmorphism px-3 py-1.5 rounded-full border border-white/5 bg-[#0b1020]/40">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <button
                key={link.href}
                onClick={() => handleScrollTo(link.href)}
                className={`relative px-4 py-1.5 rounded-full text-xs font-medium tracking-wide uppercase transition-all duration-300 cursor-pointer ${
                  isActive 
                    ? "text-brand-cyan font-semibold" 
                    : "text-white/60 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="active-indicator"
                    className="absolute inset-0 bg-brand-cyan/10 rounded-full border border-brand-cyan/20"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </button>
            );
          })}
        </div>

        {/* CTA (Recruiter Highlight) */}
        <div className="hidden md:flex items-center">
          <button 
            onClick={() => handleScrollTo("contact")}
            className="relative overflow-hidden rounded-full p-[1px] focus:outline-none focus:ring-2 focus:ring-brand-cyan focus:ring-offset-2 focus:ring-offset-dark cursor-pointer group"
          >
            <span className="absolute inset-0 bg-[conic-gradient(from_90deg_at_50%_50%,#00F5FF_0%,#8B5CF6_50%,#00F5FF_100%)] animate-[spin_3s_linear_infinite]" />
            <span className="inline-flex h-8 w-max items-center justify-center rounded-full bg-[#050816] px-4 py-1 text-xs font-semibold text-white backdrop-blur-3xl group-hover:bg-[#0b1020] transition-colors gap-1.5">
              Hire Me
            </span>
          </button>
        </div>

        {/* Mobile menu toggle */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-1 rounded-md text-white/70 hover:text-white focus:outline-none cursor-pointer"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-[#050816]/95 border-b border-white/5 backdrop-blur-lg w-full absolute top-full left-0 overflow-hidden"
          >
            <div className="px-6 py-4 flex flex-col gap-3 font-display">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href;
                return (
                  <button
                    key={link.href}
                    onClick={() => handleScrollTo(link.href)}
                    className={`py-2.5 text-left text-sm uppercase font-semibold tracking-wider border-b border-white/5 last:border-b-0 cursor-pointer transition-colors ${
                      isActive 
                        ? "text-brand-cyan" 
                        : "text-white/70 hover:text-white"
                    }`}
                  >
                    {link.name}
                  </button>
                );
              })}
              <button
                onClick={() => handleScrollTo("contact")}
                className="mt-2 w-full py-2.5 bg-gradient-to-r from-brand-cyan to-brand-purple rounded-lg font-semibold text-sm text-center text-white cursor-pointer hover:opacity-90 active:scale-95 transition-all shadow-neon-cyan/25 shadow-md"
              >
                Hire Me
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};
