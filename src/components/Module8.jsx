// src/components/Module8.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Database, ArrowLeft, ShieldCheck, ShieldAlert, Lock, Unlock, FileText, ImageIcon, HardDrive, RotateCcw, AlertCircle, Terminal, Zap, Info } from 'lucide-react';

export default function Module8({ onComplete, onBack }) {
  const [systemState, setSystemState] = useState('healthy'); // healthy, encrypted, recovering, restored
  const [files, setFiles] = useState([
    { id: 1, name: "Family_Photos.jpg", size: "4.2 MB", type: "image", status: "ok" },
    { id: 2, name: "Thesis_Draft_v2.docx", size: "1.8 MB", type: "doc", status: "ok" },
    { id: 3, name: "Financial_Report_2023.pdf", size: "5.5 MB", type: "doc", status: "ok" },
    { id: 4, name: "Project_Assets.zip", size: "128 MB", type: "archive", status: "ok" }
  ]);

  const simulateAttack = () => {
    setSystemState('encrypted');
    setFiles(files.map(f => ({ ...f, name: f.name + ".locked", status: "locked" })));
  };

  const startRecovery = () => {
    setSystemState('recovering');
    setTimeout(() => {
      setSystemState('restored');
      setFiles(files.map(f => ({ ...f, name: f.name.replace(".locked", ""), status: "ok" })));
    }, 3000);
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
              <div className="w-16 h-16 rounded-2xl bg-rose-500/10 text-rose-400 flex items-center justify-center border border-rose-500/20">
                <ShieldAlert size={32} />
              </div>
              <h1 className="text-5xl font-bold tracking-tight">Ransomware Defense</h1>
              <p className="text-xl text-slate-400 leading-relaxed">
                Ransomware encrypts your data and demands payment. The only true defense is a robust backup strategy.
              </p>
            </div>

            <section className="space-y-6">
              <h2 className="text-2xl font-bold flex items-center gap-3 text-rose-400">
                <AlertCircle size={24} />
                The 3-2-1 Strategy
              </h2>
              <div className="glass-card p-6 rounded-2xl space-y-6 border-l-4 border-l-rose-500">
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0 font-black text-rose-400">3</div>
                  <p className="text-sm text-slate-400">Keep at least <span className="text-slate-100 font-bold">three</span> copies of your data.</p>
                </div>
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0 font-black text-rose-400">2</div>
                  <p className="text-sm text-slate-400">Store backups on <span className="text-slate-100 font-bold">two</span> different media types (e.g., local drive + cloud).</p>
                </div>
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0 font-black text-rose-400">1</div>
                  <div className="space-y-2">
                    <p className="text-sm text-slate-400">Keep at least <span className="text-slate-100 font-bold">one</span> copy <span className="text-rose-400 font-bold underline underline-offset-4">Off-Site</span>.</p>
                    <div className="p-3 bg-rose-500/10 border border-rose-500/20 rounded-xl">
                      <p className="text-[10px] text-rose-300 leading-relaxed font-bold uppercase tracking-tight">
                        What does "Off-Site" mean?
                      </p>
                      <p className="text-[10px] text-slate-500 mt-1">
                        It means storing data in a physically separate location (like a different building or the cloud). This protects you if a fire, flood, or a network-wide ransomware attack hits your primary location.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <div className="p-6 rounded-2xl bg-slate-900 border border-white/5 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500">Recovery Best Practice</h3>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                Never pay the ransom. It funds criminal ecosystems and doesn't guarantee your files will be unlocked. Always <span className="text-rose-400 font-bold">Wipe & Restore</span>.
              </p>
            </div>
          </div>

          {/* Right Column: Interaction Sandbox */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold uppercase tracking-widest text-slate-500 text-xs">Sandbox: File Explorer</h2>
              <div className="flex items-center gap-2 text-[10px] font-bold tracking-widest">
                <span className={systemState === 'healthy' ? 'text-emerald-400' : systemState === 'encrypted' ? 'text-rose-400' : 'text-amber-400'}>
                  {systemState.toUpperCase()}
                </span>
                <div className={`w-2 h-2 rounded-full ${systemState === 'healthy' ? 'bg-emerald-500' : systemState === 'encrypted' ? 'bg-rose-500' : 'bg-amber-500 animate-pulse'}`} />
              </div>
            </div>

            <div className="glass-card rounded-[3rem] overflow-hidden shadow-2xl border-white/10 flex flex-col min-h-[500px] bg-slate-900/50">
              {/* Explorer Header */}
              <div className="bg-slate-900/80 p-6 border-b border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
                    <HardDrive size={20} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-200">C:/Users/Guest/Documents</h4>
                    <span className="text-[10px] text-slate-500 font-mono">4 items • NTFS</span>
                  </div>
                </div>
                {systemState === 'healthy' && (
                  <button 
                    onClick={simulateAttack}
                    className="px-4 py-2 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 text-[10px] font-black uppercase tracking-widest border border-rose-500/30 rounded-full transition-all"
                  >
                    Simulate Attack
                  </button>
                )}
              </div>

              {/* File List */}
              <div className="flex-1 p-6 space-y-3">
                {files.map((file) => (
                  <motion.div 
                    key={file.id}
                    layout
                    className={`flex items-center justify-between p-4 rounded-2xl border transition-all ${
                      file.status === 'locked' 
                      ? 'bg-rose-500/5 border-rose-500/20' 
                      : 'bg-white/5 border-white/5'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${file.status === 'locked' ? 'text-rose-500' : 'text-slate-400'}`}>
                        {file.status === 'locked' ? <Lock size={18} /> : file.type === 'image' ? <ImageIcon size={18} /> : <FileText size={18} />}
                      </div>
                      <div>
                        <p className={`text-sm font-bold ${file.status === 'locked' ? 'text-rose-400' : 'text-slate-200'}`}>{file.name}</p>
                        <p className="text-[10px] text-slate-500 font-mono">{file.size}</p>
                      </div>
                    </div>
                    {file.status === 'locked' && (
                      <span className="text-[8px] font-black uppercase tracking-widest bg-rose-500/20 text-rose-500 px-2 py-1 rounded">Locked</span>
                    )}
                  </motion.div>
                ))}

                {systemState === 'encrypted' && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-8 mt-4 bg-rose-500 rounded-[2rem] text-slate-950"
                  >
                    <h3 className="font-black text-xl uppercase tracking-tighter mb-2 italic">YOUR FILES ARE ENCRYPTED</h3>
                    <p className="text-xs font-bold text-rose-950/70 leading-relaxed mb-6">
                      A unique key has been generated for this computer. To decrypt your files, send 0.5 BTC to the address below.
                    </p>
                    <div className="flex gap-4">
                      <button 
                        onClick={() => alert("Warning: Paying does not guarantee file recovery and funds criminal networks.")}
                        className="flex-1 py-3 bg-slate-950 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-900 transition-colors"
                      >
                        Pay Ransom
                      </button>
                      <button 
                        onClick={startRecovery}
                        className="flex-1 py-3 bg-white text-slate-950 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-100 transition-colors flex items-center justify-center gap-2 shadow-xl"
                      >
                        <RotateCcw size={14} />
                        Restore Backup
                      </button>
                    </div>
                  </motion.div>
                )}

                {systemState === 'recovering' && (
                  <div className="py-12 flex flex-col items-center justify-center space-y-6">
                    <div className="w-16 h-16 border-4 border-amber-500/20 border-t-amber-500 rounded-full animate-spin" />
                    <p className="text-[10px] font-black text-amber-500 uppercase tracking-[0.2em]">Restoring from secure cloud vault...</p>
                  </div>
                )}

                {systemState === 'restored' && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-8 mt-4 bg-emerald-500 rounded-[2rem] text-slate-950 flex flex-col items-center text-center space-y-4"
                  >
                    <ShieldCheck size={48} />
                    <div>
                      <h3 className="font-black text-2xl uppercase tracking-tighter">Backup Successful</h3>
                      <p className="text-xs font-bold text-emerald-950/60 leading-relaxed max-w-xs">
                        You successfully bypassed the ransom by restoring your clean, off-site data.
                      </p>
                    </div>
                    <button 
                      onClick={() => onComplete('Recovery Hero', 8)}
                      className="w-full py-4 bg-slate-950 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-900 transition-all shadow-2xl"
                    >
                      Claim Recovery Badge
                    </button>
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
