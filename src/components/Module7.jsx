// src/components/Module7.jsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wifi, ArrowLeft, ShieldCheck, ShieldAlert, Lock, Unlock, Terminal, Eye, EyeOff, Zap, Network, CheckCircle2 } from 'lucide-react';

export default function Module7({ onComplete, onBack }) {
  const [password, setPassword] = useState('');
  const [vpnEnabled, setVpnEnabled] = useState(false);
  const [sniffedData, setSniffedData] = useState([]);
  const [isCapturing, setIsCapturing] = useState(false);

  useEffect(() => {
    if (password && isCapturing) {
      const char = password[password.length - 1];
      const displayedChar = vpnEnabled ? Math.random().toString(36).substring(7, 8) : char;
      setSniffedData(prev => [...prev, { char: displayedChar, encrypted: vpnEnabled }].slice(-12));
    }
  }, [password, vpnEnabled, isCapturing]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 cyber-grid p-6 pb-24">
      <div className="max-w-6xl mx-auto">
        <button onClick={onBack} className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-8 group">
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          Back to Hub
        </button>

        <div className="grid lg:grid-cols-12 gap-12">
          {/* Left Column: Theory */}
          <div className="lg:col-span-5 space-y-12 lg:max-h-[85vh] lg:overflow-y-auto pr-6 custom-scrollbar">
            <div className="space-y-6">
              <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center border border-indigo-500/20">
                <Wifi size={32} />
              </div>
              <h1 className="text-5xl font-bold tracking-tight">Public Wi-Fi & Sniffing</h1>
              <p className="text-xl text-slate-400 leading-relaxed">
                Free Wi-Fi comes with a hidden price: your privacy. Without protection, your data is visible to anyone on the same network.
              </p>
            </div>

            <section className="space-y-6">
              <h2 className="text-2xl font-bold flex items-center gap-3 text-indigo-400">
                <Terminal size={24} />
                Packet Sniffing
              </h2>
              <div className="glass-card p-6 rounded-2xl space-y-4">
                <p className="text-sm text-slate-400 leading-relaxed">
                  A <span className="text-slate-100 font-bold italic">Packet Sniffer</span> is a tool that intercepts and logs traffic passing over a digital network. On unencrypted "Open" Wi-Fi, your passwords travel as <span className="text-rose-400 font-bold uppercase">Cleartext</span>.
                </p>
              </div>
            </section>

            <section className="space-y-6">
              <h2 className="text-2xl font-bold flex items-center gap-3 text-indigo-400">
                <Network size={24} />
                The VPN Tunnel
              </h2>
              <p className="text-sm text-slate-400 leading-relaxed">
                A <span className="text-indigo-400 font-bold">VPN (Virtual Private Network)</span> creates an encrypted tunnel between your device and a secure server. Even if a hacker "sniffs" your packets, they see only scrambled, unreadable garbage.
              </p>
            </section>

            <div className="bg-indigo-500/5 border border-indigo-500/10 p-6 rounded-2xl">
              <h3 className="text-xs font-bold uppercase tracking-widest text-indigo-400 mb-2">Man-in-the-Middle (MitM)</h3>
              <p className="text-[10px] text-slate-500 leading-relaxed uppercase tracking-tight font-bold">
                Attackers set up "Evil Twin" hotspots with names like "Free Airport Wi-Fi" to lure victims into their trap.
              </p>
            </div>
          </div>

          {/* Right Column: Interaction Sandbox */}
          <div className="lg:col-span-7 flex flex-col justify-center gap-6">
            <div className="flex items-center justify-between">
              <h2 className="font-bold uppercase tracking-widest text-slate-500 text-xs">Network Interception Lab</h2>
              <button 
                onClick={() => setVpnEnabled(!vpnEnabled)}
                className={`px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2 transition-all border ${
                  vpnEnabled 
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.2)]' 
                  : 'bg-rose-500/10 border-rose-500/30 text-rose-400'
                }`}
              >
                {vpnEnabled ? <ShieldCheck size={14} /> : <ShieldAlert size={14} />}
                {vpnEnabled ? 'VPN ACTIVE' : 'UNPROTECTED'}
              </button>
            </div>

            <div className="grid grid-rows-2 gap-4 h-[550px]">
              {/* Top: The Victim's Device */}
              <div className="glass-card rounded-3xl overflow-hidden border-white/5 relative group">
                <div className="bg-slate-900/80 p-3 border-b border-white/5 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-slate-700" />
                  <div className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Victim's Browser (Public Wi-Fi)</div>
                </div>
                <div className="p-8 flex flex-col items-center justify-center h-full space-y-6">
                  <div className="w-full max-w-xs space-y-4">
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-500 uppercase font-black ml-1">Secure Login</label>
                      <input 
                        type="password"
                        placeholder="TYPE PASSWORD..."
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value);
                          setIsCapturing(true);
                        }}
                        className="w-full bg-slate-950/50 border border-white/10 rounded-xl px-4 py-3 text-sm font-mono tracking-widest focus:border-indigo-500/50 outline-none"
                      />
                    </div>
                    <p className="text-[10px] text-slate-600 italic">Pretend you are logging into your bank on free Wi-Fi.</p>
                  </div>
                </div>
                {!vpnEnabled && (
                  <div className="absolute inset-0 border-2 border-rose-500/20 pointer-events-none animate-pulse-slow" />
                )}
              </div>

              {/* Bottom: The Hacker's Sniffer Terminal */}
              <div className="bg-slate-950 rounded-3xl border border-white/5 overflow-hidden flex flex-col font-mono relative">
                <div className="bg-slate-900/50 p-3 border-b border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Terminal size={14} className="text-indigo-400" />
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Packet Sniffer Console</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[8px] text-emerald-500 uppercase font-bold">Capturing...</span>
                  </div>
                </div>
                <div className="flex-1 p-6 space-y-1 overflow-hidden">
                  <div className="text-[10px] text-indigo-500/50 mb-4">[INFO] Intercepting traffic from IP 192.168.1.42...</div>
                  <div className="flex flex-wrap gap-2">
                    {sniffedData.map((data, i) => (
                      <motion.div 
                        key={i}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className={`w-8 h-10 flex items-center justify-center rounded-lg border text-sm font-black ${
                          data.encrypted 
                          ? 'bg-emerald-500/5 border-emerald-500/10 text-emerald-500/40 italic' 
                          : 'bg-rose-500/10 border-rose-500/20 text-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.1)]'
                        }`}
                      >
                        {data.char}
                      </motion.div>
                    ))}
                  </div>
                  {sniffedData.length === 0 && (
                    <div className="h-full flex items-center justify-center">
                      <p className="text-[10px] text-slate-700 uppercase tracking-widest">Waiting for data transmission...</p>
                    </div>
                  )}
                </div>

                <AnimatePresence>
                  {sniffedData.length >= 10 && (
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="absolute bottom-6 left-6 right-6 p-4 bg-indigo-500 rounded-2xl shadow-xl flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-white">
                          <CheckCircle2 size={24} />
                        </div>
                        <div>
                          <h4 className="text-xs font-black text-slate-950 uppercase tracking-tight">Experiment Complete</h4>
                          <p className="text-[10px] text-slate-950/60 font-bold">You saw how encryption hides data.</p>
                        </div>
                      </div>
                      <button 
                        onClick={() => onComplete('Net Guardian', 7)}
                        className="px-6 py-2 bg-slate-950 text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-slate-900 transition-colors"
                      >
                        Get Badge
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
