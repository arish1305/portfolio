import React, { useState, useRef } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { ShieldCheck, Cpu, Brackets, Globe, HardDrive, Settings } from "lucide-react";

interface Skill {
  name: string;
  level: string;
}

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  color: string;
  skills: Skill[];
}

// 3D Tilt Card Component
const TiltCard: React.FC<{ category: SkillCategory }> = ({ category }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  
  // Mouse coordinates relative to card
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = ({ currentTarget, clientX, clientY }: React.MouseEvent) => {
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const x = clientX - left;
    const y = clientY - top;
    
    // Convert to values between -0.5 and 0.5
    const normalizedX = (x / width) - 0.5;
    const normalizedY = (y / height) - 0.5;

    mouseX.set(normalizedX * 24); // max tilt of 12 degrees
    mouseY.set(-normalizedY * 24);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Border hover glow effect variables
  const glowX = useMotionValue(0);
  const glowY = useMotionValue(0);

  const handleGlowMove = ({ currentTarget, clientX, clientY }: React.MouseEvent) => {
    const { left, top } = currentTarget.getBoundingClientRect();
    glowX.set(clientX - left);
    glowY.set(clientY - top);
  };

  const backgroundGlow = useMotionTemplate`
    radial-gradient(
      300px circle at ${glowX}px ${glowY}px,
      ${category.color}15,
      transparent 80%
    )
  `;

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={(e) => {
        handleMouseMove(e);
        handleGlowMove(e);
      }}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: mouseY,
        rotateY: mouseX,
        transformStyle: "preserve-3d",
      }}
      className="glassmorphism p-6 rounded-2xl border border-white/5 relative overflow-hidden group cursor-pointer transition-all duration-300 hover:border-white/10 hover:shadow-lg flex flex-col h-full"
    >
      {/* Glow Overlay */}
      <motion.div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300 opacity-0 group-hover:opacity-100"
        style={{ background: backgroundGlow }}
      />

      <div style={{ transform: "translateZ(30px)" }} className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-xl bg-[#050816] flex items-center justify-center border border-white/10 text-white shadow-sm">
          {category.icon}
        </div>
        <h3 className="font-display text-lg font-bold text-white uppercase tracking-wider">{category.title}</h3>
      </div>

      <div style={{ transform: "translateZ(15px)" }} className="space-y-4 flex-1">
        {category.skills.map((skill, index) => (
          <div key={index} className="space-y-1.5">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-white/80">{skill.name}</span>
              <span className="text-white/40">{skill.level}</span>
            </div>
            {/* Visual Progress Bar */}
            <div className="w-full h-1 bg-[#050816] rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: skill.level }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: index * 0.1 }}
                className="h-full rounded-full"
                style={{
                  background: `linear-gradient(90deg, ${category.color}, #3B82F6)`
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export const Skills: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>("All");

  const categories: SkillCategory[] = [
    {
      title: "AI & Agents",
      icon: <Cpu className="w-5 h-5 text-brand-cyan" />,
      color: "#00F5FF",
      skills: [
        { name: "OpenAI APIs", level: "90%" },
        { name: "LangChain", level: "85%" },
        { name: "AI Agents Architecture", level: "80%" },
        { name: "RAG & Vector Databases", level: "75%" },
      ],
    },
    {
      title: "Blockchain & Web3",
      icon: <ShieldCheck className="w-5 h-5 text-brand-purple" />,
      color: "#8B5CF6",
      skills: [
        { name: "Ethereum Network", level: "85%" },
        { name: "Solidity / Smart Contracts", level: "80%" },
        { name: "Web3.js / Ethers.js", level: "85%" },
        { name: "Security & Auditing", level: "70%" },
      ],
    },
    {
      title: "Languages",
      icon: <Brackets className="w-5 h-5 text-brand-blue" />,
      color: "#3B82F6",
      skills: [
        { name: "Python", level: "90%" },
        { name: "TypeScript / JavaScript", level: "85%" },
        { name: "Java", level: "75%" },
        { name: "C++ / Rust (Basics)", level: "60%" },
      ],
    },
    {
      title: "Frontend UI",
      icon: <Globe className="w-5 h-5 text-brand-cyan" />,
      color: "#00F5FF",
      skills: [
        { name: "React / Next.js", level: "90%" },
        { name: "Tailwind CSS", level: "95%" },
        { name: "Framer Motion / GSAP", level: "80%" },
        { name: "HTML5 & CSS3", level: "95%" },
      ],
    },
    {
      title: "Backend API",
      icon: <HardDrive className="w-5 h-5 text-brand-purple" />,
      color: "#8B5CF6",
      skills: [
        { name: "FastAPI", level: "85%" },
        { name: "Node.js / Express.js", level: "80%" },
        { name: "RESTful Web Services", level: "85%" },
        { name: "SQL & NoSQL Databases", level: "75%" },
      ],
    },
    {
      title: "Tools & DevOps",
      icon: <Settings className="w-5 h-5 text-brand-blue" />,
      color: "#3B82F6",
      skills: [
        { name: "Git & GitHub", level: "90%" },
        { name: "Docker", level: "75%" },
        { name: "VS Code & Terminals", level: "90%" },
        { name: "Vercel / Netlify", level: "85%" },
      ],
    },
  ];

  const filteredCategories = activeTab === "All"
    ? categories
    : categories.filter(cat => cat.title.toLowerCase().includes(activeTab.toLowerCase()) || activeTab.includes(cat.title.split(" ")[0]));

  const tabs = ["All", "AI", "Blockchain", "Languages", "Frontend", "Backend", "Tools"];

  return (
    <section id="skills" className="relative py-24 px-6 bg-[#050816] overflow-hidden">
      {/* Background aurora */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-brand-cyan/10 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center mb-12 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display text-3xl sm:text-5xl font-black uppercase tracking-wider bg-gradient-to-b from-white to-white/70 bg-clip-text text-transparent"
          >
            Skills & Expertise
          </motion.h2>
          <div className="w-16 h-1 bg-gradient-to-r from-brand-cyan to-brand-purple mt-3 rounded-full" />
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12 max-w-2xl mx-auto">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-full text-xs font-mono tracking-wide uppercase transition-all duration-300 border cursor-pointer ${
                activeTab === tab
                  ? "bg-gradient-to-r from-brand-cyan to-brand-blue border-brand-cyan text-white shadow-neon-cyan/20 shadow-md"
                  : "bg-[#0b1020]/40 border-white/5 text-white/60 hover:text-white hover:border-white/20"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 perspective-1000">
          {filteredCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <TiltCard category={category} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
