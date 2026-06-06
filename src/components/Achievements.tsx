import React, { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Layers, Lightbulb, GitCommit, FileBadge } from "lucide-react";

interface Metric {
  label: string;
  value: number;
  suffix: string;
  icon: React.ReactNode;
  color: string;
  desc: string;
}

const AchievementCounter: React.FC<{ target: number; duration?: number }> = ({ target, duration = 2 }) => {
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

  return <span ref={ref}>{Math.round(count)}</span>;
};

export const Achievements: React.FC = () => {
  const metrics: Metric[] = [
    {
      label: "Projects Completed",
      value: 12,
      suffix: "+",
      icon: <Layers className="w-6 h-6" />,
      color: "#00F5FF",
      desc: "Fullstack apps, AI tools & smart contracts",
    },
    {
      label: "Technologies Learned",
      value: 15,
      suffix: "+",
      icon: <Lightbulb className="w-6 h-6" />,
      color: "#8B5CF6",
      desc: "Frameworks, SDKs, APIs and databases",
    },
    {
      label: "GitHub Contributions",
      value: 840,
      suffix: "+",
      icon: <GitCommit className="w-6 h-6" />,
      color: "#3B82F6",
      desc: "Commits, pull requests & code updates",
    },
    {
      label: "Certifications",
      value: 6,
      suffix: "",
      icon: <FileBadge className="w-6 h-6" />,
      color: "#EAB308",
      desc: "Blockchain courses and coding milestones",
    },
  ];

  return (
    <section className="relative py-20 px-6 bg-[#050816] overflow-hidden">
      {/* Glow lines in background */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((metric, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glassmorphism p-6 rounded-2xl border border-white/5 relative overflow-hidden group hover:border-white/10 transition-all duration-300"
            >
              {/* Corner Ambient Glow */}
              <div 
                className="absolute -top-12 -right-12 w-24 h-24 rounded-full opacity-10 group-hover:opacity-20 transition-opacity filter blur-xl"
                style={{ backgroundColor: metric.color }}
              />

              <div 
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 border border-white/10 text-white"
                style={{ 
                  background: `linear-gradient(135deg, ${metric.color}20, ${metric.color}05)`,
                  borderColor: `${metric.color}30`
                }}
              >
                <span style={{ color: metric.color }}>{metric.icon}</span>
              </div>

              <div className="font-display font-black text-3xl sm:text-4xl text-white mb-2 flex items-baseline">
                <AchievementCounter target={metric.value} />
                <span style={{ color: metric.color }}>{metric.suffix}</span>
              </div>

              <h3 className="text-white font-semibold text-sm uppercase tracking-wide mb-1 font-display">
                {metric.label}
              </h3>
              <p className="text-dark-textSecondary text-xs leading-relaxed">
                {metric.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
