// src/components/Module5.jsx
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Newspaper, ArrowLeft, ExternalLink, Activity, BookOpen, CheckCircle2, ShieldAlert, Zap, Search, ShieldCheck } from 'lucide-react';

export default function Module5({ onComplete, onBack }) {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedArticle, setSelectedArticle] = useState(null);

  useEffect(() => {
    const feedUrl = "https://thehackernews.com/feeds/posts/default";
    const parserUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(feedUrl)}`;

    fetch(parserUrl)
      .then((res) => res.json())
      .then((data) => {
        if (data.status === 'ok') {
          setArticles(data.items.slice(0, 5));
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("News fetch error:", err);
        setLoading(false);
      });
  }, []);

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
              <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center border border-cyan-500/20">
                <Newspaper size={32} />
              </div>
              <h1 className="text-5xl font-bold tracking-tight">Threat Intelligence</h1>
              <p className="text-xl text-slate-400 leading-relaxed">
                Cybersecurity isn't static. Experts track "Zero-Day" exploits and ransomware networks in real-time to defend global infrastructure.
              </p>
            </div>

            <section className="space-y-6">
              <h2 className="text-2xl font-bold flex items-center gap-3 text-cyan-400">
                <Activity size={24} />
                Understanding CVEs
              </h2>
              <div className="glass-card p-6 rounded-2xl space-y-4">
                <p className="text-sm text-slate-400 leading-relaxed">
                  <span className="text-slate-100 font-bold uppercase">CVE (Common Vulnerabilities and Exposures)</span> is a standardized list of publicly disclosed security flaws. Each ID represents a unique vulnerability that analysts must patch.
                </p>
              </div>
            </section>

            <section className="space-y-6">
              <h2 className="text-2xl font-bold flex items-center gap-3 text-cyan-400">
                <ShieldAlert size={24} />
                Zero-Day Exploits
              </h2>
              <p className="text-sm text-slate-400 leading-relaxed">
                A <span className="text-rose-400 font-bold">Zero-Day</span> is a flaw unknown to the software creator. Once discovered by hackers, they have "zero days" to fix it before it's exploited. Intelligence feeds are our early warning system.
              </p>
            </section>

            <div className="p-6 rounded-2xl bg-cyan-500/5 border border-cyan-500/10 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-cyan-400">The Analyst's Mission</h3>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                Analyze the live feed on the right. Select an incident report to run forensic diagnostics and claim your Intelligence badge.
              </p>
            </div>
          </div>

          {/* Right Column: Interaction Sandbox */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold uppercase tracking-widest text-slate-500 text-xs text-glow-cyan">Live Threat Intel Hub</h2>
              <div className="flex items-center gap-2 text-[10px] text-emerald-400 font-bold animate-pulse">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                SECURE STREAM ACTIVE
              </div>
            </div>

            <div className="glass-card rounded-[2.5rem] overflow-hidden flex-1 flex flex-col border-white/10 shadow-2xl">
              <div className="bg-slate-900/80 p-4 border-b border-white/5 flex items-center justify-between">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-rose-500/50" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/50" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/50" />
                </div>
                <div className="text-[10px] font-mono text-slate-500">THREAT_FEED_STATION_V9</div>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
                {loading ? (
                  <div className="h-full flex flex-col items-center justify-center space-y-4">
                    <Activity className="text-cyan-500 animate-spin-slow" size={48} />
                    <p className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-black">Syncing Satellite Data...</p>
                  </div>
                ) : (
                  articles.map((item, idx) => (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      onClick={() => setSelectedArticle(item)}
                      className="p-5 rounded-2xl border border-white/5 bg-slate-950/40 hover:border-cyan-500/30 hover:bg-cyan-500/5 transition-all cursor-pointer group relative overflow-hidden"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-[10px] font-black text-cyan-400 uppercase tracking-widest">🚨 INCIDENT REPORT</span>
                        <span className="text-[10px] text-slate-600 font-bold uppercase">
                          {new Date(item.pubDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-slate-200 group-hover:text-cyan-400 transition-colors mb-2 line-clamp-1">{item.title}</h4>
                      <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                        {item.description.replace(/<[^>]*>/g, '')}
                      </p>
                    </motion.div>
                  ))
                )}
              </div>

              {/* News Forensics Overlay */}
              <AnimatePresence>
                {selectedArticle && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-slate-950/90 backdrop-blur-md z-30 p-8 flex flex-col"
                  >
                    <div className="flex justify-between items-center mb-8">
                      <span className="text-[10px] font-black text-cyan-400 uppercase tracking-[0.3em]">Deep Analysis Protocol</span>
                      <button 
                        onClick={() => setSelectedArticle(null)}
                        className="p-2 hover:bg-white/5 rounded-full transition-colors text-slate-500 hover:text-white"
                      >
                        <ArrowLeft size={20} />
                      </button>
                    </div>

                    <div className="flex-1 overflow-y-auto space-y-8 custom-scrollbar pr-4">
                      <div className="space-y-4">
                        <h3 className="text-2xl font-bold text-slate-100 leading-tight">{selectedArticle.title}</h3>
                        <p className="text-xs text-slate-500">SOURCE: {new URL(selectedArticle.link).hostname} • {new Date(selectedArticle.pubDate).toLocaleString()}</p>
                      </div>

                      <div className="text-sm text-slate-400 leading-relaxed space-y-4 font-light">
                        {selectedArticle.description.replace(/<[^>]*>/g, '').split('. ').slice(0, 5).map((sentence, i) => (
                          <p key={i}>{sentence}.</p>
                        ))}
                      </div>

                      <div className="p-6 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl space-y-4">
                        <div className="flex items-center gap-2 text-emerald-400">
                          <ShieldCheck size={18} />
                          <h4 className="text-xs font-black uppercase tracking-widest">Remediation Strategies</h4>
                        </div>
                        <ul className="text-xs text-slate-400 space-y-3 font-medium">
                          <li className="flex gap-2">
                            <span className="text-emerald-500">•</span>
                            Deploy immediate security patches for disclosed CVE endpoints.
                          </li>
                          <li className="flex gap-2">
                            <span className="text-emerald-500">•</span>
                            Audit network egress logs for unauthorized data exfiltration patterns.
                          </li>
                          <li className="flex gap-2">
                            <span className="text-emerald-500">•</span>
                            Update antivirus signatures and rotate internal API access tokens.
                          </li>
                        </ul>
                      </div>
                    </div>

                    <div className="mt-8 pt-8 border-t border-white/5 flex gap-4">
                      <a 
                        href={selectedArticle.link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex-1 py-4 bg-slate-900 border border-white/10 hover:border-cyan-500/30 text-white font-bold rounded-2xl flex items-center justify-center gap-2 transition-all uppercase tracking-widest text-[10px]"
                      >
                        Full Advisor <ExternalLink size={14} />
                      </a>
                      <button 
                        onClick={() => onComplete('Threat Scout', 5)}
                        className="flex-1 py-4 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black rounded-2xl transition-all uppercase tracking-widest text-[10px] shadow-[0_0_30px_rgba(6,182,212,0.3)]"
                      >
                        Extract Badge
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
