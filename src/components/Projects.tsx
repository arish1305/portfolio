import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link2, Github, Lock, Compass, Sparkles, Calendar, X, Play, ShieldCheck } from "lucide-react";

interface Project {
  name: string;
  description: string;
  longDescription: string;
  tags: string[];
  color: string;
  gridClass: string;
  github?: string;
  live?: string;
  simulatorType: "crypto" | "medilock" | "truthchain" | "trendpilot" | "timetable";
}

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projectsList: Project[] = [
    {
      name: "CryptoTrail",
      description: "Blockchain forensic analysis and transaction tracing platform.",
      longDescription: "A high-fidelity blockchain intelligence dashboard allowing security analysts to trace token flows across wallets, map token mixings, and detect transaction anomalies. Built using FastAPI for analytics endpoints and Web3 client wrappers to parse ledger events in real time.",
      tags: ["Blockchain", "FastAPI", "React", "Web3", "Forensics"],
      color: "#00F5FF",
      gridClass: "md:col-span-4 md:row-span-2 min-h-[350px]",
      github: "https://github.com",
      live: "https://cryptotrail.io",
      simulatorType: "crypto",
    },
    {
      name: "MediLock",
      description: "Blockchain-powered temporary medical consent platform.",
      longDescription: "A decentralized medical consent architecture that leverages smart contracts to grant healthcare providers temporary access permissions to patient records. Implements cryptography to auto-expire consents, protecting patient privacy while remaining HIPAA compliant.",
      tags: ["Blockchain", "Healthcare", "Security", "Solidity"],
      color: "#8B5CF6",
      gridClass: "md:col-span-2 md:row-span-1 min-h-[200px]",
      github: "https://github.com",
      simulatorType: "medilock",
    },
    {
      name: "TruthChain AI",
      description: "AI-generated content detection with blockchain verification.",
      longDescription: "An integration combining Natural Language Processing with cryptographic verification. TruthChain analyzes media blocks to evaluate deepfakes or AI writing, writing proof-of-authenticity hashes into a public ledger to prevent information manipulation.",
      tags: ["AI", "Blockchain", "NLP", "Python"],
      color: "#3B82F6",
      gridClass: "md:col-span-2 md:row-span-1 min-h-[200px]",
      github: "https://github.com",
      simulatorType: "truthchain",
    },
    {
      name: "TrendPilot AI",
      description: "Autonomous AI YouTube content generation system.",
      longDescription: "An autonomous agent ecosystem that scrapes trending topics, formats engaging narratives using LLMs, coordinates text-to-speech audio pipelines, and automates video stitching and rendering for immediate social media publication.",
      tags: ["AI Agents", "Automation", "Content Creation", "Node.js"],
      color: "#00F5FF",
      gridClass: "md:col-span-3 md:row-span-1 min-h-[220px]",
      github: "https://github.com",
      simulatorType: "trendpilot",
    },
    {
      name: "AI Timetable Generator",
      description: "Smart scheduling system using AI optimization algorithms.",
      longDescription: "An educational planning platform utilizing heuristic search and constraints satisfaction algorithms to generate conflict-free academic schedules, optimizing room usage, professor availabilities, and student classes.",
      tags: ["AI", "Optimization", "Education", "FastAPI"],
      color: "#8B5CF6",
      gridClass: "md:col-span-3 md:row-span-1 min-h-[220px]",
      github: "https://github.com",
      simulatorType: "timetable",
    },
  ];

  return (
    <section id="projects" className="relative py-24 px-6 bg-[#0b1020]/30 overflow-hidden">
      {/* Aurora visual */}
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-brand-blue/10 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center mb-16 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display text-3xl sm:text-5xl font-black uppercase tracking-wider bg-gradient-to-b from-white to-white/70 bg-clip-text text-transparent"
          >
            Bento Projects
          </motion.h2>
          <div className="w-16 h-1 bg-gradient-to-r from-brand-cyan to-brand-purple mt-3 rounded-full" />
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6 auto-rows-[minmax(0,_auto)]">
          {projectsList.map((project, idx) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              onClick={() => setSelectedProject(project)}
              className={`${project.gridClass} glassmorphism p-6 sm:p-8 rounded-2xl border border-white/5 hover:border-white/20 transition-all duration-300 hover:scale-[1.01] hover:shadow-2xl flex flex-col justify-between group cursor-pointer relative overflow-hidden`}
            >
              {/* Highlight accent */}
              <div 
                className="absolute top-0 left-0 w-1.5 h-full transition-transform duration-300 scale-y-0 group-hover:scale-y-100 origin-top"
                style={{ backgroundColor: project.color }}
              />

              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div className="w-10 h-10 rounded-xl bg-[#050816] flex items-center justify-center border border-white/10 group-hover:border-white/20 transition-all text-white/70 group-hover:text-white">
                    {project.simulatorType === "crypto" && <Compass className="w-5 h-5 text-brand-cyan" />}
                    {project.simulatorType === "medilock" && <Lock className="w-5 h-5 text-brand-purple" />}
                    {project.simulatorType === "truthchain" && <ShieldCheck className="w-5 h-5 text-brand-blue" />}
                    {project.simulatorType === "trendpilot" && <Sparkles className="w-5 h-5 text-brand-cyan" />}
                    {project.simulatorType === "timetable" && <Calendar className="w-5 h-5 text-brand-purple" />}
                  </div>
                  <span className="text-[10px] font-mono text-white/30 uppercase tracking-widest border border-white/5 bg-[#050816]/50 px-2.5 py-1 rounded-full group-hover:border-white/10 transition-colors">
                    Click to Open
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-brand-cyan group-hover:bg-clip-text transition-all duration-300">
                    {project.name}
                  </h3>
                  <p className="text-dark-textSecondary text-sm mt-2 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-1.5 pt-4 border-t border-white/5">
                {project.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] font-mono bg-white/5 border border-white/5 text-white/70 px-2 py-0.5 rounded"
                  >
                    {tag}
                  </span>
                ))}
                {project.tags.length > 3 && (
                  <span className="text-[10px] font-mono text-brand-cyan px-1 py-0.5">
                    +{project.tags.length - 3} more
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Interactive Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-4xl glassmorphism-glow rounded-2xl overflow-y-auto max-h-[90vh] shadow-2xl flex flex-col md:flex-row border border-brand-cyan/25"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-black/50 border border-white/10 hover:border-white/20 flex items-center justify-center text-white/70 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Details Column */}
              <div className="p-8 md:w-1/2 flex flex-col justify-between border-b md:border-b-0 md:border-r border-white/10">
                <div className="space-y-6">
                  <div>
                    <h3 className="font-display text-3xl font-black text-white">{selectedProject.name}</h3>
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {selectedProject.tags.map((tag) => (
                        <span key={tag} className="text-[10px] font-mono bg-white/5 border border-white/5 text-white/70 px-2 py-0.5 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="text-xs uppercase font-mono text-white/50 tracking-wider">Overview</h4>
                    <p className="text-dark-textSecondary text-sm leading-relaxed">{selectedProject.longDescription}</p>
                  </div>
                </div>

                <div className="flex gap-4 mt-8 pt-6 border-t border-white/5">
                  {selectedProject.github && (
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg border border-white/10 hover:border-white/30 text-white hover:bg-white/5 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer font-mono"
                    >
                      <Github className="w-4 h-4" />
                      Repository
                    </a>
                  )}
                  {selectedProject.live && (
                    <a
                      href={selectedProject.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg bg-gradient-to-r from-brand-cyan to-brand-blue text-[#050816] font-bold text-xs uppercase tracking-wider transition-all cursor-pointer hover:shadow-neon-cyan/30 hover:scale-105 font-mono"
                    >
                      <Link2 className="w-4 h-4" />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>

              {/* Simulator Column */}
              <div className="p-8 md:w-1/2 bg-[#050816] flex flex-col justify-center min-h-[300px]">
                <h4 className="text-xs uppercase font-mono text-white/40 tracking-wider mb-4 flex items-center gap-1.5">
                  <Play className="w-3 h-3 text-brand-cyan animate-pulse" />
                  Interactive Simulator Module
                </h4>
                
                <InteractiveSimulator type={selectedProject.simulatorType} />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

// Component that switches simulator visual modules
const InteractiveSimulator: React.FC<{ type: string }> = ({ type }) => {
  switch (type) {
    case "crypto":
      return <CryptoTrailSimulator />;
    case "medilock":
      return <MedilockSimulator />;
    case "truthchain":
      return <TruthChainSimulator />;
    case "trendpilot":
      return <TrendPilotSimulator />;
    case "timetable":
      return <TimetableSimulator />;
    default:
      return null;
  }
};

// 1. CryptoTrail Forensic Graph Simulator
const CryptoTrailSimulator: React.FC = () => {
  const [step, setStep] = useState(0);
  const steps = [
    { tx: "0x7a2...4f9", amount: "15.4 ETH", status: "Suspicious Origin", from: "TornadoCash Pool", to: "Mixer_01" },
    { tx: "0x89b...3c1", amount: "7.2 ETH", status: "Split Routing", from: "Mixer_01", to: "HotWallet_A" },
    { tx: "0x12c...d94", amount: "7.15 ETH", status: "Final Wash", from: "HotWallet_A", to: "CEX_Binance" },
  ];

  return (
    <div className="space-y-4 font-mono text-xs text-white">
      <div className="bg-[#0b1020] border border-white/5 rounded-xl p-4 space-y-3">
        <div className="flex justify-between items-center text-brand-cyan border-b border-white/10 pb-2">
          <span>TX TRAIL ANALYZER</span>
          <span className="animate-ping font-bold">● LIVE</span>
        </div>
        <div className="space-y-2">
          {steps.slice(0, step + 1).map((s, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white/5 p-2 rounded border-l-2 border-brand-cyan flex flex-col gap-1"
            >
              <div className="flex justify-between text-[10px]">
                <span className="text-white/60">TX: {s.tx}</span>
                <span className="text-red-400 font-bold">{s.status}</span>
              </div>
              <div className="flex justify-between text-xs mt-1">
                <span>{s.from} → {s.to}</span>
                <span className="text-brand-cyan">{s.amount}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="flex justify-between items-center">
        <button
          onClick={() => setStep((prev) => (prev < steps.length - 1 ? prev + 1 : 0))}
          className="px-4 py-2 bg-brand-cyan/15 hover:bg-brand-cyan/25 border border-brand-cyan/40 text-brand-cyan rounded-lg transition-colors cursor-pointer"
        >
          {step === steps.length - 1 ? "Reset Analysis" : "Trace Next Hop"}
        </button>
        <span className="text-[10px] text-white/40">Step {step + 1} of 3</span>
      </div>
    </div>
  );
};

// 2. MediLock Temporary Consent Expiration Simulator
const MedilockSimulator: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState(15);
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    if (!isActive || timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft, isActive]);

  const handleReset = () => {
    setTimeLeft(15);
    setIsActive(true);
  };

  return (
    <div className="space-y-4 font-mono text-xs text-white">
      <div className="bg-[#0b1020] border border-white/5 rounded-xl p-4 space-y-3 relative overflow-hidden">
        {timeLeft === 0 && (
          <div className="absolute inset-0 bg-red-950/80 backdrop-blur-xs flex items-center justify-center flex-col gap-1 z-10">
            <span className="text-red-400 font-bold text-sm">ACCESS CONTRACT EXPIRED</span>
            <span className="text-white/60 text-[10px]">Session keys shredded locally.</span>
          </div>
        )}
        <div className="flex justify-between items-center text-brand-purple border-b border-white/10 pb-2">
          <span>CONSENT PASS</span>
          <span className="text-white/60">PROVIDER: DR. EMILY SMITH</span>
        </div>
        <div className="space-y-2">
          <div className="flex justify-between">
            <span className="text-white/50">Contract Address:</span>
            <span>0x904a...bf1c</span>
          </div>
          <div className="flex justify-between">
            <span className="text-white/50">Target Data:</span>
            <span>MRI_SCANS_2026.enc</span>
          </div>
          <div className="flex justify-between items-center pt-2">
            <span className="text-white/50">Time Remaining:</span>
            <span className="text-lg text-brand-purple font-bold">{timeLeft}s</span>
          </div>
          <div className="w-full bg-[#050816] h-1.5 rounded-full overflow-hidden">
            <div 
              className="h-full bg-brand-purple transition-all duration-1000"
              style={{ width: `${(timeLeft / 15) * 100}%` }}
            />
          </div>
        </div>
      </div>
      <button
        onClick={handleReset}
        className="px-4 py-2 bg-brand-purple/15 hover:bg-brand-purple/25 border border-brand-purple/40 text-brand-purple rounded-lg transition-colors cursor-pointer"
      >
        Renew Temporary Consent (15s)
      </button>
    </div>
  );
};

// 3. TruthChain AI Media Authenticator Simulator
const TruthChainSimulator: React.FC = () => {
  const [text, setText] = useState("");
  const [status, setStatus] = useState<"idle" | "analyzing" | "completed">("idle");
  const [score, setScore] = useState(0);

  const handleAnalyze = () => {
    if (!text.trim()) return;
    setStatus("analyzing");
    setTimeout(() => {
      setStatus("completed");
      // Compute mock authenticity score based on characters
      const score = Math.floor(Math.sin(text.length) * 20 + 75);
      setScore(score);
    }, 1500);
  };

  return (
    <div className="space-y-4 font-mono text-xs text-white">
      <div className="bg-[#0b1020] border border-white/5 rounded-xl p-4 space-y-3">
        <textarea
          placeholder="Paste articles, scripts, or news snippet here..."
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setStatus("idle");
          }}
          className="w-full bg-[#050816] text-white outline-none border border-white/10 rounded-lg p-2.5 text-xs font-mono h-20 resize-none focus:border-brand-blue"
        />

        {status === "analyzing" && (
          <div className="text-center py-4 text-brand-blue animate-pulse">
            Running NLP parsing & validating block hash...
          </div>
        )}

        {status === "completed" && (
          <div className="bg-[#050816] p-3 rounded-lg border border-white/10 space-y-2">
            <div className="flex justify-between items-center">
              <span>Authenticity Index:</span>
              <span className={`text-sm font-bold ${score > 80 ? "text-green-400" : "text-amber-400"}`}>
                {score}% {score > 80 ? "HUMAN WRITTEN" : "AI INFLUENCED"}
              </span>
            </div>
            <div className="flex justify-between text-[10px] text-white/50">
              <span>Merkle Proof:</span>
              <span>0x3d9...90cf</span>
            </div>
            <div className="flex justify-between text-[10px] text-white/50">
              <span>Ledger Status:</span>
              <span className="text-green-400">Verified Block #409,112</span>
            </div>
          </div>
        )}
      </div>

      <button
        disabled={!text.trim() || status === "analyzing"}
        onClick={handleAnalyze}
        className="px-4 py-2 bg-brand-blue/20 hover:bg-brand-blue/30 border border-brand-blue/50 text-brand-blue rounded-lg transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
      >
        Verify Content Origin
      </button>
    </div>
  );
};

// 4. TrendPilot AI Script Generator Simulator
const TrendPilotSimulator: React.FC = () => {
  const [topic, setTopic] = useState("AI Agents");
  const [pipeline, setPipeline] = useState<string[]>([]);
  const [running, setRunning] = useState(false);

  const runPipeline = () => {
    setRunning(true);
    setPipeline([]);
    
    const steps = [
      "Scraping trending algorithms for: " + topic,
      "LLM script creation completed (350 words)",
      "TTS audio generation finalized (voice: Aura-Male)",
      "Merging background B-roll and subtitles",
      "Video compiled & uploaded to YouTube!"
    ];

    steps.forEach((step, idx) => {
      setTimeout(() => {
        setPipeline((prev) => [...prev, step]);
        if (idx === steps.length - 1) setRunning(false);
      }, (idx + 1) * 800);
    });
  };

  return (
    <div className="space-y-4 font-mono text-xs text-white">
      <div className="bg-[#0b1020] border border-white/5 rounded-xl p-4 space-y-3">
        <div className="flex items-center gap-2">
          <span>Topic:</span>
          <select 
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            disabled={running}
            className="bg-[#050816] text-white border border-white/10 rounded px-2 py-1 text-xs outline-none"
          >
            <option value="AI Agents">AI Agents</option>
            <option value="Web3 Security">Web3 Security</option>
            <option value="Dev Workflow">Dev Workflow</option>
          </select>
        </div>

        <div className="bg-[#050816] p-3 rounded-lg border border-white/5 min-h-[120px] space-y-2 flex flex-col justify-center">
          {pipeline.length === 0 && !running && (
            <div className="text-center text-white/30 text-[10px]">
              Select a topic and run the autonomous agent pipeline.
            </div>
          )}
          {pipeline.map((step, idx) => (
            <div key={idx} className="flex gap-2 items-center text-[10px]">
              <span className="text-brand-cyan font-bold">✓</span>
              <span>{step}</span>
            </div>
          ))}
          {running && (
            <div className="w-4 h-4 border-2 border-brand-cyan border-t-transparent rounded-full animate-spin mx-auto mt-2" />
          )}
        </div>
      </div>

      <button
        disabled={running}
        onClick={runPipeline}
        className="px-4 py-2 bg-brand-cyan/15 hover:bg-brand-cyan/25 border border-brand-cyan/40 text-brand-cyan rounded-lg transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
      >
        Execute Agent Pipeline
      </button>
    </div>
  );
};

// 5. AI Timetable Generator Simulator
const TimetableSimulator: React.FC = () => {
  const [schedule, setSchedule] = useState<{ day: string; course: string; room: string }[]>([]);
  const [generating, setGenerating] = useState(false);

  const generate = () => {
    setGenerating(true);
    setSchedule([]);
    setTimeout(() => {
      setSchedule([
        { day: "Mon / Wed", course: "Advanced AI Agents", room: "Hall B" },
        { day: "Tue / Thu", course: "Smart Contract Audit", room: "Lab 3" },
        { day: "Friday", course: "Distributed Consensus", room: "Seminar Hall" },
      ]);
      setGenerating(false);
    }, 1500);
  };

  return (
    <div className="space-y-4 font-mono text-xs text-white">
      <div className="bg-[#0b1020] border border-white/5 rounded-xl p-4 space-y-3">
        <div className="flex justify-between items-center text-brand-purple border-b border-white/10 pb-2">
          <span>OPTIMIZED TIMETABLE</span>
          <span>FITNESS: 98%</span>
        </div>

        {generating && (
          <div className="text-center py-6 text-brand-purple animate-pulse">
            Solving Constraint Satisfaction Matrix...
          </div>
        )}

        {!generating && schedule.length === 0 && (
          <div className="text-center text-white/30 text-[10px] py-4">
            Click generate to run scheduling heuristics.
          </div>
        )}

        {schedule.length > 0 && (
          <div className="space-y-2">
            {schedule.map((sch, idx) => (
              <div key={idx} className="flex justify-between bg-[#050816] p-2 rounded border border-white/5">
                <span className="text-brand-purple">{sch.day}</span>
                <span className="font-semibold text-white">{sch.course}</span>
                <span className="text-white/40">{sch.room}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <button
        disabled={generating}
        onClick={generate}
        className="px-4 py-2 bg-brand-purple/15 hover:bg-brand-purple/25 border border-brand-purple/40 text-brand-purple rounded-lg transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
      >
        Optimize Schedule
      </button>
    </div>
  );
};
