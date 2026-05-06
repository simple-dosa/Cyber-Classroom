// src/components/Module2.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, ArrowLeft, ShieldAlert, AlertCircle, CheckCircle2, Search, ExternalLink, BookOpen, Fingerprint, Eye } from 'lucide-react';

const emails = [
  {
    id: 1,
    sender: "Security Team <security@paypall-support.net>",
    subject: "Urgent: Unusual login attempt detected",
    content: "We detected a login to your account from Russia. If this wasn't you, click here to secure your account immediately or your funds will be frozen in 2 hours.",
    isPhish: true,
    cues: ["Misspelled domain (paypall)", "Sense of extreme urgency", "Suspicious link domain"]
  },
  {
    id: 2,
    sender: "Google Workspace <no-reply@google.com>",
    subject: "Monthly Security Checkup",
    content: "It's time for your monthly security review. You can see your recent activity and manage your devices in your Google Account settings.",
    isPhish: false,
    cues: []
  },
  {
    id: 3,
    sender: "HR Department <hr-benefits@company-internal.com>",
    subject: "Update: New 401k matching policy",
    content: "Please review the attached PDF for the new matching guidelines starting next quarter. Contact Sarah if you have questions.",
    isPhish: false,
    cues: []
  },
  {
    id: 4,
    sender: "Netflix Billing <billing@netflix-account-verify.info>",
    subject: "Payment Declined - Update required",
    content: "Your last payment was declined. To avoid service interruption, please update your payment method at our portal. failure to do so will result in account deletion.",
    isPhish: true,
    cues: ["Urgent threat of deletion", ".info domain for billing", "Grammar errors ('failure')"]
  }
];

export default function Module2({ onComplete, onBack }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [identified, setIdentified] = useState([]);
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);

  const currentEmail = emails[selectedIndex];

  const handleAction = (isPhishingReport) => {
    if (identified.includes(currentEmail.id)) return;

    const correct = isPhishingReport === currentEmail.isPhish;
    if (correct) setScore(s => s + 1);
    
    setIdentified([...identified, currentEmail.id]);
    setShowFeedback(true);
  };

  const nextEmail = () => {
    setShowFeedback(false);
    if (selectedIndex < emails.length - 1) {
      setSelectedIndex(selectedIndex + 1);
    }
  };

  const isFinished = identified.length === emails.length;
  const passed = score >= 3;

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
          <div className="lg:col-span-5 space-y-10 lg:max-h-[85vh] lg:overflow-y-auto pr-6 custom-scrollbar">
            <div className="space-y-6">
              <div className="w-16 h-16 rounded-2xl bg-blue-500/10 text-blue-400 flex items-center justify-center border border-blue-500/20">
                <Mail size={32} />
              </div>
              <h1 className="text-5xl font-bold tracking-tight">The Phish Hunter</h1>
              <p className="text-xl text-slate-400 leading-relaxed">
                Phishing is a form of social engineering where attackers impersonate trusted entities to trick you into Revealing secrets.
              </p>
            </div>

            <section className="space-y-6">
              <h2 className="text-2xl font-bold flex items-center gap-3 text-blue-400">
                <Fingerprint size={24} />
                Psychology of Deception
              </h2>
              <div className="space-y-4">
                <div className="glass-card p-5 rounded-2xl">
                  <h3 className="font-bold text-blue-400 mb-1">Urgency</h3>
                  <p className="text-sm text-slate-400">"Account suspended in 2 hours!" Panicked victims act before critical thinking kicks in.</p>
                </div>
                <div className="glass-card p-5 rounded-2xl">
                  <h3 className="font-bold text-blue-400 mb-1">Authority</h3>
                  <p className="text-sm text-slate-400">Cybercriminals masquerade as CEOs or Police to demand immediate compliance.</p>
                </div>
                <div className="glass-card p-5 rounded-2xl">
                  <h3 className="font-bold text-blue-400 mb-1">Curiosity / Fear</h3>
                  <p className="text-sm text-slate-400">"See this unexpected invoice" or "Unauthorized login blocked."</p>
                </div>
              </div>
            </section>

            <section className="space-y-6">
              <h2 className="text-2xl font-bold text-blue-400 flex items-center gap-3">
                <Eye size={24} />
                What Happens Under the Hood?
              </h2>
              <div className="space-y-4 text-sm text-slate-400 leading-relaxed">
                <p><span className="text-slate-100 font-bold">Domain Typosquatting:</span> Attackers buy domains that look almost identical (e.g., <code className="bg-white/5 px-1 rounded text-rose-400">micros0ft.com</code>) to host fake portals.</p>
                <p><span className="text-slate-100 font-bold">Hidden Hyperlinks:</span> The visible link text might say <code className="text-blue-400">yourbank.com</code>, but hovering reveals the true malicious destination.</p>
              </div>
            </section>
          </div>

          {/* Right Column: Interaction Sandbox */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="flex items-center justify-between">
              <h2 className="font-bold uppercase tracking-widest text-slate-500 text-xs">Sandbox: Simulation Inbox</h2>
              <span className="text-[10px] bg-blue-500/10 text-blue-400 px-3 py-1 rounded-full border border-blue-500/20 uppercase font-bold">
                {identified.length}/{emails.length} Analyzed
              </span>
            </div>

            <div className="flex flex-col md:flex-row gap-6 flex-1">
              {/* Inbox List */}
              <div className="w-full md:w-64 space-y-2">
                {emails.map((email, idx) => (
                  <button
                    key={email.id}
                    onClick={() => { setSelectedIndex(idx); setShowFeedback(false); }}
                    className={`w-full text-left p-4 rounded-2xl border transition-all ${
                      selectedIndex === idx 
                        ? 'bg-blue-500/10 border-blue-500/30' 
                        : 'bg-slate-900/40 border-white/5 hover:border-white/10'
                    } ${identified.includes(email.id) ? 'opacity-40' : ''}`}
                  >
                    <div className="flex justify-between items-start mb-1">
                      <p className={`text-[10px] font-bold truncate uppercase tracking-tighter ${selectedIndex === idx ? 'text-blue-400' : 'text-slate-500'}`}>
                        {email.sender.split('<')[0]}
                      </p>
                      {identified.includes(email.id) && (
                        <CheckCircle2 size={12} className="text-emerald-500" />
                      )}
                    </div>
                    <p className="text-xs font-bold text-slate-200 truncate">{email.subject}</p>
                  </button>
                ))}
              </div>

              {/* Email View */}
              <div className="flex-1 glass-card rounded-3xl flex flex-col overflow-hidden border-white/10 shadow-2xl">
                <div className="p-6 bg-slate-900/30 border-b border-white/5">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-500 text-sm font-bold border border-white/5">
                      {currentEmail.sender[0]}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-bold text-slate-100 truncate">{currentEmail.subject}</h3>
                      <p className="text-[10px] text-slate-500 truncate">From: <span className="text-blue-400/80">{currentEmail.sender}</span></p>
                    </div>
                  </div>
                </div>

                <div className="p-8 flex-1 bg-slate-950/20 font-serif text-slate-300 leading-relaxed min-h-[250px]">
                  {currentEmail.content}
                  
                  {currentEmail.isPhish && (
                    <div className="mt-8 pt-6 border-t border-white/5">
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-500/5 rounded-lg text-[10px] text-blue-400/60 border border-blue-500/10 cursor-help group relative">
                        <ExternalLink size={12} />
                        hover-to-inspect-link.net/secure-login
                        <div className="absolute bottom-full left-0 mb-2 w-64 p-4 bg-slate-900 border border-white/10 rounded-xl hidden group-hover:block z-50 shadow-2xl">
                          <p className="text-rose-400 font-bold mb-2 uppercase tracking-widest text-[10px]">Real Destination:</p>
                          <code className="text-slate-400 block break-all font-mono">http://182.21.0.4/malware/paypall-login.php</code>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="p-6 bg-slate-900/50 border-t border-white/5">
                  {!showFeedback ? (
                    <div className="flex gap-4">
                      <button 
                        onClick={() => handleAction(true)}
                        className="flex-1 py-4 bg-rose-500 hover:bg-rose-400 text-slate-950 font-black rounded-xl flex items-center justify-center gap-2 transition-all uppercase tracking-widest text-xs"
                      >
                        <ShieldAlert size={18} />
                        Report Phishing
                      </button>
                      <button 
                        onClick={() => handleAction(false)}
                        className="flex-1 py-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black rounded-xl flex items-center justify-center gap-2 transition-all uppercase tracking-widest text-xs"
                      >
                        <CheckCircle2 size={18} />
                        Safe Email
                      </button>
                    </div>
                  ) : (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center justify-between"
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 ${
                          currentEmail.isPhish ? 'bg-rose-500/10 border-rose-500/20 text-rose-400' : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                        }`}>
                          {currentEmail.isPhish ? <AlertCircle size={24} /> : <CheckCircle2 size={24} />}
                        </div>
                        <div>
                          <p className="font-bold">{currentEmail.isPhish ? "Phishing Attack!" : "Legitimate Message"}</p>
                          <p className="text-[10px] text-slate-500 max-w-xs">{currentEmail.isPhish ? currentEmail.cues.join(" • ") : "No suspicious indicators detected."}</p>
                        </div>
                      </div>
                      
                      {selectedIndex < emails.length - 1 ? (
                        <button onClick={nextEmail} className="px-6 py-2 bg-blue-500 hover:bg-blue-400 text-slate-950 text-xs font-bold rounded-lg uppercase">Next</button>
                      ) : (
                        <button 
                          onClick={() => isFinished && passed && onComplete('Phish Hunter', 3)}
                          className={`px-6 py-2 ${passed ? 'bg-emerald-500 hover:bg-emerald-400' : 'bg-slate-700'} text-slate-950 text-xs font-bold rounded-lg uppercase transition-all`}
                        >
                          {passed ? 'Get Badge' : 'Retry'}
                        </button>
                      )}
                    </motion.div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
