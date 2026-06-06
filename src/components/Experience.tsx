import React, { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Briefcase, GraduationCap, Calendar, CheckCircle2 } from "lucide-react";

interface TimelineItem {
  type: "experience" | "education";
  title: string;
  subtitle: string;
  date: string;
  metrics?: string;
  bullets: string[];
}

export const Experience: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll position of the timeline container to draw the SVG line
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"]
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const items: TimelineItem[] = [
    {
      type: "experience",
      title: "Full Stack Intern",
      subtitle: "Deepfrog",
      date: "Nov 2024 - Apr 2025",
      bullets: [
        "Architected responsive user interfaces and robust FastAPI backend endpoints.",
        "Engineered scalable database queries and data collection pipelines.",
        "Actively participated in Agile Scrum methodologies, sprints, and code reviews.",
        "Collaborated with senior engineers to deploy containerized codebases."
      ]
    },
    {
      type: "education",
      title: "Bachelor of Engineering in Blockchain Technology",
      subtitle: "Sathyabama Institute of Science and Technology",
      date: "2022 - Present",
      metrics: "CGPA: 7.3",
      bullets: [
        "In-depth research on cryptographic protocols, zero-knowledge proofs, and hashing functions.",
        "Hands-on smart contract deployment on Ethereum and Polygon testnets.",
        "Core study in consensus algorithms, distributed ledgers, and cybersecurity architectures."
      ]
    },
    {
      type: "education",
      title: "Higher Secondary (CBSE)",
      subtitle: "Smt. Ramkuwar Devi Fomra Vivekananda Vidyalaya",
      date: "Graduated 2022",
      metrics: "Percentage: 79%",
      bullets: [
        "Concentrated studies in Mathematics, Computer Science, and Physics.",
        "Built initial programming foundations using Python and Java frameworks."
      ]
    }
  ];

  return (
    <section id="experience" className="relative py-24 px-6 bg-[#050816] overflow-hidden">
      {/* Background glow blobs */}
      <div className="absolute top-1/3 right-0 w-[300px] h-[300px] bg-brand-purple/10 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[300px] h-[300px] bg-brand-cyan/10 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10" ref={containerRef}>
        {/* Section title */}
        <div className="flex flex-col items-center mb-16 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display text-3xl sm:text-5xl font-black uppercase tracking-wider bg-gradient-to-b from-white to-white/70 bg-clip-text text-transparent"
          >
            Timeline
          </motion.h2>
          <div className="w-16 h-1 bg-gradient-to-r from-brand-cyan to-brand-purple mt-3 rounded-full" />
        </div>

        {/* Timeline body wrapper */}
        <div className="relative pl-8 sm:pl-12 space-y-12">
          {/* Vertical Connecting Line (drawn via scroll) */}
          <div className="absolute left-[15px] sm:left-[23px] top-0 bottom-0 w-[2px] bg-white/10" />
          <motion.div 
            style={{ scaleY, originY: 0 }}
            className="absolute left-[15px] sm:left-[23px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-brand-cyan via-brand-blue to-brand-purple" 
          />

          {/* Timeline Cards */}
          {items.map((item, idx) => (
            <div key={idx} className="relative group">
              {/* Floating Node Icon */}
              <div className="absolute -left-[37px] sm:-left-[45px] top-1.5 w-6 h-6 sm:w-10 sm:h-10 rounded-full bg-[#050816] border-2 border-white/20 group-hover:border-brand-cyan flex items-center justify-center transition-colors duration-300 z-10">
                {item.type === "experience" ? (
                  <Briefcase className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-brand-purple" />
                ) : (
                  <GraduationCap className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-brand-cyan" />
                )}
              </div>

              {/* Card Container */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="glassmorphism p-6 sm:p-8 rounded-2xl border border-white/5 group-hover:border-brand-cyan/20 transition-all duration-300 shadow-lg hover:shadow-neon-cyan/5"
              >
                {/* Meta details */}
                <div className="flex flex-col sm:flex-row justify-between sm:items-start gap-2 mb-4">
                  <div>
                    <span className="text-[10px] font-mono font-bold tracking-widest text-brand-cyan uppercase bg-brand-cyan/15 px-2 py-0.5 rounded">
                      {item.type}
                    </span>
                    <h3 className="font-display font-bold text-lg sm:text-xl text-white mt-2">
                      {item.title}
                    </h3>
                    <div className="text-sm font-semibold text-white/70 mt-0.5">
                      {item.subtitle}
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-1.5 font-mono text-xs">
                    <span className="text-white/40 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      {item.date}
                    </span>
                    {item.metrics && (
                      <span className="bg-brand-purple/20 text-brand-purple px-2 py-0.5 rounded font-bold border border-brand-purple/20">
                        {item.metrics}
                      </span>
                    )}
                  </div>
                </div>

                {/* Bullets */}
                <ul className="space-y-2.5">
                  {item.bullets.map((bullet, bulletIdx) => (
                    <li key={bulletIdx} className="flex gap-2.5 items-start text-xs sm:text-sm text-dark-textSecondary leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-brand-cyan shrink-0 mt-0.5 opacity-80" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
