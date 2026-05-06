// src/components/Dashboard.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { 
  Shield, Mail, Key, Globe, Lock, CheckCircle2, ChevronRight, Award, 
  Newspaper, Smartphone, Wifi, HardDrive, Fingerprint, Info 
} from 'lucide-react';

const modules = [
  { 
    id: 1, 
    title: "Password Guard", 
    desc: "Master the art of credential armor", 
    icon: Shield, 
    color: "emerald",
    badge: "Password Guardian"
  },
  { 
    id: 2, 
    title: "Phish Hunter", 
    desc: "Spot deceptive social engineering", 
    icon: Mail, 
    color: "blue",
    badge: "Phish Hunter"
  },
  { 
    id: 3, 
    title: "Crypto Crypt", 
    desc: "Decode hijacked transmissions", 
    icon: Key, 
    color: "purple",
    badge: "Crypto Master"
  },
  { 
    id: 4, 
    title: "Secure Navigator", 
    desc: "Defend against web spoofing", 
    icon: Globe, 
    color: "orange",
    badge: "Navigator"
  },
  { 
    id: 5, 
    title: "Threat Intel Feed", 
    desc: "Track Zero-Day exploits live", 
    icon: Newspaper, 
    color: "cyan",
    badge: "Threat Scout"
  },
  { 
    id: 6, 
    title: "UPI & SMS Scams", 
    desc: "Block financial manipulation", 
    icon: Smartphone, 
    color: "amber",
    badge: "Scam Shield"
  },
  { 
    id: 7, 
    title: "Public Wi-Fi Sniffing", 
    desc: "Defend against packet sniffing", 
    icon: Wifi, 
    color: "indigo",
    badge: "Net Guardian"
  },
  { 
    id: 8, 
    title: "Ransomware Recovery", 
    desc: "Anatomy of file-locking malware", 
    icon: HardDrive, 
    color: "rose",
    badge: "Recovery Specialist"
  },
  { 
    id: 9, 
    title: "MFA Master", 
    desc: "Beyond single-factor security", 
    icon: Fingerprint, 
    color: "violet",
    badge: "MFA Master"
  }
];

export default function Dashboard({ user, onStartModule, onLogout }) {
  const badges = user.badges || [];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 cyber-grid pb-20">
      {/* Header */}
      <header className="glass sticky top-0 z-50 px-6 py-4 flex justify-between items-center border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400 border border-emerald-500/30">
            <Shield size={24} />
          </div>
          <div>
            <h1 className="text-lg font-bold leading-none">Cyber Classroom</h1>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-1">Institutional Portal</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="text-xs text-slate-400">Academy Identity</p>
            <p className="text-sm font-bold text-emerald-400">{user.username}</p>
          </div>
          <button 
            onClick={onLogout}
            className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-semibold transition-colors border border-white/5"
          >
            Exit System
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 pt-12 space-y-12">
        {/* Mission Vision Hero */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative glass-card p-10 rounded-[3rem] overflow-hidden border-emerald-500/10"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-[100px] -z-10" />
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-black uppercase tracking-widest">
              <Info size={14} />
              Academy Mission
            </div>
            <h2 className="text-4xl font-black tracking-tight leading-tight">
              Bridging the gap between <span className="text-emerald-400">engineering</span> and <span className="text-slate-400 font-normal italic underline decoration-emerald-500/30">human habit.</span>
            </h2>
            <p className="text-lg text-slate-400 leading-relaxed font-medium">
              "At Cyber Classroom, we believe digital defense is not a premium privilege, but a foundational civic skill. Our mission is to bridge the gap between complex security engineering and daily human habits. Through interactive simulators and live threat-intelligence feeds, we empower individuals to transition from passive net-users into actively resilient cyber-aware citizens."
            </p>
          </div>
        </motion.section>

        <div className="flex flex-col md:flex-row gap-12">
          {/* Left Column: Progress & Profile */}
          <div className="w-full md:w-1/3 space-y-8 h-fit md:sticky md:top-28">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass-card p-6 rounded-3xl relative overflow-hidden"
            >
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Award className="text-emerald-400" />
                Badge Shelf
              </h2>
              
              <div className="grid grid-cols-3 gap-3">
                {modules.map(mod => {
                  const hasBadge = badges.includes(mod.badge);
                  return (
                    <div key={mod.id} className={`p-3 rounded-xl border flex flex-col items-center gap-2 transition-all ${
                      hasBadge 
                        ? 'bg-emerald-500/5 border-emerald-500/20 text-emerald-400' 
                        : 'bg-slate-900/50 border-white/5 text-slate-700 grayscale opacity-40'
                    }`}>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center border ${
                        hasBadge ? 'border-emerald-500/30' : 'border-slate-800'
                      }`}>
                        <mod.icon size={16} />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8 space-y-2">
                <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-500">
                  <span>Certification Progress</span>
                  <span className="text-emerald-400">{Math.round((badges.length / modules.length) * 100)}%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden border border-white/5 p-[1px]">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${(badges.length / modules.length) * 100}%` }}
                    className="h-full bg-emerald-500 rounded-full" 
                  />
                </div>
              </div>
            </motion.div>

            <div className="p-6 rounded-3xl bg-blue-500/5 border border-blue-500/10">
              <h3 className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-3">Threat Level: Low</h3>
              <p className="text-[10px] text-slate-500 leading-relaxed uppercase font-bold">Your credential score is above average. Continue training to reach Elite Sentinel status.</p>
            </div>
          </div>

          {/* Right Column: Module Map */}
          <div className="w-full md:w-2/3 space-y-6">
            <div className="mb-8 flex justify-between items-end">
              <div>
                <h2 className="text-3xl font-bold mb-2">Academic Modules</h2>
                <p className="text-slate-400">All modules are open-access. Choose your own learning path.</p>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest block">Available Courses</span>
                <span className="text-2xl font-black text-white">{modules.length}</span>
              </div>
            </div>

            <div className="grid gap-4">
              {modules.map((mod, index) => {
                const isCompleted = badges.includes(mod.badge);
                
                return (
                  <motion.div
                    key={mod.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="group relative p-5 rounded-[2rem] border glass-card hover:border-emerald-500/30 cursor-pointer transition-all duration-500"
                    onClick={() => onStartModule(mod.id)}
                  >
                    <div className="flex items-center gap-6">
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border transition-all duration-500 ${
                        isCompleted ? 'bg-emerald-500/20 border-emerald-500/30 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.2)]' :
                        'bg-white/5 border-white/10 text-white'
                      }`}>
                        <mod.icon size={24} />
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <h3 className="text-lg font-bold group-hover:text-emerald-400 transition-colors">{mod.title}</h3>
                          {isCompleted && <CheckCircle2 size={16} className="text-emerald-400" />}
                        </div>
                        <p className="text-xs text-slate-500 font-medium uppercase tracking-tight">{mod.desc}</p>
                      </div>

                      <div className="w-10 h-10 rounded-full bg-slate-900 text-emerald-400 border border-white/5 flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-slate-950 transition-all duration-300">
                        <ChevronRight size={20} />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
