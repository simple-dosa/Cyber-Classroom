// src/App.jsx
import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Auth from './components/Auth';
import Module1 from './components/Module1';
import Module2 from './components/Module2';
import Module3 from './components/Module3';
import Module4 from './components/Module4';
import Module5 from './components/Module5';
import Module6 from './components/Module6';
import Module7 from './components/Module7';
import Module8 from './components/Module8';
import Module9 from './components/Module9';
import { Shield, ShieldAlert, CheckCircle2, Award, Info, Lock, ChevronRight, Activity, Terminal } from 'lucide-react';

export default function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [activeView, setActiveView] = useState('dashboard'); // auth, dashboard, mod1...mod9
  const [moduleStartTime, setModuleStartTime] = useState(null);
  const [userProfile, setUserProfile] = useState({
    username: '',
    fullName: '',
    completedModules: {}, // { moduleId: durationInSeconds }
    certNameChanges: 0,
    certClaimed: false
  });
  
  const [certName, setCertName] = useState('');
  const [showCertificate, setShowCertificate] = useState(false);
  const [showLevel2Alert, setShowLevel2Alert] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Load user session on boot
  useEffect(() => {
    const activeUsername = localStorage.getItem('currentUser');
    if (activeUsername) {
      const storedData = localStorage.getItem(`user_${activeUsername}`);
      if (storedData) {
        const parsed = JSON.parse(storedData);
        // Migrating old badge system to new completedModules system if necessary
        if (parsed.badges && !parsed.completedModules) {
          const legacyModules = {};
          parsed.badges.forEach(badge => {
            // Mapping badges to IDs for migration
            const modMap = {
              "Password Guardian": 1, "Phish Hunter": 2, "Crypto Master": 3, 
              "Navigator": 4, "Threat Scout": 5, "Scam Shield": 6, 
              "Net Guardian": 7, "Recovery Specialist": 8, "MFA Master": 9
            };
            if (modMap[badge]) legacyModules[modMap[badge]] = 60; // Default 1 min for legacy
          });
          parsed.completedModules = legacyModules;
        }
        setUserProfile(parsed);
        setCurrentUser(activeUsername);
        setActiveView('dashboard');
      }
    }
    setIsLoading(false);
  }, []);

  const handleLoginSuccess = (userData) => {
    // Ensure completedModules exists
    const data = { ...userData, completedModules: userData.completedModules || {} };
    setUserProfile(data);
    setCertName(data.fullName || data.username);
    setCurrentUser(data.username);
    setActiveView('dashboard');
    localStorage.setItem('currentUser', data.username);
    localStorage.setItem(`user_${data.username}`, JSON.stringify(data));
  };

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    setCurrentUser(null);
    setActiveView('auth');
  };

  const handleOpenModule = (id) => {
    setModuleStartTime(Date.now());
    setActiveView(`mod${id}`);
  };

  const handleCompleteModule = (badgeName, moduleId) => {
    if (!moduleStartTime) return;
    
    const timeSpent = Math.max(1, Math.floor((Date.now() - moduleStartTime) / 1000));
    
    const updatedProfile = { ...userProfile };
    updatedProfile.completedModules = {
      ...(updatedProfile.completedModules || {}),
      [moduleId]: timeSpent
    };
    
    // Also keep badges array for backwards compatibility if needed
    if (!updatedProfile.badges) updatedProfile.badges = [];
    if (!updatedProfile.badges.includes(badgeName)) {
      updatedProfile.badges.push(badgeName);
    }

    setUserProfile(updatedProfile);
    localStorage.setItem(`user_${updatedProfile.username}`, JSON.stringify(updatedProfile));
    setModuleStartTime(null);
    setActiveView('dashboard');
  };

  const formatDuration = (totalSeconds) => {
    if (totalSeconds === undefined) return '';
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return minutes > 0 ? `${minutes}m ${seconds}s` : `${seconds}s`;
  };

  const totalTimeSeconds = Object.values(userProfile.completedModules || {}).reduce((a, b) => a + b, 0);
  const completedCount = Object.keys(userProfile.completedModules || {}).length;
  const allBadgesClaimed = completedCount === 9;

  const modules = [
    { id: 1, title: "Password Guard", icon: Shield, badge: "Password Guardian", desc: "Master the art of credential armor", color: "emerald" },
    { id: 2, title: "Phish Hunter", icon: ShieldAlert, badge: "Phish Hunter", desc: "Spot deceptive social engineering", color: "blue" },
    { id: 3, title: "Crypto Crypt", icon: Lock, badge: "Crypto Master", desc: "Decode hijacked transmissions", color: "purple" },
    { id: 4, title: "Secure Navigator", icon: Shield, badge: "Navigator", desc: "Defend against web spoofing", color: "orange" },
    { id: 5, title: "Threat Intel Feed", icon: Activity, badge: "Threat Scout", desc: "Track Zero-Day exploits live", color: "cyan" },
    { id: 6, title: "UPI & SMS Scams", icon: ShieldAlert, badge: "Scam Shield", desc: "Block financial manipulation", color: "amber" },
    { id: 7, title: "Public Wi-Fi Sniffing", icon: Shield, badge: "Net Guardian", desc: "Defend against packet sniffing", color: "indigo" },
    { id: 8, title: "Ransomware Recovery", icon: Lock, badge: "Recovery Specialist", desc: "Anatomy of file-locking malware", color: "rose" },
    { id: 9, title: "MFA Master", icon: CheckCircle2, badge: "MFA Master", desc: "Beyond single-factor security", color: "violet" },
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin" />
      </div>
    );
  }

  if (activeView === 'auth' || !currentUser) {
    return <Auth onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-emerald-500/30 selection:text-emerald-400 font-sans print:bg-white print:text-black">
      
      {/* Header (Dashboard Only) */}
      {activeView !== 'auth' && (
        <header className="px-4 sm:px-10 py-4 sm:py-6 flex justify-between items-center border-b border-white/5 sticky top-0 bg-slate-950/80 backdrop-blur-xl z-50">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <ShieldCheck className="text-slate-950" size={20} />
            </div>
            <div>
              <h1 className="text-base sm:text-xl font-black tracking-tighter uppercase italic">Cyber Class</h1>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <p className="text-[8px] sm:text-[10px] font-mono text-emerald-500 tracking-widest uppercase">System Active</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="text-right hidden xs:block">
              <p className="text-[8px] sm:text-xs text-slate-400">Academy Identity</p>
              <p className="text-[10px] sm:text-sm font-bold text-emerald-400 truncate max-w-[100px] sm:max-w-none">{userProfile.fullName || currentUser}</p>
            </div>
            <button 
              onClick={handleLogout}
              className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg bg-white/5 hover:bg-white/10 text-[10px] sm:text-xs font-semibold transition-colors border border-white/5"
            >
              Exit
            </button>
          </div>
        </header>
      )}

      {/* RENDER VIEWS */}
      <AnimatePresence mode="wait">
        {activeView === 'dashboard' ? (
          <motion.main 
            key="dashboard"
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="max-w-6xl mx-auto px-6 py-12 space-y-12 print:hidden"
          >
            {/* Mission Hero */}
            <section className="relative glass-card p-6 sm:p-10 rounded-[2rem] sm:rounded-[3rem] overflow-hidden border-emerald-500/10">
              <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-[100px] -z-10" />
              <div className="max-w-3xl space-y-4 sm:space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-black uppercase tracking-widest">
                  <Info size={14} />
                  Academy Mission
                </div>
                <h2 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
                  Bridging the gap between <span className="text-emerald-400">engineering</span> and <span className="text-slate-400 font-normal italic underline decoration-emerald-500/30">human habit.</span>
                </h2>
                <p className="text-base sm:text-lg text-slate-400 leading-relaxed">
                  "At Cyber Classroom, we believe digital defense is not a premium privilege, but a foundational civic skill. Our mission is to bridge the gap between complex security engineering and daily human habits. Through interactive simulators and live threat-intelligence feeds, we empower individuals to transition from passive net-users into actively resilient cyber-aware citizens."
                </p>
              </div>
            </section>

            {/* Content Grid */}
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
              {/* Left Column: Progress */}
              <div className="w-full lg:w-1/3 space-y-6 lg:space-y-8 h-fit lg:sticky lg:top-28">
                <div className="glass-card p-6 rounded-3xl relative overflow-hidden">
                  <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <Award className="text-emerald-400" />
                    Badge Shelf
                  </h2>
                  <div className="grid grid-cols-3 gap-3">
                    {modules.map(mod => {
                      const isDone = userProfile.completedModules[mod.id] !== undefined;
                      return (
                        <div key={mod.id} className={`p-3 rounded-xl border flex flex-col items-center gap-2 transition-all ${
                          isDone 
                            ? 'bg-emerald-500/5 border-emerald-500/20 text-emerald-400' 
                            : 'bg-slate-900/50 border-white/5 text-slate-700 grayscale opacity-40'
                        }`}>
                          <mod.icon size={16} />
                          {isDone && <span className="text-[8px] font-mono">{formatDuration(userProfile.completedModules[mod.id])}</span>}
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-8 space-y-2">
                    <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-500">
                      <span>Certification Progress</span>
                      <span className="text-emerald-400">{Math.round((completedCount / 9) * 100)}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden border border-white/5 p-[1px]">
                      <div 
                        className="h-full bg-emerald-500 rounded-full transition-all duration-1000" 
                        style={{ width: `${(completedCount / 9) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="p-8 rounded-3xl bg-slate-900 border border-white/5 flex flex-col items-center text-center space-y-6">
                   <h4 className="text-sm font-bold uppercase tracking-widest text-slate-400">Final Certification</h4>
                   <button
                     disabled={!allBadgesClaimed || userProfile.certClaimed}
                     onClick={() => setShowCertificate(true)}
                     className={`w-full py-4 rounded-2xl font-black text-[10px] tracking-widest uppercase transition-all ${
                       userProfile.certClaimed 
                         ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-white/5'
                         : allBadgesClaimed 
                           ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 shadow-xl shadow-emerald-500/20 hover:scale-[1.02]' 
                           : 'bg-slate-800 text-slate-600 cursor-not-allowed border border-white/5'
                     }`}
                   >
                     {userProfile.certClaimed ? '🔒 Certificate Issued' : allBadgesClaimed ? '🔓 Generate Certificate' : '🔒 Locked (9/9 Required)'}
                   </button>
                </div>
              </div>

              {/* Right Column: Feed */}
              <div className="flex-1 space-y-6 sm:space-y-8">
                <h3 className="text-lg font-bold text-slate-300 font-mono flex items-center gap-2">
                  <span className="inline-block w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse"></span>
                  Active Threat Labs:
                </h3>
                <div className="grid gap-4">
                  {modules.map((mod) => {
                    const isDone = userProfile.completedModules[mod.id] !== undefined;
                    return (
                      <div
                        key={mod.id}
                        onClick={() => handleOpenModule(mod.id)}
                        className="group relative p-6 rounded-[2.5rem] border glass-card hover:border-emerald-500/30 cursor-pointer transition-all duration-500"
                      >
                        <div className="flex items-center gap-6">
                          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border transition-all duration-500 ${
                            isDone ? 'bg-emerald-500/20 border-emerald-500/30 text-emerald-400' : 'bg-white/5 border-white/10 text-white'
                          }`}>
                            <mod.icon size={24} />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-1">
                              <h3 className="text-lg font-bold group-hover:text-emerald-400 transition-colors">{mod.title}</h3>
                              {isDone && <CheckCircle2 size={16} className="text-emerald-400" />}
                            </div>
                            <p className="text-xs text-slate-500 font-medium uppercase tracking-tight">{mod.desc}</p>
                          </div>
                          <div className="w-10 h-10 rounded-full bg-slate-900 text-emerald-400 border border-white/5 flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-slate-950 transition-all">
                            <ChevronRight size={20} />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.main>
        ) : (
          <motion.div 
            key="module"
            initial={{ opacity: 0, x: 20 }} 
            animate={{ opacity: 1, x: 0 }} 
            exit={{ opacity: 0, x: -20 }}
            className="min-h-screen print:hidden"
          >
            {activeView === 'mod1' && <Module1 onComplete={(badge) => handleCompleteModule(badge, 1)} onBack={() => setActiveView('dashboard')} />}
            {activeView === 'mod2' && <Module2 onComplete={(badge) => handleCompleteModule(badge, 2)} onBack={() => setActiveView('dashboard')} />}
            {activeView === 'mod3' && <Module3 onComplete={(badge) => handleCompleteModule(badge, 3)} onBack={() => setActiveView('dashboard')} />}
            {activeView === 'mod4' && <Module4 onComplete={(badge) => handleCompleteModule(badge, 4)} onBack={() => setActiveView('dashboard')} />}
            {activeView === 'mod5' && <Module5 onComplete={(badge) => handleCompleteModule(badge, 5)} onBack={() => setActiveView('dashboard')} />}
            {activeView === 'mod6' && <Module6 onComplete={(badge) => handleCompleteModule(badge, 6)} onBack={() => setActiveView('dashboard')} />}
            {activeView === 'mod7' && <Module7 onComplete={(badge) => handleCompleteModule(badge, 7)} onBack={() => setActiveView('dashboard')} />}
            {activeView === 'mod8' && <Module8 onComplete={(badge) => handleCompleteModule(badge, 8)} onBack={() => setActiveView('dashboard')} />}
            {activeView === 'mod9' && <Module9 onComplete={(badge) => handleCompleteModule(badge, 9)} onBack={() => setActiveView('dashboard')} />}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Certificate Modal */}
      {showCertificate && (
        <div className="fixed inset-0 bg-slate-950/95 backdrop-blur-md z-[100] flex flex-col items-center justify-center p-4 print:p-0 print:static print:bg-white">
          <div className="w-full max-w-[900px] flex justify-between items-center mb-6 print:hidden">
            <div className="flex items-center gap-4 flex-1">
              <button onClick={() => setShowCertificate(false)} className="text-xs font-mono text-slate-500 hover:text-white uppercase tracking-widest shrink-0">← Return to Base</button>
              <div className="h-4 w-px bg-white/10 shrink-0" />
              <div className="flex items-center gap-2 flex-1 max-w-xs">
                <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest shrink-0">Edit Name:</span>
                <input 
                  type="text" 
                  value={certName}
                  disabled={userProfile.certNameChanges >= 1}
                  onChange={(e) => setCertName(e.target.value)}
                  onBlur={() => {
                    if (certName !== (userProfile.fullName || userProfile.username) && userProfile.certNameChanges === 0) {
                      const updated = { ...userProfile, certNameChanges: 1 };
                      setUserProfile(updated);
                      localStorage.setItem(`user_${updated.username}`, JSON.stringify(updated));
                    }
                  }}
                  className={`bg-slate-900 border border-white/10 rounded px-3 py-1 text-xs text-white outline-none focus:border-emerald-500/50 w-full ${userProfile.certNameChanges >= 1 ? 'opacity-50 cursor-not-allowed' : ''}`}
                  placeholder="Enter name for certificate"
                />
                {userProfile.certNameChanges >= 1 && <span className="text-[8px] text-rose-500 font-bold uppercase tracking-tighter">Edit Locked</span>}
              </div>
            </div>
            <button 
              onClick={() => {
                window.print();
                const updated = { ...userProfile, certClaimed: true };
                setUserProfile(updated);
                localStorage.setItem(`user_${updated.username}`, JSON.stringify(updated));
                setTimeout(() => { setShowLevel2Alert(true); setShowCertificate(false); }, 1000);
              }}
              className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black font-mono text-[10px] uppercase tracking-widest rounded-lg transition-all shadow-xl shadow-emerald-500/20"
            >
              📥 Download PDF
            </button>
          </div>

          <div className="w-full flex-1 flex items-center justify-center overflow-hidden p-4">
            <div className="certificate-container w-[297mm] h-[210mm] bg-[#05070f] border-4 border-[#10b981]/20 rounded-xl relative overflow-hidden p-12 select-none shadow-[0_0_100px_rgba(16,185,129,0.1)] print:border-none print:shadow-none print:w-full print:h-full origin-center scale-[0.3] xs:scale-[0.4] sm:scale-[0.6] md:scale-[0.8] lg:scale-100">
              <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.03)_1px,transparent_1px)] bg-[size:30px_30px]" />
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[120px]" />
            
            <div className="relative border border-emerald-500/20 h-full flex flex-col justify-between p-16">
              <div className="text-center space-y-2">
                <span className="text-emerald-400 font-mono tracking-[8px] font-black text-sm uppercase">Cyber Classroom Institutional</span>
                <div className="h-px w-24 bg-emerald-500/30 mx-auto" />
              </div>

              <div className="text-center space-y-4">
                <h2 className="text-5xl font-black tracking-tighter text-white uppercase italic">Certificate of Excellence</h2>
                <p className="text-xs text-emerald-400 font-bold tracking-[6px] uppercase opacity-60">Professional Cybersecurity Simulation Master</p>
              </div>

              <div className="text-center space-y-6">
                <p className="text-sm text-slate-500 font-medium">This document certifies that active digital explorer</p>
                <div className="text-4xl font-black text-white border-b-2 border-emerald-500/40 pb-4 px-16 inline-block tracking-tight">
                  {certName || currentUser}
                </div>
                <p className="text-xs text-slate-400 max-w-2xl mx-auto leading-relaxed">
                  has successfully audited all interactive security vectors, deciphered encryption barriers, traced forensic ransomware lineages, and bypassed social engineering traps, officially earning the classification of
                </p>
                <div className="px-8 py-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm font-black tracking-[4px] uppercase rounded-xl inline-block shadow-inner">
                  🛡️ Cyber Aware Citizen 🛡️
                </div>
              </div>

              <div className="grid grid-cols-3 items-end pt-8 border-t border-white/5">
                <div className="space-y-2">
                  <h5 className="text-[9px] text-slate-500 uppercase tracking-widest font-black">Audit Metadata</h5>
                  <div className="text-[10px] space-y-1 font-mono text-slate-400">
                    <p>Status: <span className="text-emerald-400">9/9 Vectors Cleared</span></p>
                    <p>Hash: <span className="text-slate-600">0x{Math.random().toString(16).slice(2, 10).toUpperCase()}</span></p>
                    <p>Time: <span className="text-emerald-400">{formatDuration(totalTimeSeconds)}</span></p>
                  </div>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 border-2 border-dashed border-emerald-500/30 rounded-full flex items-center justify-center text-3xl bg-emerald-500/5">🛡️</div>
                </div>
                <div className="text-right space-y-1">
                  <span className="text-xs font-black text-white block">CyberClassroom.root</span>
                  <div className="h-px w-32 bg-slate-800 ml-auto" />
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter">Institutional Board</p>
                </div>
              </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Level 2 Alert */}
      {showLevel2Alert && (
        <div className="fixed inset-0 bg-slate-950/98 backdrop-blur-2xl z-[200] flex items-center justify-center p-6">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-slate-900 border-2 border-emerald-500/40 max-w-lg w-full rounded-[3rem] p-12 shadow-[0_0_100px_rgba(16,185,129,0.2)] relative overflow-hidden text-center"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 via-cyan-500 to-emerald-500 animate-pulse" />
            <div className="space-y-8">
              <div className="w-20 h-20 bg-emerald-500/10 rounded-3xl flex items-center justify-center text-4xl mx-auto border border-emerald-500/20">🚀</div>
              <h3 className="text-2xl font-black text-emerald-400 uppercase tracking-widest font-mono">CODE CRACKED: SUCCESS</h3>
              <p className="text-sm text-slate-300 leading-relaxed font-mono px-4 italic opacity-80">
                "You managed to crack the cyber code, Agent. But this was just Level 1. Stay hooked for Level 2 when new and fresh cyber crimes are introduced and we learn to battle them together... faster and secure."
              </p>
              <button 
                onClick={() => setShowLevel2Alert(false)}
                className="w-full py-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black tracking-widest text-[10px] uppercase rounded-2xl transition-all shadow-xl shadow-emerald-500/20"
              >
                Acknowledge Threat Level 2
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Print & Scaling Styles */}
      <style>{`
        @page {
          size: A4 landscape;
          margin: 0;
        }
        @media print {
          html, body {
            width: 297mm;
            height: 210mm;
            margin: 0 !important;
            padding: 0 !important;
            overflow: hidden;
            background: #05070f !important;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
          body * { 
            visibility: hidden; 
          }
          .certificate-container, .certificate-container * { 
            visibility: visible; 
          }
          .certificate-container {
            position: absolute !important;
            left: 0 !important;
            top: 0 !important;
            width: 297mm !important;
            height: 210mm !important;
            border: none !important;
            margin: 0 !important;
            padding: 40px !important;
            background: #05070f !important;
            page-break-after: avoid;
            page-break-before: avoid;
            box-shadow: none !important;
            transform: scale(1);
            transform-origin: top left;
          }
        }
      `}</style>

      {/* Global Background Overlay */}
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_-20%,rgba(16,185,129,0.05),transparent_50%)] z-10" />
    </div>
  );
}
