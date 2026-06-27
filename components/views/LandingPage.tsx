'use client';

import { AppView } from '@/lib/types';
import { ArrowRight, Trophy, Sparkles } from 'lucide-react';

interface LandingPageProps {
  onNavigate: (view: AppView) => void;
}

export default function LandingPage({ onNavigate }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-between text-white relative overflow-hidden font-sans">
      {/* Background radial glow */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />
      
      {/* Header */}
      <header className="relative z-10 max-w-7xl w-full mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl flex items-center justify-center text-xl shadow-lg shadow-orange-500/20">
            🏆
          </div>
          <div>
            <span className="font-black text-xl tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">Chapa tu </span>
            <span className="font-black text-xl tracking-tight text-amber-400">Chamba</span>
          </div>
        </div>
        <div>
          <button
            onClick={() => onNavigate('university-dashboard')}
            className="text-sm font-medium text-slate-400 hover:text-white transition-colors bg-white/5 hover:bg-white/10 px-4 py-2 rounded-xl border border-white/10"
          >
            Panel Universidad
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 max-w-4xl mx-auto px-6 py-12 flex-1 flex flex-col items-center justify-center text-center">
        {/* Sparkle Badge */}
        <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 px-4 py-1.5 rounded-full text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-6 animate-pulse">
          <Sparkles size={14} className="text-amber-400" />
          Plataforma Gamificada de Empleabilidad
        </div>

        {/* Title */}
        <h1 className="text-5xl sm:text-7xl font-black tracking-tight leading-[1.1] mb-6">
          Tu primera chamba no es por suerte.
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-amber-300 mt-2">
            Se entrena.
          </span>
        </h1>

        {/* Description */}
        <p className="text-slate-400 text-lg sm:text-xl max-w-2xl leading-relaxed mb-10">
          Descubre tu camino, optimiza tu CV para filtros ATS, entrena entrevistas por voz y asegura tus prácticas profesionales de forma entretenida y guiada.
        </p>

        {/* Call to Action Button */}
        <div className="flex flex-col items-center gap-4 w-full">
          <button
            onClick={() => onNavigate('onboarding')}
            className="group flex items-center justify-center gap-3 bg-gradient-to-r from-amber-400 via-orange-500 to-amber-400 text-slate-950 font-black px-10 py-5 rounded-2xl text-xl shadow-xl shadow-orange-500/15 hover:shadow-orange-500/30 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer w-full sm:w-auto"
          >
            Comenzar mi Aventura Profesional
            <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" />
          </button>
          
          <p className="text-xs text-slate-500 font-medium mt-2">
            Disponible de forma gratuita para estudiantes universitarios
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 w-full border-t border-white/5 py-8 text-center text-slate-600 text-xs">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Trophy size={14} className="text-amber-400" />
            <span className="font-semibold text-slate-500">Chapa tu Chamba © 2026</span>
          </div>
          <p>Entrena tu perfil · Supera los filtros ATS · Consigue tu primera chamba</p>
        </div>
      </footer>
    </div>
  );
}
