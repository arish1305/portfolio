import React, { useEffect, useState, useRef } from "react";
import { Terminal, Search, Hash, Star, Layout, User, Award, ShieldAlert, Laptop } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

interface CommandItem {
  id: string;
  name: string;
  category: string;
  icon: React.ReactNode;
  action: () => void;
}

export const CommandPalette: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  const commands: CommandItem[] = [
    {
      id: "nav-hero",
      name: "Go to Home / Hero",
      category: "Navigation",
      icon: <Laptop className="w-4 h-4 text-brand-cyan" />,
      action: () => scrollTo("hero"),
    },
    {
      id: "nav-about",
      name: "Go to About Me",
      category: "Navigation",
      icon: <User className="w-4 h-4 text-brand-purple" />,
      action: () => scrollTo("about"),
    },
    {
      id: "nav-skills",
      name: "Go to Skills",
      category: "Navigation",
      icon: <Award className="w-4 h-4 text-brand-blue" />,
      action: () => scrollTo("skills"),
    },
    {
      id: "nav-projects",
      name: "Go to Bento Projects",
      category: "Navigation",
      icon: <Layout className="w-4 h-4 text-brand-cyan" />,
      action: () => scrollTo("projects"),
    },
    {
      id: "nav-experience",
      name: "Go to Experience & Education",
      category: "Navigation",
      icon: <Hash className="w-4 h-4 text-brand-purple" />,
      action: () => scrollTo("experience"),
    },
    {
      id: "nav-github",
      name: "Go to GitHub Stats",
      category: "Navigation",
      icon: <Star className="w-4 h-4 text-brand-blue" />,
      action: () => scrollTo("github"),
    },
    {
      id: "nav-contact",
      name: "Go to Contact Terminal",
      category: "Navigation",
      icon: <Terminal className="w-4 h-4 text-brand-cyan" />,
      action: () => scrollTo("contact"),
    },
    {
      id: "easter-egg",
      name: "Trigger Secret Easter Egg",
      category: "Easter Eggs",
      icon: <ShieldAlert className="w-4 h-4 text-red-500 animate-pulse" />,
      action: () => {
        setIsOpen(false);
        // Dispatch custom event to trigger Easter Egg
        window.dispatchEvent(new CustomEvent("trigger-konami"));
      },
    },
  ];

  const filteredCommands = commands.filter((cmd) =>
    cmd.name.toLowerCase().includes(search.toLowerCase()) ||
    cmd.category.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        setSearch("");
        setSelectedIndex(0);
        inputRef.current?.focus();
      }, 50);
    }
  }, [isOpen]);

  useEffect(() => {
    // Keep selected item visible in scroll
    if (listRef.current) {
      const activeEl = listRef.current.children[selectedIndex] as HTMLElement;
      if (activeEl) {
        const listHeight = listRef.current.clientHeight;
        const activeTop = activeEl.offsetTop;
        const activeHeight = activeEl.clientHeight;
        if (activeTop + activeHeight > listRef.current.scrollTop + listHeight) {
          listRef.current.scrollTop = activeTop + activeHeight - listHeight;
        } else if (activeTop < listRef.current.scrollTop) {
          listRef.current.scrollTop = activeTop;
        }
      }
    }
  }, [selectedIndex]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      setIsOpen(false);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filteredCommands.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredCommands.length) % filteredCommands.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (filteredCommands[selectedIndex]) {
        filteredCommands[selectedIndex].action();
      }
    }
  };

  return (
    <>
      {/* Floating Button for command palette (recruiter hint) */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 md:right-10 glassmorphism text-dark-textSecondary hover:text-white px-3 py-2 rounded-lg text-xs font-mono flex items-center gap-2 transition-all shadow-lg hover:shadow-neon-cyan/20 border border-brand-cyan/20 hover:border-brand-cyan/50 hover:scale-105 z-50 cursor-pointer"
      >
        <Terminal className="w-3.5 h-3.5 text-brand-cyan animate-pulse" />
        <span className="hidden sm:inline">Palette</span>
        <kbd className="bg-white/10 px-1.5 py-0.5 rounded text-[10px] text-white">Ctrl+K</kbd>
      </button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[999] flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              onKeyDown={handleKeyDown}
              className="relative w-full max-w-lg glassmorphism-glow rounded-xl overflow-hidden shadow-2xl flex flex-col max-h-[450px]"
            >
              {/* Search Box */}
              <div className="flex items-center px-4 py-3 border-b border-white/10 bg-dark-card/50">
                <Search className="w-5 h-5 text-brand-cyan mr-3" />
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="Type a command or search sections..."
                  className="w-full bg-transparent border-0 outline-none text-white placeholder-white/40 font-mono text-sm focus:ring-0"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setSelectedIndex(0);
                  }}
                />
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-white/40 hover:text-white text-xs font-mono border border-white/10 px-1.5 py-0.5 rounded"
                >
                  ESC
                </button>
              </div>

              {/* Commands List */}
              <div
                ref={listRef}
                className="overflow-y-auto flex-1 p-2 font-mono"
              >
                {filteredCommands.length > 0 ? (
                  filteredCommands.map((cmd, idx) => (
                    <div
                      key={cmd.id}
                      onClick={() => cmd.action()}
                      className={`flex items-center justify-between px-3 py-2.5 rounded-lg cursor-pointer transition-all ${
                        idx === selectedIndex
                          ? "bg-gradient-to-r from-brand-cyan/20 to-brand-purple/20 text-white border-l-4 border-brand-cyan"
                          : "text-white/70 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        {cmd.icon}
                        <span className="text-sm">{cmd.name}</span>
                      </div>
                      <span className="text-[10px] text-white/30 uppercase tracking-wider">
                        {cmd.category}
                      </span>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-white/40 text-sm">
                    No results found for "{search}"
                  </div>
                )}
              </div>

              {/* Console Prompt Info footer */}
              <div className="px-4 py-2 bg-dark-card/80 border-t border-white/5 text-[11px] text-white/50 flex justify-between font-mono">
                <span>Use ↑↓ keys to navigate, [Enter] to run</span>
                <span>SYSTEM VERSION 2035</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
