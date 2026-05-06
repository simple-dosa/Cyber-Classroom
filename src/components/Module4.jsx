// src/components/Module4.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, ArrowLeft, ShieldCheck, ShieldAlert, CheckCircle2, Lock, Unlock, AlertTriangle, ExternalLink, Zap, Wifi } from 'lucide-react';

const SITES = [
  {
    url: "https://amazon.com",
    title: "Amazon Official",
    isSafe: true,
    cues: ["Uses HTTPS (Padlock)", "Correct spelling", "Valid security certificate"]
  },
  {
    url: "http://micros0ft-security.net/verify",
    title: "Microsoft Support",
    isSafe: false,
    cues: ["Uses HTTP (Unsecured)", "Number '0' instead of 'o'", "Unofficial domain extension (.net)"]
  },
  {
    url: "https://accounts.google.verify-check.com",
    title: "Google Login",
    isSafe: false,
    cues: ["Domain is verify-check.com, not google.com", "Subdomain spoofing", "Suspicious URL structure"]
  },
  {
    url: "https://github.com",
    title: "GitHub Home",
    isSafe: true,
    cues: ["Verified company domain", "Valid HTTPS", "No suspicious parameters"]
  }
];

export default function Module4({ onComplete, onBack }) {
  const [index, setIndex] = useState(0);
  const [results, setResults] = useState([]);
  const [showFeedback, setShowFeedback] = useState(false);

  const current = SITES[index];

  const handleChoice = (choice) => {
    const correct = choice === current.isSafe;
    setResults([...results, correct]);
    setShowFeedback(true);
  };

  const handleNext = () => {
    setShowFeedback(false);
    if (index < SITES.length - 1) {
      setIndex(index + 1);
    }
  };

  const correctCount = results.filter(r => r).length;
  const isFinished = results.length === SITES.length;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 cyber-grid p-6 pb-24">
      <div className="max-w-6xl mx-auto">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-8 group"
        >
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          Back to Hub
        </button>

        <div className="grid lg:grid-cols-12 gap-12">
          {/* Left Column: Theory */}
          <div className="lg:col-span-5 space-y-12 lg:max-h-[85vh] lg:overflow-y-auto pr-6 custom-scrollbar">
            <div className="space-y-6">
              <div className="w-16 h-16 rounded-2xl bg-orange-500/10 text-orange-400 flex items-center justify-center border border-orange-500/20">
                <Globe size={32} />
              </div>
              <h1 className="text-5xl font-bold tracking-tight">The Secure Navigator</h1>
              <p className="text-xl text-slate-400 leading-relaxed">
                Web browsing is the primary vector for modern attacks. Identifying a secure connection is your most vital skill.
              </p>
            </div>

            <section className="space-y-6">
              <h2 className="text-2xl font-bold flex items-center gap-3 text-orange-400">
                <Lock size={24} />
                HTTPS: Locking Your Connection
              </h2>
              <div className="space-y-4 text-sm text-slate-400 leading-relaxed">
                <div className="bg-slate-900/50 p-4 rounded-xl border border-white/5 space-y-2">
                  <p><span className="text-rose-400 font-bold">HTTP (Insecure):</span> Data travels in plaintext. Snooper can read your passwords.</p>
                  <p><span className="text-emerald-400 font-bold">HTTPS (Secure):</span> Data is encrypted before sending. Private and authenticated.</p>
                </div>
                <p>The <span className="text-slate-100 font-bold italic">SSL/TLS Handshake</span> is a protocol where your browser and the server verify certificates and establish a secure, encrypted tunnel before any data is sent.</p>
              </div>
            </section>

            <section className="space-y-6">
              <h2 className="text-2xl font-bold flex items-center gap-3 text-orange-400">
                <Wifi size={24} />
                Man-in-the-Middle (MitM)
              </h2>
              <div className="glass-card p-6 rounded-2xl border-l-4 border-l-orange-500">
                <p className="text-sm text-slate-400">
                  If you use public Wi-Fi without HTTPS, a nearby hacker can run a packet sniffer to intercept and copy everything you type—including credit card numbers.
                </p>
              </div>
            </section>

            <section className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500">Navigator's Checklist</h3>
              <ul className="space-y-3 text-xs text-slate-400">
                <li className="flex items-start gap-2"><CheckCircle2 size={14} className="text-emerald-500 mt-0.5" /> Check for the Padlock icon.</li>
                <li className="flex items-start gap-2"><CheckCircle2 size={14} className="text-emerald-500 mt-0.5" /> Verify the TLD (e.g., .com vs .xyz).</li>
                <li className="flex items-start gap-2"><CheckCircle2 size={14} className="text-emerald-500 mt-0.5" /> Watch for character substitutions (0 vs o).</li>
              </ul>
            </section>
          </div>

          {/* Right Column: Interaction Sandbox */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold uppercase tracking-widest text-slate-500 text-xs">Sandbox: URL Inspection</h2>
              <span className="text-[10px] bg-orange-500/10 text-orange-400 px-3 py-1 rounded-full border border-orange-500/20 uppercase font-bold tracking-widest">
                Site {index + 1}/{SITES.length}
              </span>
            </div>

            <div className="glass-card rounded-[2.5rem] overflow-hidden shadow-2xl border-white/10">
              {/* Browser Header UI */}
              <div className="bg-slate-900/80 p-4 border-b border-white/5 flex items-center gap-4">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-rose-500/50" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/50" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/50" />
                </div>
                <div className="flex-1 bg-slate-950 border border-white/5 rounded-xl py-2 px-4 flex items-center gap-3 text-xs font-mono">
                  {current.url.startsWith('https') ? <Lock size={14} className="text-emerald-500 shrink-0" /> : <Unlock size={14} className="text-rose-500 shrink-0" />}
                  <span className={`truncate ${current.url.startsWith('https') ? 'text-slate-300' : 'text-rose-400 font-bold'}`}>{current.url}</span>
                </div>
              </div>

              {/* Simulated Website Content */}
              <div className="h-[320px] bg-slate-950/40 flex flex-col items-center justify-center p-12 text-center space-y-6">
                <div className="w-20 h-20 bg-white/5 rounded-3xl flex items-center justify-center text-slate-500 border border-white/5 shadow-inner">
                  <Globe size={40} className="opacity-10" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white mb-2">{current.title}</h2>
                  <p className="text-sm text-slate-500 max-w-sm mx-auto">
                    Please authenticate to synchronize your cloud environment. Your connection is encrypted.
                  </p>
                </div>
                <div className="w-full max-w-xs space-y-2 opacity-30">
                  <div className="h-10 bg-white/5 rounded-xl w-full" />
                  <div className="h-10 bg-emerald-500/10 rounded-xl w-full" />
                </div>
              </div>

              {/* Interaction Bar */}
              <div className="p-8 border-t border-white/5 bg-slate-900/50">
                <AnimatePresence mode="wait">
                  {!showFeedback ? (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="flex flex-col sm:flex-row gap-4"
                    >
                      <button 
                        onClick={() => handleChoice(true)}
                        className="flex-1 py-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black rounded-2xl flex items-center justify-center gap-3 transition-all uppercase tracking-widest text-xs"
                      >
                        <ShieldCheck size={20} />
                        Verified Safe
                      </button>
                      <button 
                        onClick={() => handleChoice(false)}
                        className="flex-1 py-4 bg-rose-500 hover:bg-rose-400 text-slate-950 font-black rounded-2xl flex items-center justify-center gap-3 transition-all uppercase tracking-widest text-xs"
                      >
                        <ShieldAlert size={20} />
                        Flag Suspicious
                      </button>
                    </motion.div>
                  ) : (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="space-y-6"
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border-2 shrink-0 ${
                          results[results.length-1] ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 'bg-rose-500/10 border-rose-500/20 text-rose-400'
                        }`}>
                          {results[results.length-1] ? <CheckCircle2 size={32} /> : <AlertTriangle size={32} />}
                        </div>
                        <div>
                          <h3 className="font-bold text-xl leading-none mb-2">
                            {results[results.length-1] ? "Excellent Analysis" : "Inspection Failed"}
                          </h3>
                          <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">Security Breakdown:</p>
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-3 gap-3">
                        {current.cues.map((cue, i) => (
                          <div key={i} className="text-[10px] uppercase tracking-tighter font-black bg-white/5 border border-white/5 p-3 rounded-xl text-slate-400 text-center flex items-center justify-center leading-tight">
                            {cue}
                          </div>
                        ))}
                      </div>

                      <button 
                        onClick={index < SITES.length - 1 ? handleNext : () => correctCount >= 3 ? onComplete('Navigator', 5) : setResults([])}
                        className="w-full py-5 bg-blue-500 hover:bg-blue-400 text-slate-950 font-black rounded-2xl transition-all uppercase tracking-widest text-sm shadow-lg shadow-blue-500/20"
                      >
                        {index < SITES.length - 1 ? "Next Inspection" : (correctCount >= 3 ? "Graduate & Get Badge" : "Retry Course")}
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
