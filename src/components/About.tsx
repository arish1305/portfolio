import React, { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { GraduationCap, Code2, Cpu, ShieldCheck, Database, Award } from "lucide-react";

// CountUp helper component
const Counter: React.FC<{ target: number; duration?: number; decimals?: boolean }> = ({ target, duration = 1.5, decimals = false }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;
    
    let start = 0;
    const end = target;
    const totalSteps = 60;
    const stepTime = (duration * 1000) / totalSteps;
    const increment = (end - start) / totalSteps;

    let step = 0;
    const timer = setInterval(() => {
      step++;
      start += increment;
      if (step >= totalSteps) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, target, duration]);

  return (
    <span ref={ref} className="font-display font-bold text-4xl sm:text-5xl bg-gradient-to-r from-brand-cyan to-brand-blue bg-clip-text text-transparent">
      {decimals ? count.toFixed(1) : Math.round(count)}
    </span>
  );
};

export const About: React.FC = () => {
  const interests = [
    { name: "Artificial Intelligence", desc: "Agentic models, RAG systems, and LLM integrations", icon: <Cpu className="w-5 h-5 text-brand-cyan" /> },
    { name: "Blockchain & Web3", desc: "Smart Contracts, Ethereum networks, and DeFi security", icon: <Database className="w-5 h-5 text-brand-purple" /> },
    { name: "Cybersecurity", desc: "Forensic tracing, secure protocol design, and audits", icon: <ShieldCheck className="w-5 h-5 text-brand-blue" /> },
    { name: "Full Stack Development", desc: "Responsive user interfaces and fast REST APIs", icon: <Code2 className="w-5 h-5 text-brand-cyan" /> },
  ];

  return (
    <section id="about" className="relative py-24 px-6 bg-[#0b1020]/30 overflow-hidden">
      {/* Background radial glows */}
      <div className="absolute top-1/2 left-0 w-[450px] h-[450px] bg-brand-purple/10 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Title */}
        <div className="flex flex-col items-center mb-16 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display text-3xl sm:text-5xl font-black uppercase tracking-wider bg-gradient-to-b from-white to-white/70 bg-clip-text text-transparent"
          >
            About Me
          </motion.h2>
          <div className="w-16 h-1 bg-gradient-to-r from-brand-cyan to-brand-purple mt-3 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Narrative / Education Card */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="glassmorphism p-8 rounded-2xl relative overflow-hidden group border border-white/5 hover:border-brand-cyan/20 transition-all duration-500">
              <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-purple" />
              
              <h3 className="font-display text-xl sm:text-2xl font-bold mb-4 text-white flex items-center gap-2">
                <GraduationCap className="w-6 h-6 text-brand-cyan" />
                Academic Background
              </h3>
              
              <p className="text-dark-textSecondary leading-relaxed mb-6 text-sm sm:text-base">
                I am a passionate technologist specialized in engineering modern smart solutions. 
                My focus lies in building secure, distributed software utilizing blockchain networks 
                alongside autonomous AI agent ecosystems. I am currently pursuing a specialized degree in Blockchain Technology, 
                blending theoretical security and cryptography protocols with practical software deployment.
              </p>

              {/* Education details */}
              <div className="bg-[#050816]/60 rounded-xl p-5 border border-white/5 space-y-3 font-mono">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-1.5">
                  <span className="text-white font-semibold text-sm">B.E. Blockchain Technology</span>
                  <span className="text-brand-purple text-xs">2022 - Present</span>
                </div>
                <div className="text-dark-textSecondary text-xs sm:text-sm">
                  Sathyabama Institute of Science and Technology
                </div>
                <div className="flex items-center gap-2 text-xs pt-1.5">
                  <span className="bg-brand-cyan/15 text-brand-cyan px-2.5 py-1 rounded">CGPA: 7.3</span>
                  <span className="bg-brand-purple/15 text-brand-purple px-2.5 py-1 rounded">Blockchain Spec</span>
                </div>
              </div>
            </div>

            {/* Quick Metrics Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="glassmorphism p-6 rounded-xl text-center border border-white/5">
                <div className="text-xs uppercase font-mono text-white/50 tracking-wider mb-2">Academic CGPA</div>
                <div className="flex justify-center items-baseline gap-1">
                  <Counter target={7.3} decimals={true} />
                  <span className="text-sm font-mono text-white/60">/10</span>
                </div>
              </div>
              <div className="glassmorphism p-6 rounded-xl text-center border border-white/5">
                <div className="text-xs uppercase font-mono text-white/50 tracking-wider mb-2">Projects Engineered</div>
                <div className="flex justify-center items-baseline gap-1">
                  <Counter target={8} />
                  <span className="text-sm font-mono text-white/60">+</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Interests Card */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="glassmorphism p-8 rounded-2xl border border-white/5 hover:border-brand-purple/20 transition-all duration-500 relative">
              <h3 className="font-display text-xl sm:text-2xl font-bold mb-6 text-white flex items-center gap-2">
                <Award className="w-5 h-5 text-brand-purple" />
                Domains of Excellence
              </h3>

              <div className="space-y-5">
                {interests.map((interest, idx) => (
                  <div 
                    key={idx} 
                    className="flex gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors duration-300"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#050816] flex items-center justify-center border border-white/10 shrink-0">
                      {interest.icon}
                    </div>
                    <div>
                      <h4 className="text-white text-sm font-semibold mb-0.5">{interest.name}</h4>
                      <p className="text-dark-textSecondary text-xs">{interest.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
