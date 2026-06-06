import React from "react";
import { motion, useInView } from "framer-motion";
import { GitBranch, GitPullRequest, Star, Layers, Activity } from "lucide-react";

const generateContributions = (total: number) => {
  return Array.from({ length: total }).map(() => {
    // Generate a weighted random level of contributions (0 to 4)
    const rand = Math.random();
    if (rand > 0.85) return 4; // Darkest glow
    if (rand > 0.70) return 3;
    if (rand > 0.50) return 2;
    if (rand > 0.25) return 1;
    return 0; // Off state
  });
};

export const GithubStats: React.FC = () => {
  const containerRef = React.useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  // Mock contribution calendar data (53 weeks * 7 days)
  const columns = 28; // Reduced columns for clean responsive mobile fit
  const rows = 7;
  const totalCells = columns * rows;

  const contributionCells = React.useMemo(() => generateContributions(totalCells), [totalCells]);

  const languages = [
    { name: "Python", percent: 42, color: "#3B82F6", repos: 8 },
    { name: "TypeScript", percent: 35, color: "#00F5FF", repos: 12 },
    { name: "Solidity", percent: 15, color: "#8B5CF6", repos: 5 },
    { name: "Java", percent: 8, color: "#EAB308", repos: 3 },
  ];

  return (
    <section id="github" className="relative py-24 px-6 bg-[#0b1020]/30 overflow-hidden">
      <div className="absolute top-1/2 left-1/4 w-[350px] h-[350px] bg-brand-cyan/10 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10" ref={containerRef}>
        {/* Section title */}
        <div className="flex flex-col items-center mb-16 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display text-3xl sm:text-5xl font-black uppercase tracking-wider bg-gradient-to-b from-white to-white/70 bg-clip-text text-transparent"
          >
            GitHub Analytics
          </motion.h2>
          <div className="w-16 h-1 bg-gradient-to-r from-brand-cyan to-brand-purple mt-3 rounded-full" />
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Calendar Grid Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-8 glassmorphism p-6 sm:p-8 rounded-2xl border border-white/5 flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-4 border-b border-white/5">
                <div className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-brand-cyan" />
                  <span className="font-display font-bold text-white text-base">Contribution Activity</span>
                </div>
                <span className="font-mono text-xs text-white/50">842 Commits past year</span>
              </div>

              {/* Contribution map */}
              <div className="overflow-x-auto pb-4">
                <div className="min-w-[480px]">
                  <div className="grid grid-flow-col gap-1 auto-cols-[12px] md:auto-cols-[14px]">
                    {contributionCells.map((level, idx) => {
                      let bgClass = "bg-white/5";
                      if (level === 1) bgClass = "bg-brand-cyan/20";
                      if (level === 2) bgClass = "bg-brand-cyan/40";
                      if (level === 3) bgClass = "bg-brand-cyan/70 shadow-xs shadow-brand-cyan/20";
                      if (level === 4) bgClass = "bg-brand-cyan shadow-sm shadow-brand-cyan/40";

                      return (
                        <motion.div
                          key={idx}
                          initial={{ scale: 0 }}
                          animate={isInView ? { scale: 1 } : { scale: 0 }}
                          transition={{ duration: 0.3, delay: (idx % columns) * 0.02 }}
                          className={`w-[12px] h-[12px] md:w-[14px] md:h-[14px] rounded-xs cursor-crosshair transition-colors hover:scale-110 duration-200 ${bgClass}`}
                        />
                      );
                    })}
                  </div>
                  <div className="flex justify-end items-center gap-1.5 font-mono text-[9px] text-white/40 mt-3.5 pr-2">
                    <span>Less</span>
                    <div className="w-2.5 h-2.5 bg-white/5 rounded-xs" />
                    <div className="w-2.5 h-2.5 bg-brand-cyan/20 rounded-xs" />
                    <div className="w-2.5 h-2.5 bg-brand-cyan/50 rounded-xs" />
                    <div className="w-2.5 h-2.5 bg-brand-cyan rounded-xs" />
                    <span>More</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Stats Banner */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4 border-t border-white/5 pt-6 mt-4 font-mono">
              <div className="text-center bg-white/3 p-3 rounded-lg border border-white/3">
                <div className="text-[10px] text-white/40 uppercase mb-1">Stars</div>
                <div className="text-sm sm:text-base font-bold text-white flex justify-center items-center gap-1">
                  <Star className="w-3.5 h-3.5 text-brand-purple fill-brand-purple" />
                  38
                </div>
              </div>
              <div className="text-center bg-white/3 p-3 rounded-lg border border-white/3">
                <div className="text-[10px] text-white/40 uppercase mb-1">PRs Merged</div>
                <div className="text-sm sm:text-base font-bold text-white flex justify-center items-center gap-1">
                  <GitPullRequest className="w-3.5 h-3.5 text-brand-cyan" />
                  42
                </div>
              </div>
              <div className="text-center bg-white/3 p-3 rounded-lg border border-white/3">
                <div className="text-[10px] text-white/40 uppercase mb-1">Repositories</div>
                <div className="text-sm sm:text-base font-bold text-white flex justify-center items-center gap-1">
                  <Layers className="w-3.5 h-3.5 text-brand-blue" />
                  28
                </div>
              </div>
            </div>
          </motion.div>

          {/* Languages Breakdown Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="lg:col-span-4 glassmorphism p-6 sm:p-8 rounded-2xl border border-white/5 flex flex-col justify-between"
          >
            <div className="space-y-6">
              <div className="flex items-center gap-2 pb-4 border-b border-white/5">
                <GitBranch className="w-5 h-5 text-brand-purple" />
                <span className="font-display font-bold text-white text-base">Codebase Anatomy</span>
              </div>

              {/* Language Bars */}
              <div className="space-y-4 font-mono text-xs">
                {languages.map((lang, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: lang.color }} />
                        <span className="text-white font-semibold">{lang.name}</span>
                      </div>
                      <span className="text-white/40">{lang.percent}%</span>
                    </div>
                    {/* SVG Segment Bar */}
                    <div className="w-full bg-[#050816] h-2 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${lang.percent}%` } : { width: 0 }}
                        transition={{ duration: 1, delay: idx * 0.1 }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: lang.color }}
                      />
                    </div>
                    <div className="text-[10px] text-white/40 pl-4">
                      {lang.repos} repositories code integration
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Simulated Live Console Log */}
            <div className="bg-[#050816] p-3 rounded-lg border border-white/5 font-mono text-[9px] text-brand-cyan/80 mt-6 select-none">
              <span className="text-white/40">~ arish$</span> git push origin main<br />
              <span className="text-brand-purple">Writing objects: 100% (8/8)</span><br />
              <span>To github.com/arishvijay/trendpilot-ai.git</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
