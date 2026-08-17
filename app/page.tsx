"use client";
import React, { useState, useEffect, ReactNode } from 'react';
import { Zap, Shield, ChevronRight, Activity } from 'lucide-react';

// === นำเข้า Component จากห้องต่างๆ ที่เราแยกไว้ ===
import AuthScreen from './components/AuthScreen';
import Dashboard from './components/Dashboard';
import PublicBooking from './components/PublicBooking'; // <-- โหลดหน้าฝั่งลูกค้ามาไว้ที่นี่
import { NexQLogo } from './components/NexQLogo';

export default function VibeCoderApp() {
  // เพิ่ม 'public' เข้าไปใน State ของระบบ Router
  const [currentView, setCurrentView] = useState<'landing' | 'auth' | 'dashboard' | 'public'>('landing');

  // 1. หน้าสำหรับลูกค้า (Public Booking)
  if (currentView === 'public') {
    return <PublicBooking onBack={() => setCurrentView('dashboard')} />;
  }

  // 2. หน้า Dashboard (ฝั่ง Admin)
  if (currentView === 'dashboard') {
    return (
      <Dashboard 
        onLogout={() => setCurrentView('landing')} 
        onViewPublicPage={() => setCurrentView('public')} // <-- เติมฟังก์ชันนี้เข้าไป Error แดงหายวับแน่นอนครับ!
      />
    );
  }

  // 3. หน้า Auth (Login/Register)
  if (currentView === 'auth') {
    return (
      <AuthScreen 
        onBack={() => setCurrentView('landing')} 
        onLoginSuccess={() => setCurrentView('dashboard')} 
      />
    );
  }

  // 4. หน้า Landing Page (หน้าแรกสุด)
  return <LandingPage onGoToAuth={() => setCurrentView('auth')} />;
}

// ==========================================
// LANDING PAGE (หน้าแรกของเว็บ)
// ==========================================
function LandingPage({ onGoToAuth }: { onGoToAuth: () => void }) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="relative min-h-screen bg-neutral-950 text-neutral-200 font-sans selection:bg-emerald-500/30 overflow-hidden">
      <div className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300" style={{ background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(52,211,153,0.06), transparent 40%)` }} />
      
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-neutral-950/60 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="font-bold text-2xl tracking-tighter flex items-center gap-3 z-50 cursor-pointer">
            <NexQLogo className="w-8 h-8 hover:scale-110 transition-transform" />
            <span className="text-white">Nex<span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Q</span></span>
          </div>
          <button onClick={onGoToAuth} className="px-5 py-2 z-50 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black text-sm font-bold shadow-[0_0_15px_rgba(52,211,153,0.2)]">
            Sign In
          </button>
        </div>
      </nav>

      <main className="pt-32 pb-24 relative z-40 max-w-7xl mx-auto px-6">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-emerald-500/20 rounded-full blur-[120px] opacity-50 pointer-events-none"></div>
        <div className="text-center max-w-3xl mx-auto mb-24 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium mb-8">
            <Zap size={14} /><span>The Future of Booking is Here</span>
          </div>
          <h1 className="text-6xl font-extrabold text-white tracking-tight mb-6 leading-tight">
            Manage your schedule with <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Zero Friction.</span>
          </h1>
          <p className="text-lg text-neutral-400 mb-10">
            A self-serve scheduling platform designed for modern professionals. Set your availability, share your link, and let the system handle the rest.
          </p>
          <div className="flex justify-center gap-4">
            <button onClick={onGoToAuth} className="px-8 py-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-bold flex items-center gap-2">
              Start for free <ChevronRight size={18} />
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
          <FeatureCard icon={<Zap className="text-amber-400" />} title="Instant Setup" desc="Create your custom booking link in seconds." />
          <FeatureCard icon={<Shield className="text-blue-400" />} title="Enterprise Security" desc="Your data is protected with military-grade encryption." />
          <FeatureCard icon={<Activity className="text-rose-400" />} title="Real-time Analytics" desc="Track your bookings and revenue." />
        </div>
      </main>
    </div>
  );
}

function FeatureCard({ icon, title, desc }: { icon: ReactNode, title: string, desc: string }) {
  return (
    <div className="p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-emerald-500/30 transition-all hover:-translate-y-1">
      <div className="w-12 h-12 rounded-lg bg-neutral-900 border border-white/10 flex items-center justify-center mb-6">{icon}</div>
      <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
      <p className="text-neutral-400 leading-relaxed">{desc}</p>
    </div>
  );
}