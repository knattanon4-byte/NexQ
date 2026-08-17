"use client";
import React, { useState } from 'react';
import { ChevronLeft, Mail, Lock, User, Link as LinkIcon, Loader2 } from 'lucide-react';
import { createClient } from '@supabase/supabase-js';
import { NexQLogo } from './NexQLogo';

// ดึง URL และ Key มาจากไฟล์ .env.local ที่บอสตั้งค่าไว้แล้ว
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseKey);

export default function AuthScreen({ onBack, onLoginSuccess }: { onBack: () => void, onLoginSuccess: () => void }) {
  const [isLogin, setIsLogin] = useState(true);
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [pageUrl, setPageUrl] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleSignUp = async () => {
    if (!email || !password || !firstName || !pageUrl) {
      setMessage({ type: 'error', text: 'Please fill in all required fields.' });
      return;
    }
    setLoading(true);
    setMessage({ type: '', text: '' });

    const { error } = await supabase.auth.signUp({
      email, password, options: { data: { first_name: firstName, last_name: lastName, page_url: pageUrl } }
    });

    if (error) setMessage({ type: 'error', text: error.message });
    else {
      setMessage({ type: 'success', text: 'Account created successfully! Please check your email to verify.' });
      setTimeout(() => setIsLogin(true), 2000); 
    }
    setLoading(false);
  };

  const handleSignIn = async () => {
    if (!email || !password) {
      setMessage({ type: 'error', text: 'Please enter your email and password.' });
      return;
    }
    setLoading(true);
    setMessage({ type: '', text: '' });

    const { error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      setMessage({ type: 'error', text: 'Invalid email or password.' });
      setLoading(false);
    } else {
      setMessage({ type: 'success', text: 'Sign in successful! Redirecting...' });
      setTimeout(() => onLoginSuccess(), 1000);
    }
  };

  return (
    <div className="relative min-h-screen bg-neutral-950 flex items-center justify-center p-4 overflow-hidden font-sans selection:bg-emerald-500/30">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none"></div>
      <button onClick={onBack} className="absolute top-8 left-8 text-neutral-400 hover:text-emerald-400 flex items-center gap-2 transition-colors z-50">
        <ChevronLeft size={20} /> <span className="hidden sm:inline">Back to Home</span>
      </button>
      {message.text && (
        <div className={`absolute top-24 z-50 px-6 py-3 rounded-xl backdrop-blur-md border ${message.type === 'error' ? 'bg-red-500/10 border-red-500/50 text-red-400' : 'bg-emerald-500/10 border-emerald-500/50 text-emerald-400'} animate-fade-in-down`}>
          {message.text}
        </div>
      )}
      <div className="relative w-full max-w-md h-[600px] [perspective:1500px] z-10">
        <div className={`w-full h-full relative transition-transform duration-1000 ease-[cubic-bezier(0.87,0,0.13,1)] [transform-style:preserve-3d] ${!isLogin ? '[transform:rotateY(-180deg)]' : ''}`}>
          
          {/* FRONT: SIGN IN */}
          <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] bg-neutral-900/60 border border-white/10 rounded-2xl shadow-2xl backdrop-blur-xl p-8 flex flex-col justify-center border-l-4 border-l-emerald-500/50">
            <div className="text-center mb-8">
              <NexQLogo className="w-14 h-14 mx-auto mb-4 drop-shadow-[0_0_15px_rgba(16,185,129,0.5)]" />
              <h2 className="text-3xl font-bold text-white mb-2">Welcome Back</h2>
              <p className="text-neutral-400 text-sm">Sign in to manage your schedule</p>
            </div>
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-neutral-400 mb-2">Email address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" size={18} />
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="boss@example.com" className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:border-emerald-500/50 outline-none" />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <label className="block text-sm font-medium text-neutral-400">Password</label>
                  <a href="#" className="text-sm text-emerald-400 hover:text-emerald-300">Forgot password?</a>
                </div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" size={18} />
                  <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:border-emerald-500/50 outline-none" />
                </div>
              </div>
              <button onClick={handleSignIn} disabled={loading} className="w-full py-3 mt-4 flex justify-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-bold">
                {loading ? <Loader2 className="animate-spin" size={20} /> : 'Sign In'}
              </button>
            </div>
            <p className="text-neutral-400 text-sm text-center mt-8">
              New to NexQ? <button onClick={() => { setIsLogin(false); setMessage({type: '', text: ''}); }} className="text-emerald-400 font-medium hover:underline">Create an account</button>
            </p>
          </div>

          {/* BACK: SIGN UP */}
          <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)] bg-neutral-900/60 border border-white/10 rounded-2xl shadow-2xl backdrop-blur-xl p-8 flex flex-col justify-center border-r-4 border-r-emerald-500/50">
            <div className="text-center mb-6">
              <NexQLogo className="w-12 h-12 mx-auto mb-4 drop-shadow-[0_0_15px_rgba(16,185,129,0.5)]" />
              <h2 className="text-3xl font-bold text-white mb-2">Create Account</h2>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-neutral-400 mb-1.5">First Name</label>
                  <div className="relative"><User className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" size={16} /><input type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} className="w-full bg-black/40 border border-white/10 rounded-xl py-2.5 pl-10 pr-3 text-white outline-none text-sm" /></div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-400 mb-1.5">Last Name</label>
                  <input type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} className="w-full bg-black/40 border border-white/10 rounded-xl py-2.5 px-4 text-white outline-none text-sm" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-400 mb-1.5">Page URL</label>
                <div className="relative"><LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" size={16} /><input type="text" value={pageUrl} onChange={(e) => setPageUrl(e.target.value)} className="w-full bg-black/40 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-white outline-none text-sm" /></div>
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-400 mb-1.5">Email address</label>
                <div className="relative"><Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" size={16} /><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-black/40 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-white outline-none text-sm" /></div>
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-400 mb-1.5">Password</label>
                <div className="relative"><Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" size={16} /><input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full bg-black/40 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-white outline-none text-sm" /></div>
              </div>
              <button onClick={handleSignUp} disabled={loading} className="w-full py-3 mt-2 flex justify-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-bold">
                {loading ? <Loader2 className="animate-spin" size={20} /> : 'Create Account'}
              </button>
            </div>
            <p className="text-neutral-400 text-sm text-center mt-6">
              Already have an account? <button onClick={() => { setIsLogin(true); setMessage({type: '', text: ''}); }} className="text-emerald-400 font-medium hover:underline">Sign in</button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}