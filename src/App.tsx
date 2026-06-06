import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Projects";
import { Experience } from "./components/Experience";
import { GithubStats } from "./components/GithubStats";
import { Achievements } from "./components/Achievements";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { CustomCursor } from "./components/CustomCursor";
import { CommandPalette } from "./components/CommandPalette";
import { Terminal, X, Cpu } from "lucide-react";
import confetti from "canvas-confetti";

const preloaderLogs = [
  "Loading 3D mesh shaders...",
  "Establishing Web3 RPC tunnels...",
  "Instantiating AI agent framework...",
  "De-serializing bento grid geometry...",
  "Unlocking Arish Vijay credentials...",
  "Handshake complete. Booting system."
];

// Preloader Component
const Preloader: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [loadingText, setLoadingText] = useState("Initializing kernel modules...");

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 500);
          return 100;
        }
        
        // Match text with progress
        const textIdx = Math.min(Math.floor((prev / 100) * preloaderLogs.length), preloaderLogs.length - 1);
        setLoadingText(preloaderLogs[textIdx]);
        
        return prev + 4;
      });
    }, 60);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      className="fixed inset-0 bg-[#050816] z-[9999] flex flex-col items-center justify-center p-6 font-mono text-xs select-none"
    >
      <div className="max-w-md w-full space-y-6">
        {/* Terminal Header */}
        <div className="border border-white/10 rounded-xl p-6 bg-[#0b1020]/50 space-y-4">
          <div className="flex items-center justify-between border-b border-white/5 pb-2 text-white/50">
            <span className="flex items-center gap-1.5">
              <Cpu className="w-4 h-4 text-brand-cyan animate-spin" />
              SYSTEM_BOOT_LOG
            </span>
            <span>PORT: 3000</span>
          </div>

          <div className="space-y-1 text-white/70">
            <div>&gt; boot --verbose portfolio_system</div>
            <div className="text-brand-cyan">&gt; {loadingText}</div>
          </div>

          {/* Progress bar */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-[10px] text-white/40">
              <span>DECRYPTING CORE KEYS</span>
              <span>{progress}%</span>
            </div>
            <div className="w-full bg-[#050816] h-1.5 rounded-full overflow-hidden border border-white/5">
              <motion.div 
                className="h-full bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-purple"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const generateMatrixCells = () => {
  return Array.from({ length: 144 }).map(() => ({
    delay: `${Math.random() * 2}s`,
    char1: Math.random() > 0.5 ? "1" : "0",
    char2: Math.random() > 0.5 ? "X" : "Y",
    char3: Math.random() > 0.5 ? "Z" : "W",
    char4: Math.random() > 0.5 ? "0" : "1",
  }));
};

// Konami Code Easter Egg Panel
const EasterEgg: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const [inputText, setInputText] = useState("");
  const [matrixActive, setMatrixActive] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setTimeout(() => {
        setInputText("");
        setMatrixActive(false);
      }, 50);
    }
  }, [isOpen]);

  // Purely generated matrix rain cells to satisfy linter rule against Math.random in rendering lifecycle
  const matrixCells = React.useMemo(() => generateMatrixCells(), []);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black font-mono text-green-400 select-none">
      {matrixActive ? (
        <div 
          onClick={() => setMatrixActive(false)}
          className="absolute inset-0 bg-black flex flex-col items-center justify-center cursor-pointer overflow-hidden p-6"
        >
          {/* Matrix Rain Mock */}
          <div className="absolute inset-0 opacity-20 pointer-events-none text-[10px] grid grid-cols-6 sm:grid-cols-12 gap-2 leading-none overflow-hidden">
            {matrixCells.map((cell, idx) => (
              <div key={idx} className="animate-pulse" style={{ animationDelay: cell.delay }}>
                {cell.char1}
                {cell.char2}
                {cell.char3}
                {cell.char4}
              </div>
            ))}
          </div>

          <div className="relative z-10 text-center space-y-4 max-w-md">
            <div className="text-lg font-bold border border-green-500 p-4 bg-black/60 rounded">
              MATRIX_MATRIX_MATRIX
            </div>
            <p className="text-xs text-green-400/80">
              You are looking into the source grid. Clicking anywhere will revert the debugger.
            </p>
          </div>
        </div>
      ) : (
        <div className="relative w-full max-w-lg border border-green-500 bg-black rounded-lg p-6 sm:p-8 space-y-6 flex flex-col shadow-2xl">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-green-500 hover:text-white border border-green-500 px-2 py-0.5 rounded text-xs cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2 border-b border-green-500 pb-3">
            <Terminal className="w-5 h-5" />
            <span className="font-bold text-sm">SECURITY GRID BYPASS GRANTED</span>
          </div>

          <div className="space-y-3 text-xs leading-relaxed text-green-400/90">
            <p>CONGRATULATIONS AGENT! YOU DECRYPTED THE PORTFOLIO CENTRAL ACCESS GRID.</p>
            <p>Command line console commands available:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Type <span className="font-bold underline">matrix</span> to initialize the cyber rain simulator.</li>
              <li>Type <span className="font-bold underline">unlock</span> to trigger confetti blasts.</li>
              <li>Type <span className="font-bold underline">exit</span> to close the terminal override.</li>
            </ul>
          </div>

          <div className="flex items-center gap-2 bg-green-950/20 border border-green-500/30 p-2.5 rounded text-xs">
            <span>agent@arishvijay:~$</span>
            <input
              type="text"
              className="bg-transparent border-0 outline-none text-green-400 font-mono w-full focus:ring-0"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  const cmd = inputText.trim().toLowerCase();
                  if (cmd === "matrix") {
                    setMatrixActive(true);
                  } else if (cmd === "unlock") {
                    confetti({ particleCount: 100, colors: ["#00FF00"] });
                  } else if (cmd === "exit") {
                    onClose();
                  }
                  setInputText("");
                }
              }}
              autoFocus
            />
          </div>
        </div>
      )}
    </div>
  );
};

function App() {
  const [loading, setLoading] = useState(true);
  const [konamiOpen, setKonamiOpen] = useState(false);

  const handleComplete = React.useCallback(() => setLoading(false), []);

  useEffect(() => {
    // Konami Code sequence: Up, Up, Down, Down, Left, Right, Left, Right, B, A
    const konamiSequence = [
      "ArrowUp", "ArrowUp",
      "ArrowDown", "ArrowDown",
      "ArrowLeft", "ArrowRight",
      "ArrowLeft", "ArrowRight",
      "b", "a"
    ];
    let keyIndex = 0;
    // Key press listener for Konami Code
    const handleKeyDown = (e: KeyboardEvent) => {
      const targetKey = konamiSequence[keyIndex];
      
      // Support case insensitivity for letters
      if (e.key.toLowerCase() === targetKey.toLowerCase() || e.key === targetKey) {
        keyIndex++;
        if (keyIndex === konamiSequence.length) {
          setKonamiOpen(true);
          keyIndex = 0;
        }
      } else {
        keyIndex = 0; // reset sequence on mistake
      }
    };

    // Custom event listener for triggering from the palette
    const triggerEasterEgg = () => {
      setKonamiOpen(true);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("trigger-konami", triggerEasterEgg);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("trigger-konami", triggerEasterEgg);
    };
  }, []);

  return (
    <>
      {/* Background grain noise */}
      <div className="noise-overlay" />

      {/* Preloader */}
      <AnimatePresence>
        {loading && <Preloader onComplete={handleComplete} />}
      </AnimatePresence>

      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative min-h-screen"
        >
          {/* Custom cursor (disabled on mobile) */}
          <CustomCursor />

          {/* Navigation */}
          <Navbar />

          {/* Main Layout Blocks */}
          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <GithubStats />
            <Achievements />
            <Contact />
          </main>

          {/* Footer */}
          <Footer />

          {/* Command Palette dialog (Ctrl + K) */}
          <CommandPalette />

          {/* Easter Egg overlay */}
          <EasterEgg isOpen={konamiOpen} onClose={() => setKonamiOpen(false)} />
        </motion.div>
      )}
    </>
  );
}

export default App;
