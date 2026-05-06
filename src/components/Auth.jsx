// src/components/Auth.jsx
import React, { useState } from 'react';
import { analyzePassword, isBlacklisted } from '../utils/passwordAnalyzer';
import { Shield, Lock, User, ArrowRight, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Auth({ onLoginSuccess }) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [username, setUsername] = useState('');
  const [fullName, setFullName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // Live password analysis for Sign Up mode
  const analysis = isSignUp ? analyzePassword(password) : null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!username.trim() || !password || (isSignUp && !fullName.trim())) {
      setError("All fields are required!");
      return;
    }

    if (isSignUp) {
      if (isBlacklisted(password)) {
        setError("Access Denied: This password is on the Wall of Shame! Choose a unique credential.");
        return;
      }
      // Sign Up Phase: Save credentials and password analysis payload to localStorage
      const userData = {
        username,
        fullName,
        password, // For simulation only in local educational environment
        originalPasswordStrength: analysis, 
        unlockedModules: [1], // Module 1 is unlocked initially
        badges: [],
        completedModules: {}
      };
      localStorage.setItem(`user_${username}`, JSON.stringify(userData));
      localStorage.setItem('currentUser', username);
      onLoginSuccess(userData);
    } else {
      // Login Phase
      const storedData = localStorage.getItem(`user_${username}`);
      if (!storedData) {
        setError("Account not found. Please Sign Up!");
        return;
      }
      const parsedData = JSON.parse(storedData);
      if (parsedData.password !== password) {
        setError("Invalid password. Try again!");
        return;
      }
      localStorage.setItem('currentUser', username);
      onLoginSuccess(parsedData);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 text-slate-100 p-4 cyber-grid relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] -z-10" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md rounded-2xl border border-white/5 bg-slate-900/40 p-8 backdrop-blur-2xl shadow-2xl relative z-10 overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 via-blue-500 to-purple-500 opacity-50" />
        
        <div className="text-center mb-8">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-4 shadow-inner"
          >
            <Shield size={32} />
          </motion.div>
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent">
            Cyber Classroom
          </h1>
          <p className="text-sm text-slate-400 mt-2">Your journey to digital mastery starts here</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <AnimatePresence mode="wait">
            {error && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="p-3 text-xs bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-lg flex items-center gap-2"
              >
                <AlertTriangle size={14} />
                {error}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="space-y-4">
            <div className="relative">
              <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 mb-2 ml-1">Username</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500 group-focus-within:text-emerald-500 transition-colors">
                  <User size={18} />
                </div>
                <input 
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="e.g., nipur_zero"
                  className="w-full rounded-xl border border-white/10 bg-slate-950/50 pl-10 pr-4 py-3 text-sm text-slate-100 placeholder-slate-600 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 outline-none transition-all duration-300"
                />
              </div>
            </div>

            <AnimatePresence>
              {isSignUp && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="relative"
                >
                  <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 mb-2 ml-1">Full Name</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500 group-focus-within:text-emerald-500 transition-colors">
                      <User size={18} className="opacity-50" />
                    </div>
                    <input 
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g., John Doe"
                      className="w-full rounded-xl border border-white/10 bg-slate-950/50 pl-10 pr-4 py-3 text-sm text-slate-100 placeholder-slate-600 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 outline-none transition-all duration-300"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="relative">
              <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 mb-2 ml-1">Password</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500 group-focus-within:text-emerald-500 transition-colors">
                  <Lock size={18} />
                </div>
                <input 
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-white/10 bg-slate-950/50 pl-10 pr-4 py-3 text-sm text-slate-100 placeholder-slate-600 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 outline-none transition-all duration-300"
                />
              </div>
            </div>
          </div>

          {/* Interactive Live Password strength visualization on Register */}
          {isSignUp && password && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 p-4 bg-slate-950/40 rounded-xl border border-white/5 space-y-3"
            >
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">Security Score:</span>
                <span className={`font-bold flex items-center gap-1 ${
                  analysis.score === 4 ? 'text-emerald-400' :
                  analysis.score === 3 ? 'text-blue-400' :
                  analysis.score === 2 ? 'text-amber-400' : 'text-rose-400'
                }`}>
                  {analysis.score === 4 ? <><Shield size={12} /> Unbreakable</> :
                   analysis.score === 3 ? <><CheckCircle2 size={12} /> Strong</> :
                   analysis.score === 2 ? 'Moderate' : 'Vulnerable'}
                </span>
              </div>
              
              <div className="grid grid-cols-4 gap-1.5 h-1.5">
                {[1, 2, 3, 4].map((step) => (
                  <div key={step} className={`h-full rounded-full transition-all duration-500 ${
                    analysis.score >= step
                      ? analysis.score === 4 ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' :
                        analysis.score === 3 ? 'bg-blue-500' :
                        analysis.score === 2 ? 'bg-amber-500' : 'bg-rose-500'
                      : 'bg-slate-800'
                  }`} />
                ))}
              </div>

              <div className="text-[10px] text-slate-500 flex justify-between">
                <span>Estimated crack-time:</span>
                <strong className="text-slate-300">{analysis.crackTime}</strong>
              </div>
            </motion.div>
          )}

          <motion.button 
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            type="submit" 
            className="group relative w-full py-4 px-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm rounded-xl transition-all shadow-lg shadow-emerald-500/20 overflow-hidden"
          >
            <div className="absolute inset-0 w-1/2 h-full bg-white/20 -skew-x-[25deg] -translate-x-[150%] group-hover:translate-x-[250%] transition-transform duration-1000" />
            <span className="relative flex items-center justify-center gap-2 uppercase tracking-widest">
              {isSignUp ? 'Initialize Training' : 'Access Classroom'}
              <ArrowRight size={16} />
            </span>
          </motion.button>
        </form>

        <div className="text-center mt-8">
          <button 
            onClick={() => { setIsSignUp(!isSignUp); setError(''); setPassword(''); }}
            className="text-xs text-slate-500 hover:text-emerald-400 transition-colors uppercase tracking-widest font-semibold"
          >
            {isSignUp ? 'Already have an account? Log In' : "New Recruit? Create Account"}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
