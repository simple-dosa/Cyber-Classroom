// src/components/Module3.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Key, ArrowLeft, RotateCw, CheckCircle2, Lock, Unlock, Zap, BookOpen, Activity, Share2 } from 'lucide-react';

const CHALLENGES = [
  { encrypted: "KHOOR", decrypted: "HELLO", shift: 3, hint: "A common greeting" },
  { encrypted: "FBEHU", decrypted: "CYBER", shift: 3, hint: "The theme of this class" },
  { encrypted: "VHFXUH", decrypted: "SECURE", shift: 3, hint: "What we want to be" }
];

export default function Module3({ onComplete, onBack }) {
  const [challengeIndex, setChallengeIndex] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [completedChallenges, setCompletedChallenges] = useState(0);
  const [isError, setIsError] = useState(false);

  const current = CHALLENGES[challengeIndex];

  const handleCheck = () => {
    if (userInput.toUpperCase() === current.decrypted) {
      setIsError(false);
      if (challengeIndex < CHALLENGES.length - 1) {
        setChallengeIndex(challengeIndex + 1);
        setUserInput('');
        setCompletedChallenges(c => c + 1);
      } else {
        setCompletedChallenges(CHALLENGES.length);
      }
    } else {
      setIsError(true);
      setTimeout(() => setIsError(false), 500);
    }
  };

  const isFinished = completedChallenges === CHALLENGES.length;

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
          <div className="lg:col-span-6 space-y-12 lg:max-h-[85vh] lg:overflow-y-auto pr-6 custom-scrollbar">
            <div className="space-y-6">
              <div className="w-16 h-16 rounded-2xl bg-purple-500/10 text-purple-400 flex items-center justify-center border border-purple-500/20">
                <Key size={32} />
              </div>
              <h1 className="text-5xl font-bold tracking-tight">The Crypto Crypt</h1>
              <p className="text-xl text-slate-400 leading-relaxed">
                When data travels online, it passes through routers and servers. Without encryption, your private messages are readable by anyone.
              </p>
            </div>

            <section className="space-y-6">
              <h2 className="text-2xl font-bold flex items-center gap-3 text-purple-400">
                <Activity size={24} />
                Data in Transit
              </h2>
              <div className="glass-card p-6 rounded-2xl space-y-4">
                <p className="text-sm text-slate-400">
                  Without encryption, data travels in <span className="text-slate-100 font-bold italic">plaintext</span>. 
                  Attackers use tools called <span className="text-purple-400 font-bold">packet sniffers</span> to intercept and read this data as it hops between servers.
                </p>
              </div>
            </section>

            <section className="space-y-6">
              <h2 className="text-2xl font-bold flex items-center gap-3 text-purple-400">
                <Share2 size={24} />
                Types of Encryption
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-slate-900/50 border border-white/5 p-5 rounded-2xl">
                  <h3 className="font-bold text-white mb-2 flex items-center gap-2"><Lock size={14} className="text-purple-400" /> Symmetric</h3>
                  <p className="text-xs text-slate-400">Sender and receiver share the <span className="text-slate-200">exact same key</span> to lock/unlock data. Fast but risky to share keys.</p>
                </div>
                <div className="bg-slate-900/50 border border-white/5 p-5 rounded-2xl">
                  <h3 className="font-bold text-white mb-2 flex items-center gap-2"><Unlock size={14} className="text-purple-400" /> Asymmetric</h3>
                  <p className="text-xs text-slate-400">Backbone of the web. Uses a <span className="text-slate-200">Public Key</span> to lock and a <span className="text-slate-200">Private Key</span> to unlock.</p>
                </div>
              </div>
            </section>

            <section className="space-y-6">
              <h2 className="text-2xl font-bold text-purple-400">The Caesar Cipher</h2>
              <div className="space-y-4 text-sm text-slate-400 leading-relaxed">
                <p>A historic shift cipher where each letter is moved down the alphabet by a fixed key (shift). It is weak because:</p>
                <ul className="space-y-2 list-disc pl-5">
                  <li><span className="text-slate-100">Tiny Key Space:</span> Only 25 possible keys in English.</li>
                  <li><span className="text-slate-100">Frequency Analysis:</span> Common letters like 'E' and 'T' still appear frequently, revealing the pattern.</li>
                </ul>
              </div>
            </section>
          </div>

          {/* Right Column: Interaction Sandbox */}
          <div className="lg:col-span-6 flex items-center">
            <motion.div 
              animate={isError ? { x: [-5, 5, -5, 5, 0] } : {}}
              className="glass-card p-10 rounded-[3rem] w-full relative overflow-hidden shadow-2xl border-purple-500/10"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-30" />
              
              {!isFinished ? (
                <div className="space-y-10">
                  <div className="text-center">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 bg-slate-950 px-3 py-1 rounded-full border border-white/5">
                      Encrypted Transmission {challengeIndex + 1}
                    </span>
                    <div className="mt-8 flex justify-center gap-3">
                      {current.encrypted.split('').map((char, i) => (
                        <motion.div 
                          key={i + current.encrypted}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.05 }}
                          className="w-12 h-16 bg-slate-950 border border-white/10 rounded-xl flex items-center justify-center text-3xl font-mono font-bold text-purple-400 shadow-[inset_0_0_10px_rgba(0,0,0,0.5)]"
                        >
                          {char}
                        </motion.div>
                      ))}
                    </div>
                    <div className="mt-6 flex items-center justify-center gap-2 text-slate-500">
                      <RotateCw size={14} className="animate-spin-slow" />
                      <span className="text-xs uppercase tracking-widest font-bold">Shift: +3</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="relative">
                      <input 
                        type="text"
                        value={userInput}
                        onChange={(e) => setUserInput(e.target.value.toUpperCase())}
                        onKeyDown={(e) => e.key === 'Enter' && handleCheck()}
                        placeholder="DECRYPT WORD..."
                        className="w-full bg-slate-950/80 border border-white/10 rounded-2xl px-6 py-5 text-center text-xl font-mono tracking-[0.5em] focus:border-purple-500/50 outline-none transition-all placeholder:tracking-normal placeholder:text-slate-700"
                      />
                      <Zap className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-800" size={20} />
                    </div>

                    <button 
                      onClick={handleCheck}
                      className="w-full py-5 bg-purple-500 hover:bg-purple-400 text-slate-950 font-black rounded-2xl shadow-lg shadow-purple-500/20 transition-all uppercase tracking-widest text-sm flex items-center justify-center gap-3"
                    >
                      Initialize Decryption
                      <Unlock size={18} />
                    </button>

                    <button 
                      onClick={() => setShowHint(!showHint)}
                      className="w-full text-[10px] text-slate-500 hover:text-purple-400 transition-colors uppercase tracking-[0.2em] font-bold"
                    >
                      {showHint ? `Hint: ${current.hint}` : "Request Cryptographic Hint"}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-10 space-y-8">
                  <div className="w-24 h-24 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border-4 border-emerald-500/30">
                    <CheckCircle2 size={48} />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold mb-2 uppercase tracking-tighter">Cipher Mastered</h2>
                    <p className="text-slate-400 text-sm">You have secured all hijacked data transmissions.</p>
                  </div>
                  <button 
                    onClick={() => onComplete('Crypto Master', 4)}
                    className="w-full py-5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black rounded-2xl transition-all uppercase tracking-widest"
                  >
                    Award Badge
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
