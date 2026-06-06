import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ParticleUniverse } from "./ParticleUniverse";
import { ArrowRight, Terminal, Send } from "lucide-react";

const roles = [
  "AI Agent Architect",
  "Blockchain Developer",
  "Full Stack Engineer",
  "Smart Contract Auditor",
  "Emerging Tech Innovator",
];

export const Hero: React.FC = () => {
  const name = "ARISH VIJAY";

  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter effect
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const fullText = roles[currentRoleIndex];
    const typingSpeed = isDeleting ? 30 : 80;

    const handleType = () => {
      if (!isDeleting) {
        // Typing
        setCurrentText(fullText.substring(0, currentText.length + 1));
        if (currentText === fullText) {
          // Pause before deleting
          timer = setTimeout(() => setIsDeleting(true), 2000);
          return;
        }
      } else {
        // Deleting
        setCurrentText(fullText.substring(0, currentText.length - 1));
        if (currentText === "") {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
          return;
        }
      }

      timer = setTimeout(handleType, typingSpeed);
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentRoleIndex]);

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  // Letters animate container
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.2 * i },
    }),
  };

  // Individual letter animation
  const childVariants = {
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
      filter: "blur(10px)",
    },
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#050816]"
    >
      {/* 3D Canvas Background */}
      <ParticleUniverse />

      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-grid z-0 opacity-40 pointer-events-none" />

      {/* Radiant Glows in background */}
      <div className="absolute top-1/4 left-1/4 w-[350px] h-[350px] bg-brand-cyan/15 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-brand-purple/15 rounded-full filter blur-[120px] pointer-events-none" />

      {/* Content wrapper */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto flex flex-col items-center">
        {/* Top welcome banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6 px-4 py-1 rounded-full border border-brand-cyan/30 bg-brand-cyan/5 text-brand-cyan text-xs font-mono tracking-widest flex items-center gap-2 uppercase select-none shadow-neon-cyan/10 shadow-sm"
        >
          <span className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse" />
          Welcome to the Future of Code
        </motion.div>

        {/* Cinematic Header */}
        <motion.h1
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="font-display font-black text-5xl sm:text-7xl md:text-8xl tracking-tight select-none mb-4"
        >
          {name.split("").map((letter, index) => (
            <motion.span
              key={index}
              variants={childVariants}
              className={`inline-block ${
                letter === " " ? "mr-4 sm:mr-6" : ""
              } bg-gradient-to-b from-white via-white to-white/60 bg-clip-text text-transparent hover:text-brand-cyan transition-colors duration-300`}
            >
              {letter}
            </motion.span>
          ))}
        </motion.h1>

        {/* Terminal Role Subtitle */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="flex items-center gap-2 text-dark-textSecondary font-mono text-base sm:text-xl md:text-2xl h-10 mb-10 text-center"
        >
          <Terminal className="w-5 h-5 text-brand-purple" />
          <span>I am a </span>
          <span className="font-semibold text-white bg-gradient-to-r from-brand-cyan to-brand-blue bg-clip-text text-transparent">
            {currentText}
          </span>
          <span className="w-2.5 h-5 bg-brand-cyan animate-ping inline-block align-middle ml-1" />
        </motion.div>

        {/* Action Callouts */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2, type: "spring" }}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
        >
          <button
            onClick={() => handleScrollTo("projects")}
            className="group px-8 py-3.5 bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-purple rounded-xl font-bold text-sm text-white tracking-wide uppercase transition-all duration-300 hover:scale-105 hover:shadow-neon-cyan/25 shadow-md flex items-center justify-center gap-2 cursor-pointer"
          >
            Explore Projects
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={() => handleScrollTo("contact")}
            className="group px-8 py-3.5 bg-[#0b1020]/80 hover:bg-[#0b1020] rounded-xl font-bold text-sm text-white tracking-wide uppercase transition-all duration-300 hover:scale-105 border border-white/10 hover:border-brand-purple/50 flex items-center justify-center gap-2 cursor-pointer"
          >
            Contact Me
            <Send className="w-4 h-4 text-brand-purple group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </motion.div>
      </div>

      {/* Down arrow scroll helper */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        onClick={() => handleScrollTo("about")}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-white/40 hover:text-white cursor-pointer select-none transition-colors"
      >
        <span className="text-[10px] uppercase font-mono tracking-widest">Scroll Down</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-5 h-8 border border-white/30 rounded-full flex justify-center p-1"
        >
          <div className="w-1 h-1.5 bg-brand-cyan rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
};
