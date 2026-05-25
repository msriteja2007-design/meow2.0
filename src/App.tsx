import React, { useState } from 'react';
import PhoneSimulator from './components/PhoneSimulator';
import FlutterWorkspace from './components/FlutterWorkspace';
import { 
  Heart, Sparkles, BookOpen, Smartphone, ShieldCheck, 
  Settings, ClipboardList, Info, HelpCircle, Star, MessageSquare 
} from 'lucide-react';

export default function App() {
  const [activeWorkspaceView, setActiveWorkspaceView] = useState<'both' | 'simulator' | 'flutter'>('both');

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFFDF9] via-[#FFF8F3] to-[#FFEBEB] text-[#5D4037] pb-16">
      
      {/* Dynamic top navigation header */}
      <header className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between border-b border-[#FEE2E2] mb-10 gap-4">
        <div className="flex items-center space-x-3.5">
          <div className="bg-[#FF9494] text-white p-3 rounded-2xl shadow-md border-2 border-[#FFB5B5]">
            <span className="text-2xl">🐱</span>
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-2xl font-black font-display tracking-tight text-[#5D4037]">MeowMate App</h1>
              <span className="bg-[#FFEBEB] border border-[#FFD4B2] text-rose-500 font-extrabold text-[10px] uppercase px-2 py-0.5 rounded-full tracking-wider">
                Mobile-First Flutter & Firebase
              </span>
            </div>
            <p className="text-xs text-[#8D6E63] font-medium mt-0.5">Your complete, cozy companion design system & development desk</p>
          </div>
        </div>

        {/* View Toggle Controller */}
        <div className="bg-white p-1.5 rounded-2xl border border-[#FEE2E2] flex items-center space-x-1 shadow-sm">
          <button
            onClick={() => setActiveWorkspaceView('both')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${activeWorkspaceView === 'both' ? 'bg-[#FF9494] text-white shadow' : 'text-[#8D6E63] hover:bg-[#FFF8F3]'}`}
          >
            Dual Panel (Desktop Mode)
          </button>
          <button
            onClick={() => setActiveWorkspaceView('simulator')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${activeWorkspaceView === 'simulator' ? 'bg-[#FF9494] text-white shadow' : 'text-[#8D6E63] hover:bg-[#FFF8F3]'}`}
          >
            Interactive Phone Demo
          </button>
          <button
            onClick={() => setActiveWorkspaceView('flutter')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${activeWorkspaceView === 'flutter' ? 'bg-[#FF9494] text-white shadow' : 'text-[#8D6E63] hover:bg-[#FFF8F3]'}`}
          >
            Flutter Source Exporter
          </button>
        </div>
      </header>

      {/* Main Container Layout */}
      <main className="max-w-7xl mx-auto px-6">
        
        {/* Quick Features Bento Bar */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-4 rounded-3xl border border-[#FEE2E2] shadow-sm flex items-start space-x-3">
            <span className="text-2xl bg-amber-50 p-2 rounded-2xl">🎂</span>
            <div>
              <h4 className="text-xs font-black uppercase text-[#5D4037]">Birthday Countdown</h4>
              <p className="text-[11px] text-[#8D6E63] mt-1">Computes current chronological development, countdown tickers, and sound alerts.</p>
            </div>
          </div>
          
          <div className="bg-white p-4 rounded-3xl border border-[#FEE2E2] shadow-sm flex items-start space-x-3">
            <span className="text-2xl bg-[#FFEBEB] p-2 rounded-2xl">🥣</span>
            <div>
              <h4 className="text-xs font-black uppercase text-[#5D4037]">Feeding Scheduled Matrix</h4>
              <p className="text-[11px] text-[#8D6E63] mt-1">Interactive breakfast, lunch, treaty modules storing complete brand information.</p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-3xl border border-[#FEE2E2] shadow-sm flex items-start space-x-3">
            <span className="text-2xl bg-indigo-50 p-2 rounded-2xl">📋</span>
            <div>
              <h4 className="text-xs font-black uppercase text-[#5D4037]">Health Diagnostics</h4>
              <p className="text-[11px] text-[#8D6E63] mt-1">Immunization checklists, medicine given tracking, weight growth chart monitors.</p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-3xl border border-[#FEE2E2] shadow-sm flex items-start space-x-3">
            <span className="text-2xl bg-emerald-50 p-2 rounded-2xl">🧾</span>
            <div>
              <h4 className="text-xs font-black uppercase text-[#5D4037]">Cat Expense Ledger</h4>
              <p className="text-[11px] text-[#8D6E63] mt-1">Category segregation for feeds and clinical bills, summarizing monthly totals.</p>
            </div>
          </div>
        </div>

        {/* Primary Interactive Split View Workspace */}
        <div className={`grid gap-8 ${
          activeWorkspaceView === 'both' 
            ? 'grid-cols-1 lg:grid-cols-12' 
            : 'grid-cols-1'
        }`}>
          
          {/* Column A: Simulated Phone Screen Bezel */}
          {(activeWorkspaceView === 'both' || activeWorkspaceView === 'simulator') && (
            <div className={`flex flex-col items-center justify-start ${
              activeWorkspaceView === 'both' ? 'lg:col-span-5' : 'w-full'
            }`}>
              <div className="text-center mb-4 space-y-1">
                <span className="text-xs font-black text-rose-500 uppercase tracking-widest flex items-center justify-center">
                  <Star className="w-3.5 h-3.5 mr-1 fill-current animate-spin-slow text-amber-400" /> Interactive App Screen Room
                </span>
                <p className="text-[11px] text-[#8D6E63]">Click and preview Version 1 instantly in our live smartphone simulation!</p>
              </div>
              <PhoneSimulator />
            </div>
          )}

          {/* Column B: Flutter Developer Source Code Desk */}
          {(activeWorkspaceView === 'both' || activeWorkspaceView === 'flutter') && (
            <div className={`flex flex-col justify-start ${
              activeWorkspaceView === 'both' ? 'lg:col-span-7' : 'w-full'
            }`}>
              <div className="mb-4 space-y-1">
                <span className="text-xs font-black text-[#5D4037] uppercase tracking-widest flex items-center">
                  🛠️ MeowMate Platform Flutter Source & Firebase Blueprints
                </span>
                <p className="text-[11px] text-[#8D6E63]">Explore production-ready Dart structures, models, security definitions and services ready to run natively.</p>
              </div>
              <FlutterWorkspace />
            </div>
          )}

        </div>
      </main>

      {/* Aesthetic pairing layout decorative details */}
      <footer className="max-w-7xl mx-auto px-6 mt-16 text-center text-xs text-[#8D6E63] space-y-4 border-t border-[#FEE2E2] pt-8">
        <div className="flex flex-wrap justify-center gap-6">
          <span className="flex items-center"><Heart className="w-3.5 h-3.5 text-rose-400 mr-1.5 fill-current" /> Cozy Pastel Color Aesthetics</span>
          <span className="flex items-center">⭐ Mobile-First Responsive Shells</span>
          <span className="flex items-center">📋 Completed Firebase Backend Models</span>
        </div>
        <p className="max-w-2xl mx-auto text-[11px] text-gray-400 leading-relaxed">
          The MeowMate platform is fully validated and structured with stateful caching mechanism across refreshes. Ready for immediate native compiled execution. Designed with feline-owner coziness and pristine typography.
        </p>
      </footer>

    </div>
  );
}
