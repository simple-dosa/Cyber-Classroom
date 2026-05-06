// src/components/Module1.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { analyzePassword, SHAME_WALL } from '../utils/passwordAnalyzer';
import { Shield, ArrowLeft, CheckCircle2, AlertTriangle, Info, RefreshCw, BookOpen, Skull } from 'lucide-react';

export default function Module1({ onComplete, onBack }) {
  const [password, setPassword] = useState('');
  
  const analysis = analyzePassword(password);
  const isStrong = analysis.score >= 3 && !analysis.isBlacklisted;

  const handleFinish = () => {
    if (isStrong) {
      onComplete('Password Guardian', 2);
    }
  };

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
          {/* Left Column: Academy Theory (Scrollable) */}
          <div className="lg:col-span-7 space-y-12 lg:max-h-[85vh] lg:overflow-y-auto pr-6 custom-scrollbar">
            <div className="space-y-6">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="w-16 h-16 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center border border-emerald-500/20"
              >
                <Shield size={32} />
              </motion.div>
              
              <h1 className="text-5xl font-bold tracking-tight">The Password Guard</h1>
              <p className="text-xl text-slate-400 leading-relaxed">
                Authentication is a system's first line of defense, making it a primary target for malicious actors. 
                To defend the gate, we must understand the math of entropy and the tactics of the adversary.
              </p>
            </div>

            <section className="space-y-6">
              <h2 className="text-2xl font-bold flex items-center gap-3 text-emerald-400">
                <BookOpen size={24} />
                How Hackers Bypass the Gate
              </h2>
              <div className="grid gap-6">
                <div className="glass-card p-6 rounded-2xl border-l-4 border-l-rose-500">
                  <h3 className="font-bold text-lg mb-2">Brute-Force Attacks</h3>
                  <p className="text-sm text-slate-400">Algorithms automatically cycle through every possible combination of letters, numbers, and symbols until they hit the correct one.</p>
                </div>
                <div className="glass-card p-6 rounded-2xl border-l-4 border-l-amber-500">
                  <h3 className="font-bold text-lg mb-2">Dictionary Attacks</h3>
                  <p className="text-sm text-slate-400">Instead of guessing randomly, hackers feed a program a database of common words, phrases, and leaked passwords (like those on our Wall of Shame).</p>
                </div>
                <div className="glass-card p-6 rounded-2xl border-l-4 border-l-blue-500">
                  <h3 className="font-bold text-lg mb-2">Credential Stuffing</h3>
                  <p className="text-sm text-slate-400">Hackers take millions of email/password combinations leaked from previous data breaches and automate login attempts across thousands of other websites, banking on password reuse.</p>
                </div>
              </div>
            </section>

            <section className="space-y-6">
              <h2 className="text-2xl font-bold text-emerald-400">Real-World Threat Data</h2>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="bg-slate-900/50 border border-white/5 p-6 rounded-2xl">
                  <p className="text-4xl font-bold text-rose-500 mb-2">81%</p>
                  <p className="text-xs text-slate-400 uppercase tracking-widest">of data breaches are caused by weak or reused passwords.</p>
                </div>
                <div className="bg-slate-900/50 border border-white/5 p-6 rounded-2xl">
                  <p className="text-4xl font-bold text-amber-500 mb-2">5 sec</p>
                  <p className="text-xs text-slate-400 uppercase tracking-widest">Time to brute-force a simple 8-character lowercase password.</p>
                </div>
              </div>
            </section>

            <section className="space-y-6">
              <h2 className="text-2xl font-bold text-emerald-400">The Science: Shannon Entropy</h2>
              <div className="glass p-8 rounded-3xl space-y-4 font-serif text-slate-300">
                <p>In classical information theory, Shannon Entropy measures the average amount of "surprise" or uncertainty. For passwords, we calculate it using:</p>
                <div className="bg-slate-950 p-6 rounded-xl text-center font-mono text-emerald-400 text-xl border border-white/5">
                  H = L × log₂(R)
                </div>
                <p className="text-sm text-slate-400 italic">Where L is length and R is the size of the character pool.</p>
                <p className="text-sm leading-relaxed">
                  Key Takeaway: Adding length (L) increases entropy exponentially faster than adding complex characters (R). 
                  This is why <span className="text-emerald-400 font-bold">passphrases</span> are the modern standard!
                </p>
              </div>
            </section>

            {/* Wall of Shame Section */}
            <section className="space-y-6 pt-12">
              <h2 className="text-2xl font-bold flex items-center gap-3 text-rose-500">
                <Skull size={24} />
                The Wall of Shame
              </h2>
              <p className="text-slate-400">The most common, leaked, and compromised passwords on Earth. If it's on this wall, it's already cracked.</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {SHAME_WALL.map((p, i) => (
                  <div key={i} className="bg-rose-500/5 border border-rose-500/10 p-3 rounded-lg text-center text-xs font-mono text-rose-400/60">
                    {p}
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Column: Interaction Sandbox (Fixed-ish) */}
          <div className="lg:col-span-5">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-card p-8 rounded-3xl space-y-8 sticky top-24"
            >
              <div className="flex items-center justify-between mb-2">
                <h2 className="font-bold uppercase tracking-widest text-slate-500 text-xs">Sandbox Simulation</h2>
                <div className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[10px] font-bold border border-emerald-500/20">ACTIVE</div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-4 ml-1">Test Credential</label>
                <div className="relative">
                  <input 
                    type="text"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter a password..."
                    className={`w-full bg-slate-950 border ${analysis.isBlacklisted ? 'border-rose-500/50' : 'border-white/10'} rounded-2xl px-6 py-5 text-xl font-mono focus:border-emerald-500/50 outline-none transition-all`}
                  />
                  {analysis.isBlacklisted && (
                    <div className="absolute -bottom-6 left-0 text-[10px] text-rose-500 font-bold uppercase flex items-center gap-1">
                      <AlertTriangle size={12} /> Access Denied: On Wall of Shame!
                    </div>
                  )}
                </div>
              </div>

              {password && (
                <div className="space-y-6 pt-4">
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Crack Time</p>
                      <p className={`text-3xl font-bold ${
                        analysis.isBlacklisted ? 'text-rose-500' : 
                        analysis.score >= 3 ? 'text-emerald-400' : 'text-rose-400'
                      }`}>
                        {analysis.isBlacklisted ? "Instant 💀" : analysis.crackTime}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Entropy</p>
                      <p className="text-xl font-mono">{analysis.entropy.toFixed(1)} bits</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-4 gap-2 h-2">
                    {[1, 2, 3, 4].map(step => (
                      <div key={step} className={`h-full rounded-full transition-all duration-500 ${
                        analysis.isBlacklisted ? 'bg-rose-900/50' :
                        analysis.score >= step 
                          ? analysis.score === 4 ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' :
                            analysis.score === 3 ? 'bg-blue-500' :
                            analysis.score === 2 ? 'bg-amber-500' : 'bg-rose-500'
                          : 'bg-slate-800'
                      }`} />
                    ))}
                  </div>

                  <div className="space-y-2">
                    {analysis.isBlacklisted ? (
                      <div className="flex items-center gap-2 text-xs text-rose-400 bg-rose-500/10 p-3 rounded-xl border border-rose-500/20">
                        <AlertTriangle size={14} />
                        This password is fundamentally compromised. Hackers won't even need to brute-force it.
                      </div>
                    ) : (
                      analysis.improvements.map((imp, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs text-slate-400 bg-white/5 p-2 rounded-lg">
                          <RefreshCw size={12} className="text-blue-400 animate-spin-slow" />
                          {imp}
                        </div>
                      ))
                    )}
                  </div>

                  {isStrong && (
                    <motion.button
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      onClick={handleFinish}
                      className="w-full py-5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black rounded-2xl shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-2 uppercase tracking-widest text-sm"
                    >
                      Complete Training
                      <CheckCircle2 size={18} />
                    </motion.button>
                  )}
                </div>
              )}

              {!password && (
                <div className="h-64 flex flex-col items-center justify-center text-slate-600 border-2 border-dashed border-white/5 rounded-3xl bg-slate-950/20">
                  <Shield size={64} className="mb-4 opacity-10" />
                  <p className="text-sm font-bold uppercase tracking-widest opacity-40">Ready for Input</p>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
