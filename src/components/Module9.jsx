// src/components/Module9.jsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Key, ArrowLeft, Smartphone, ShieldCheck, CheckCircle2, Lock, Unlock, Timer, RotateCcw, Zap, Fingerprint, ShieldAlert, Terminal, Activity } from 'lucide-react';

export default function Module9({ onComplete, onBack }) {
  const [mfaEnabled, setMfaEnabled] = useState(false);
  const [simulationStep, setSimulationStep] = useState('idle'); // idle, hacking, mfa_prompt, breached, secured
  const [otpInput, setOtpInput] = useState('');
  const [correctOtp, setCorrectOtp] = useState('582 914');
  const [otpError, setOtpError] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  // Cycle OTP code every 30s
  useEffect(() => {
    const interval = setInterval(() => {
      setCorrectOtp(`${Math.floor(100 + Math.random() * 900)} ${Math.floor(100 + Math.random() * 900)}`);
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  const startSimulation = () => {
    setSimulationStep('hacking');
    setOtpError(false);
    setOtpInput('');
    
    // Simulate hacker attempts
    setTimeout(() => {
      if (!mfaEnabled) {
        setSimulationStep('breached');
      } else {
        setSimulationStep('mfa_prompt');
      }
    }, 2500);
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    if (otpInput.replace(/\s+/g, '') === correctOtp.replace(/\s+/g, '')) {
      setSimulationStep('secured');
      setIsCompleted(true);
    } else {
      setOtpError(true);
      setTimeout(() => setOtpError(false), 2000);
    }
  };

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
              <div className="w-16 h-16 rounded-2xl bg-violet-500/10 text-violet-400 flex items-center justify-center border border-violet-500/20">
                <Fingerprint size={32} />
              </div>
              <h1 className="text-5xl font-bold tracking-tight">MFA Mastery</h1>
              <p className="text-xl text-slate-400 leading-relaxed">
                Passwords are the first line of defense, but MFA is the fortress wall. It stops attackers even if they steal your credentials.
              </p>
            </div>

            <section className="space-y-6">
              <h2 className="text-2xl font-bold flex items-center gap-3 text-violet-400">
                <ShieldCheck size={24} />
                Three Security Pillars
              </h2>
              <div className="glass-card p-6 rounded-2xl space-y-4 border-l-4 border-l-violet-500">
                <p className="text-xs text-slate-400 leading-relaxed uppercase tracking-tight font-black">Multi-Factor requires at least two:</p>
                <ul className="space-y-3 text-sm">
                  <li className="flex gap-3 items-center">
                    <span className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-violet-400"><Lock size={14} /></span>
                    <span className="text-slate-300">Something you <span className="text-violet-400 font-bold">Know</span> (PIN)</span>
                  </li>
                  <li className="flex gap-3 items-center">
                    <span className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-violet-400"><Smartphone size={14} /></span>
                    <span className="text-slate-300">Something you <span className="text-violet-400 font-bold">Have</span> (Phone)</span>
                  </li>
                  <li className="flex gap-3 items-center">
                    <span className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-violet-400"><Fingerprint size={14} /></span>
                    <span className="text-slate-300">Something you <span className="text-violet-400 font-bold">Are</span> (Biometrics)</span>
                  </li>
                </ul>
              </div>
            </section>

            <div className="p-6 rounded-2xl bg-violet-500/5 border border-violet-500/10 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-violet-400">Credential Stuffing</h3>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                Hackers use bots to test millions of leaked passwords. Without MFA, their success rate is high. With MFA, it drops to nearly <span className="text-violet-400 font-black">Zero</span>.
              </p>
            </div>
          </div>

          {/* Right Column: Interaction Sandbox */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold uppercase tracking-widest text-slate-500 text-xs">Credential Stuffing Simulator</h2>
              <button 
                onClick={() => { setMfaEnabled(!mfaEnabled); setSimulationStep('idle'); }}
                className={`px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2 transition-all border ${
                  mfaEnabled 
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.2)]' 
                  : 'bg-rose-500/10 border-rose-500/30 text-rose-400'
                }`}
              >
                {mfaEnabled ? <ShieldCheck size={14} /> : <ShieldAlert size={14} />}
                {mfaEnabled ? 'MFA ACTIVE' : 'SFA (VULNERABLE)'}
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-8 h-[550px]">
              {/* Hacker Terminal */}
              <div className="bg-slate-950 rounded-[2.5rem] border border-white/5 flex flex-col font-mono overflow-hidden">
                <div className="bg-slate-900/80 p-4 border-b border-white/5 flex items-center gap-2">
                  <Terminal size={14} className="text-rose-500" />
                  <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Botnet_Console.sh</span>
                </div>
                <div className="flex-1 p-6 space-y-1.5 text-[10px]">
                  {simulationStep === 'idle' && (
                    <div className="text-slate-500">
                      <p className="text-amber-500/60 font-bold tracking-widest"># CLUSTER READY</p>
                      <p className="mt-2">$ lookup --db darkweb_leak_v4 --user victim@mail.com</p>
                      <p className="text-emerald-500/40">&gt;&gt; Found match: [Password_123]</p>
                      <p className="mt-4 text-slate-700 animate-pulse">Waiting for execution command...</p>
                    </div>
                  )}

                  {simulationStep === 'hacking' && (
                    <div className="space-y-1">
                      <p className="text-rose-400"># ATTEMPTING INJECTION...</p>
                      <p className="text-slate-600">$ curl -X POST https://bank.com/api/v1/auth -d "user=victim&pass=Password_123"</p>
                      <motion.p 
                        animate={{ opacity: [0, 1] }} 
                        transition={{ repeat: Infinity, duration: 0.5 }}
                        className="text-cyan-500"
                      >
                        Connecting to remote port 443...
                      </motion.p>
                    </div>
                  )}

                  {simulationStep === 'mfa_prompt' && (
                    <div className="space-y-2">
                      <p className="text-amber-500 font-black tracking-widest underline decoration-rose-500">⚠️ CHALLENGE DETECTED</p>
                      <p className="text-slate-500 italic">HTTP 401: Unauthorized - MFA_TOKEN_REQUIRED</p>
                      <p className="text-rose-400/60">Brute force bypassed. Second factor missing.</p>
                      <p className="text-rose-500 font-bold uppercase mt-4">Hacker is Blocked!</p>
                    </div>
                  )}

                  {simulationStep === 'breached' && (
                    <div className="space-y-2">
                      <p className="text-rose-500 font-black tracking-widest animate-pulse">🚨 LOGIN SUCCESSFUL</p>
                      <p className="text-slate-600">$ account_balance --fetch --transfer all</p>
                      <p className="text-rose-400 font-bold mt-4 underline decoration-rose-500">CRITICAL: Account Fully Drained.</p>
                    </div>
                  )}

                  {simulationStep === 'secured' && (
                    <div className="space-y-2">
                      <p className="text-emerald-400 font-black tracking-widest italic"># ATTACK DEFLECTED</p>
                      <p className="text-slate-600">The server rejected the stolen credentials without the hardware token.</p>
                      <p className="text-emerald-500 font-bold uppercase mt-4">Identity Vault Preserved.</p>
                    </div>
                  )}
                </div>
                {simulationStep === 'idle' && (
                  <div className="p-6 bg-slate-900/50 border-t border-white/5">
                    <button 
                      onClick={startSimulation}
                      className="w-full py-4 bg-rose-500/20 hover:bg-rose-500/30 text-rose-500 border border-rose-500/30 rounded-xl transition-all font-black uppercase tracking-widest text-[10px]"
                    >
                      Execute Breach
                    </button>
                  </div>
                )}
              </div>

              {/* Smartphone View */}
              <div className="flex flex-col items-center justify-center space-y-6">
                <div className={`bg-slate-900 border-4 border-slate-800 rounded-[3rem] p-6 shadow-2xl relative aspect-[9/18] w-full max-w-[240px] mx-auto transition-all ${mfaEnabled ? 'opacity-100' : 'opacity-40 grayscale'}`}>
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-6 bg-slate-800 rounded-b-2xl z-10" />
                  
                  <div className="h-full flex flex-col justify-between py-8 text-center">
                    <div>
                      <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Identity Auth</span>
                    </div>

                    <div className="space-y-6">
                      {simulationStep === 'mfa_prompt' ? (
                        <motion.div 
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="space-y-4"
                        >
                          <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                            <Activity size={24} />
                          </div>
                          <div>
                            <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">Verify Login Code:</p>
                            <div className="text-2xl font-mono font-black text-emerald-400 tracking-widest animate-pulse">
                              {correctOtp}
                            </div>
                          </div>
                          <form onSubmit={handleVerifyOtp} className="space-y-2">
                            <input 
                              type="text" 
                              placeholder="000 000"
                              value={otpInput}
                              onChange={(e) => setOtpInput(e.target.value)}
                              className="w-full bg-slate-950 text-center font-mono py-2 rounded-lg text-xs border border-white/10 focus:border-emerald-500/50 outline-none"
                            />
                            <button type="submit" className="w-full py-2 bg-emerald-500 hover:bg-emerald-600 text-slate-950 text-[10px] font-black uppercase tracking-widest rounded-lg">
                              Authorize
                            </button>
                          </form>
                        </motion.div>
                      ) : simulationStep === 'secured' ? (
                        <motion.div 
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="space-y-2"
                        >
                          <CheckCircle2 size={48} className="text-emerald-500 mx-auto" />
                          <h4 className="text-xs font-black uppercase text-emerald-400">Verified</h4>
                        </motion.div>
                      ) : (
                        <div className="space-y-2 opacity-20">
                          <Lock size={32} className="mx-auto text-slate-700" />
                          <p className="text-[10px] font-bold text-slate-700 uppercase">Idle</p>
                        </div>
                      )}
                    </div>

                    <div className="h-1 w-12 bg-slate-800 mx-auto rounded-full" />
                  </div>
                </div>

                {!mfaEnabled && (
                  <div className="text-center p-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl">
                    <p className="text-[10px] text-rose-500 font-bold uppercase tracking-tight">Your phone is silent.</p>
                    <p className="text-[9px] text-slate-600 mt-1">Hacker bypassed the account without any alarm.</p>
                  </div>
                )}
              </div>
            </div>

            {isCompleted && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-8 p-6 bg-violet-600 rounded-[2rem] text-white flex items-center justify-between shadow-[0_0_50px_rgba(139,92,246,0.3)]"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center">
                    <CheckCircle2 size={28} />
                  </div>
                  <div>
                    <h4 className="font-black uppercase tracking-tight text-xl">MFA Master</h4>
                    <p className="text-[10px] uppercase font-bold opacity-60">Authentication Secured</p>
                  </div>
                </div>
                <button 
                  onClick={() => onComplete('MFA Master', 9)}
                  className="px-8 py-4 bg-slate-950 text-white text-[10px] font-black uppercase tracking-widest rounded-2xl hover:bg-slate-900 transition-colors"
                >
                  Get Badge
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
