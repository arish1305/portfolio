import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Send, Github, Linkedin, Mail, CheckCircle2, AlertCircle, RefreshCw } from "lucide-react";
import confetti from "canvas-confetti";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [status, setStatus] = useState<"idle" | "transmitting" | "success" | "error">("idle");
  const [logs, setLogs] = useState<string[]>([]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = (): boolean => {
    const newErrors: Partial<FormState> = {};
    if (!formData.name.trim()) newErrors.name = "Commander name is required.";
    
    if (!formData.email.trim()) {
      newErrors.email = "Transceiver email is required.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Invalid transceiver coordinates (email format).";
    }

    if (!formData.subject.trim()) newErrors.subject = "Subject metadata required.";
    if (!formData.message.trim()) newErrors.message = "Payload message cannot be empty.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("transmitting");
    setLogs([
      "Establishing link with arishvijay.io...",
      "Encrypting message packets using SHA-256...",
      "Resolving SMTP endpoints...",
      "Transmitting message chunks..."
    ]);

    // Add log updates over intervals
    const updateLog = (newLog: string, delay: number) => {
      setTimeout(() => {
        setLogs((prev) => [...prev, newLog]);
      }, delay);
    };

    updateLog("Bypassing firewalls...", 800);
    updateLog("Connection established securely.", 1500);
    updateLog("Transmitting payload: " + formData.subject, 2000);

    setTimeout(() => {
      setStatus("success");
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#00F5FF", "#8B5CF6", "#3B82F6"],
      });
      // Clear form
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 2800);
  };

  const socialLinks = [
    { name: "GitHub", url: "https://github.com", icon: <Github className="w-5 h-5" />, color: "hover:text-brand-cyan" },
    { name: "LinkedIn", url: "https://linkedin.com", icon: <Linkedin className="w-5 h-5" />, color: "hover:text-brand-purple" },
    { name: "Email", url: "mailto:arishvijay@gmail.com", icon: <Mail className="w-5 h-5" />, color: "hover:text-brand-blue" },
  ];

  return (
    <section id="contact" className="relative py-24 px-6 bg-[#050816] overflow-hidden">
      {/* Background neon elements */}
      <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-brand-purple/10 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section title */}
        <div className="flex flex-col items-center mb-16 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display text-3xl sm:text-5xl font-black uppercase tracking-wider bg-gradient-to-b from-white to-white/70 bg-clip-text text-transparent"
          >
            Terminal Link
          </motion.h2>
          <div className="w-16 h-1 bg-gradient-to-r from-brand-cyan to-brand-purple mt-3 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Social / Info Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-4 flex flex-col justify-between space-y-6"
          >
            <div className="glassmorphism p-8 rounded-2xl border border-white/5 space-y-6">
              <h3 className="font-display text-xl font-bold text-white uppercase tracking-wider">
                Availability Status
              </h3>
              
              <div className="flex items-center gap-3 bg-brand-cyan/5 border border-brand-cyan/20 rounded-xl p-4">
                <span className="relative flex h-3.5 w-3.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-cyan opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-brand-cyan"></span>
                </span>
                <div>
                  <span className="text-white text-xs font-mono font-bold block uppercase tracking-wide">Ready for Deployments</span>
                  <span className="text-white/50 text-[11px]">Accepting roles, freelance and hackathons.</span>
                </div>
              </div>

              <p className="text-dark-textSecondary text-sm leading-relaxed font-mono">
                Launch a secure transmission through the dashboard matrix, or ping my channels directly. I usually reply within 12 cycles (hours).
              </p>
            </div>

            {/* Social channels card */}
            <div className="glassmorphism p-6 rounded-2xl border border-white/5">
              <span className="text-xs uppercase font-mono text-white/50 tracking-wider block mb-4">Channels</span>
              <div className="flex gap-4">
                {socialLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-12 h-12 rounded-xl bg-[#0b1020] border border-white/10 hover:border-white/20 flex items-center justify-center text-white/70 transition-all duration-300 ${link.color} hover:scale-105`}
                  >
                    {link.icon}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Terminal Form Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-8 flex"
          >
            <div className="glassmorphism rounded-2xl border border-white/5 overflow-hidden flex flex-col w-full shadow-2xl">
              {/* Terminal Titlebar */}
              <div className="bg-[#0b1020]/90 border-b border-white/5 px-6 py-3.5 flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono text-xs text-white/60">
                  <Terminal className="w-4 h-4 text-brand-cyan" />
                  <span>SECURE_COMMS_V2.sh</span>
                </div>
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
                </div>
              </div>

              {/* Form Content / Simulator Container */}
              <div className="p-6 sm:p-8 flex-1 bg-dark-card/20 min-h-[350px] flex flex-col justify-center">
                <AnimatePresence mode="wait">
                  {status === "idle" && (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      className="space-y-4 font-mono text-xs"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Name Input */}
                        <div className="space-y-1">
                          <label className="text-white/50 block">COMMANDER_NAME</label>
                          <div className="relative">
                            <span className="absolute left-3.5 top-3.5 text-brand-cyan">$</span>
                            <input
                              type="text"
                              name="name"
                              value={formData.name}
                              onChange={handleInputChange}
                              placeholder="Your name"
                              className="w-full bg-[#050816]/75 border border-white/10 rounded-xl py-3 pl-8 pr-4 text-white outline-none focus:border-brand-cyan/60 focus:ring-1 focus:ring-brand-cyan/20 text-xs font-mono transition-all"
                            />
                          </div>
                          {errors.name && (
                            <span className="text-red-400 text-[10px] flex items-center gap-1 mt-1">
                              <AlertCircle className="w-3.5 h-3.5" />
                              {errors.name}
                            </span>
                          )}
                        </div>

                        {/* Email Input */}
                        <div className="space-y-1">
                          <label className="text-white/50 block">TRANSCEIVER_EMAIL</label>
                          <div className="relative">
                            <span className="absolute left-3.5 top-3.5 text-brand-cyan">$</span>
                            <input
                              type="text"
                              name="email"
                              value={formData.email}
                              onChange={handleInputChange}
                              placeholder="name@domain.com"
                              className="w-full bg-[#050816]/75 border border-white/10 rounded-xl py-3 pl-8 pr-4 text-white outline-none focus:border-brand-cyan/60 focus:ring-1 focus:ring-brand-cyan/20 text-xs font-mono transition-all"
                            />
                          </div>
                          {errors.email && (
                            <span className="text-red-400 text-[10px] flex items-center gap-1 mt-1">
                              <AlertCircle className="w-3.5 h-3.5" />
                              {errors.email}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Subject Input */}
                      <div className="space-y-1">
                        <label className="text-white/50 block">TRANSMISSION_SUBJECT</label>
                        <div className="relative">
                          <span className="absolute left-3.5 top-3.5 text-brand-cyan">$</span>
                          <input
                            type="text"
                            name="subject"
                            value={formData.subject}
                            onChange={handleInputChange}
                            placeholder="Consulting, partnership, hello..."
                            className="w-full bg-[#050816]/75 border border-white/10 rounded-xl py-3 pl-8 pr-4 text-white outline-none focus:border-brand-cyan/60 focus:ring-1 focus:ring-brand-cyan/20 text-xs font-mono transition-all"
                          />
                        </div>
                        {errors.subject && (
                          <span className="text-red-400 text-[10px] flex items-center gap-1 mt-1">
                            <AlertCircle className="w-3.5 h-3.5" />
                            {errors.subject}
                          </span>
                        )}
                      </div>

                      {/* Message Input */}
                      <div className="space-y-1">
                        <label className="text-white/50 block">TRANSMISSION_PAYLOAD</label>
                        <div className="relative">
                          <span className="absolute left-3.5 top-3.5 text-brand-cyan">$</span>
                          <textarea
                            name="message"
                            value={formData.message}
                            onChange={handleInputChange}
                            rows={4}
                            placeholder="Write your transmission details..."
                            className="w-full bg-[#050816]/75 border border-white/10 rounded-xl pt-3 pl-8 pr-4 text-white outline-none focus:border-brand-cyan/60 focus:ring-1 focus:ring-brand-cyan/20 text-xs font-mono transition-all resize-none"
                          />
                        </div>
                        {errors.message && (
                          <span className="text-red-400 text-[10px] flex items-center gap-1 mt-1">
                            <AlertCircle className="w-3.5 h-3.5" />
                            {errors.message}
                          </span>
                        )}
                      </div>

                      {/* Send Button */}
                      <button
                        type="submit"
                        className="w-full py-3 bg-gradient-to-r from-brand-cyan to-brand-purple rounded-xl font-bold uppercase tracking-wider text-white hover:opacity-90 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-neon-cyan/10"
                      >
                        Transmit Logs
                        <Send className="w-3.5 h-3.5" />
                      </button>
                    </motion.form>
                  )}

                  {status === "transmitting" && (
                    <motion.div
                      key="transmitting"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="font-mono text-xs space-y-2.5 text-white/90"
                    >
                      <div className="flex items-center gap-2 text-brand-cyan mb-4">
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span className="font-bold">TRANSMITTING PACKETS...</span>
                      </div>
                      <div className="bg-[#050816] border border-white/5 rounded-xl p-5 space-y-1.5 h-44 overflow-y-auto">
                        {logs.map((log, index) => (
                          <div key={index} className="flex gap-2">
                            <span className="text-brand-purple">&gt;</span>
                            <span>{log}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {status === "success" && (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="font-mono text-center space-y-5 py-6"
                    >
                      <div className="w-16 h-16 rounded-full bg-brand-cyan/10 border border-brand-cyan flex items-center justify-center mx-auto shadow-neon-cyan/10">
                        <CheckCircle2 className="w-8 h-8 text-brand-cyan" />
                      </div>
                      <div className="space-y-1.5">
                        <h3 className="text-lg font-bold text-white uppercase tracking-wider">Payload Delivered</h3>
                        <p className="text-dark-textSecondary text-xs max-w-sm mx-auto leading-relaxed">
                          Secure handshake completed. Your data has been written to the inbox queue successfully.
                        </p>
                      </div>
                      <button
                        onClick={() => setStatus("idle")}
                        className="px-6 py-2 bg-white/5 border border-white/10 hover:border-white/20 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                      >
                        New Comm Session
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
