// src/components/Module6.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Smartphone, ArrowLeft, ShieldAlert, CheckCircle2, XCircle, AlertTriangle, Send, Wallet, MessageSquare } from 'lucide-react';

const MESSAGES = [
  {
    sender: "+1 (800) BANK-REFUND",
    text: "URGENT: Your refund of $450 is pending. Click here to verify your UPI ID and claim: http://bank-refund-portal.net/verify",
    isScam: true,
    type: "SMS",
    remediation: "Banks never ask for UPI verification via links. The domain .net is also suspicious."
  },
  {
    sender: "Electricity Dept",
    text: "Dear Consumer, your electricity will be disconnected tonight at 10 PM. To avoid this, pay your overdue bill of $12 instantly: https://gov.utility.pay/bill",
    isScam: true,
    type: "WhatsApp",
    remediation: "Utility departments don't threaten instant disconnection via text. This is a classic 'Scarcity/Fear' tactic."
  },
  {
    sender: "Mother",
    text: "Hey sweetie, did you remember to buy the groceries? Love you!",
    isScam: false,
    type: "SMS",
    remediation: "This is a personal message with no suspicious links or urgent requests."
  }
];

export default function Module6({ onComplete, onBack }) {
  const [index, setIndex] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [results, setResults] = useState([]);
  const [walletEmpty, setWalletEmpty] = useState(false);

  const current = MESSAGES[index];

  const handleAction = (choice) => {
    const isCorrect = (choice === 'report' && current.isScam) || (choice === 'approve' && !current.isScam);
    setResults([...results, isCorrect]);
    
    if (choice === 'approve' && current.isScam) {
      setWalletEmpty(true);
    }
    
    setShowFeedback(true);
  };

  const handleNext = () => {
    setShowFeedback(false);
    setWalletEmpty(false);
    if (index < MESSAGES.length - 1) {
      setIndex(index + 1);
    }
  };

  const isFinished = results.length === MESSAGES.length;
  const correctCount = results.filter(r => r).length;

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
              <div className="w-16 h-16 rounded-2xl bg-amber-500/10 text-amber-400 flex items-center justify-center border border-amber-500/20">
                <Smartphone size={32} />
              </div>
              <h1 className="text-5xl font-bold tracking-tight">Social Engineering & UPI Scams</h1>
              <p className="text-xl text-slate-400 leading-relaxed">
                The weakest link in security isn't code—it's the human mind. Attackers use psychology to steal your money.
              </p>
            </div>

            <section className="space-y-6">
              <h2 className="text-2xl font-bold flex items-center gap-3 text-amber-400">
                <AlertTriangle size={24} />
                Financial Manipulation
              </h2>
              <div className="glass-card p-6 rounded-2xl space-y-4 border-l-4 border-l-amber-500">
                <p className="text-sm text-slate-400 leading-relaxed">
                  <span className="text-slate-100 font-bold uppercase">UPI/SMS Scams</span> often use three triggers:
                </p>
                <ul className="space-y-2 text-xs text-slate-500 list-disc pl-5">
                  <li><span className="text-amber-400">Urgency:</span> "Pay now or lose power."</li>
                  <li><span className="text-amber-400">Authority:</span> Impersonating banks or government offices.</li>
                  <li><span className="text-amber-400">Greed:</span> "You won a lottery."</li>
                </ul>
              </div>
            </section>

            <section className="space-y-6">
              <h2 className="text-2xl font-bold flex items-center gap-3 text-amber-400">
                <Wallet size={24} />
                The Cost of Trust
              </h2>
              <p className="text-sm text-slate-400 leading-relaxed">
                Clicking a single link can grant an attacker access to your banking tokens. Once they have your <span className="text-slate-100 font-bold italic">UPI PIN</span>, they can drain your account in seconds.
              </p>
            </section>
          </div>

          {/* Right Column: Interaction Sandbox */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold uppercase tracking-widest text-slate-500 text-xs">Sandbox: Message Analysis</h2>
              <span className="text-[10px] bg-amber-500/10 text-amber-400 px-3 py-1 rounded-full border border-amber-500/20 uppercase font-bold tracking-widest">
                Case {index + 1}/{MESSAGES.length}
              </span>
            </div>

            <div className="glass-card rounded-[3rem] overflow-hidden shadow-2xl border-white/10 flex flex-col min-h-[500px]">
              {/* Phone Header */}
              <div className="bg-slate-900/80 p-6 border-b border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400">
                    <MessageSquare size={20} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-200">{current.sender}</h4>
                    <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">{current.type} Message</span>
                  </div>
                </div>
                <div className="text-[10px] text-slate-500 font-mono">12:45 PM</div>
              </div>

              {/* Chat Area */}
              <div className="flex-1 bg-slate-950/40 p-8 flex flex-col relative overflow-hidden">
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  key={index}
                  className="bg-slate-900 border border-white/5 p-5 rounded-2xl rounded-tl-none max-w-[85%] shadow-xl"
                >
                  <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">{current.text}</p>
                </motion.div>

                <AnimatePresence>
                  {walletEmpty && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-rose-950/90 flex flex-col items-center justify-center p-12 text-center space-y-6 z-20 backdrop-blur-sm"
                    >
                      <motion.div 
                        animate={{ rotate: [0, 10, -10, 10, 0] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className="w-24 h-24 rounded-full bg-rose-500/20 text-rose-500 flex items-center justify-center border-4 border-rose-500/30 shadow-[0_0_50px_rgba(244,63,94,0.3)]"
                      >
                        <Wallet size={48} />
                      </motion.div>
                      <div>
                        <h2 className="text-3xl font-black text-rose-400 uppercase tracking-tighter">WALLET DRAINED</h2>
                        <p className="text-rose-200/60 text-sm mt-2">You approved a fraudulent transaction link.</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Action Bar */}
              <div className="p-8 border-t border-white/5 bg-slate-900/50">
                {!showFeedback ? (
                  <div className="flex flex-col sm:flex-row gap-4">
                    <button 
                      onClick={() => handleAction('approve')}
                      className="flex-1 py-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black rounded-2xl flex items-center justify-center gap-3 transition-all uppercase tracking-widest text-xs"
                    >
                      <CheckCircle2 size={18} />
                      Approve/Open
                    </button>
                    <button 
                      onClick={() => handleAction('report')}
                      className="flex-1 py-4 bg-rose-500 hover:bg-rose-400 text-slate-950 font-black rounded-2xl flex items-center justify-center gap-3 transition-all uppercase tracking-widest text-xs"
                    >
                      <ShieldAlert size={18} />
                      Report Scam
                    </button>
                  </div>
                ) : (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6"
                  >
                    <div className="flex items-start gap-4 p-4 bg-white/5 rounded-2xl border border-white/5">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${results[results.length-1] ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
                        {results[results.length-1] ? <CheckCircle2 size={24} /> : <XCircle size={24} />}
                      </div>
                      <div className="space-y-1">
                        <h4 className={`text-sm font-bold ${results[results.length-1] ? 'text-emerald-400' : 'text-rose-400'}`}>
                          {results[results.length-1] ? 'Threat Neutralized' : 'Account Compromised'}
                        </h4>
                        <p className="text-xs text-slate-400 leading-relaxed">{current.remediation}</p>
                      </div>
                    </div>

                    <button 
                      onClick={index < MESSAGES.length - 1 ? handleNext : () => correctCount >= 2 ? onComplete('Scam Shield', 6) : setIndex(0) || setResults([]) || setShowFeedback(false)}
                      className="w-full py-5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black rounded-2xl transition-all uppercase tracking-widest text-sm"
                    >
                      {index < MESSAGES.length - 1 ? "Next Message Analysis" : (correctCount >= 2 ? "Graduate: Scam Shield" : "Re-read Lessons")}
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
