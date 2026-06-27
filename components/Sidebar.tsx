'use client';

import { AppView, StudentProfile } from '@/lib/types';
import { LEVEL_NAMES } from '@/lib/mockData';
import { getProgressToNextLevel } from '@/lib/store';
import { MaestroAvatar } from './MaestroChamba';
import ProgressBar from './ProgressBar';
import {
  Home, Map, Search, Target, Zap, FileText, Mic, Briefcase, Send, Compass, Award, User, BarChart3, Menu, X, Brain, Users
} from 'lucide-react';
import { useState } from 'react';

interface SidebarProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  profile: StudentProfile;
  isUniversityView: boolean;
  onToggleView: () => void;
}

const NAV_ITEMS = [
  { view: 'dashboard' as AppView, label: 'Inicio', icon: Home },
  { view: 'route-map' as AppView, label: 'Mi Ruta', icon: Map },
  { view: 'diagnosis' as AppView, label: 'Diagnóstico', icon: Search },
  { view: 'target-position' as AppView, label: 'Puesto Objetivo', icon: Target },
  { view: 'missions' as AppView, label: 'Mis Misiones', icon: Zap },
  { view: 'skills' as AppView, label: 'Habilidades', icon: Brain },
  { view: 'cv' as AppView, label: 'Mi CV', icon: FileText },
  { view: 'interview' as AppView, label: 'Entrevistas', icon: Mic },
  { view: 'mentors' as AppView, label: 'Mentores', icon: Users },
  { view: 'vacancies' as AppView, label: 'Vacantes', icon: Briefcase },
  { view: 'applications' as AppView, label: 'Seguimiento', icon: Send },
  { view: 'rewards' as AppView, label: 'Recompensas', icon: Award },
];

export default function Sidebar({ currentView, onNavigate, profile, isUniversityView, onToggleView }: SidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const progress = getProgressToNextLevel(profile.chambaPoints, profile.level);

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="p-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl flex items-center justify-center text-xl shadow-lg">
            🏆
          </div>
          <div>
            <h1 className="font-black text-white text-sm leading-tight">Chapa tu</h1>
            <h1 className="font-black text-amber-400 text-sm leading-tight">Chamba</h1>
          </div>
        </div>
      </div>

      {/* Profile mini */}
      {!isUniversityView && profile.onboardingComplete && (
        <div className="p-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center text-xl">
              {profile.avatar}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white font-semibold text-sm truncate">{profile.name || 'Estudiante'}</p>
              <p className="text-amber-300 text-xs truncate">{LEVEL_NAMES[profile.level]}</p>
            </div>
          </div>
          <div className="mt-3">
            <div className="flex justify-between text-xs text-gray-400 mb-1">
              <span>⚡ {profile.chambaPoints} pts</span>
              <span>Nv. {profile.level}</span>
            </div>
            <ProgressBar value={progress} color="yellow" size="sm" showLabel={false} />
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 p-3 overflow-y-auto">
        {!isUniversityView ? (
          <div className="space-y-1">
            {NAV_ITEMS.map(item => {
              const Icon = item.icon;
              const isActive = currentView === item.view;
              return (
                <button
                  key={item.view}
                  onClick={() => { onNavigate(item.view); setMobileOpen(false); }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/30'
                      : 'text-gray-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                  {isActive && <div className="ml-auto w-1.5 h-1.5 bg-white rounded-full" />}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="space-y-1">
            <button
              onClick={() => { onNavigate('university-dashboard'); setMobileOpen(false); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                currentView === 'university-dashboard' ? 'bg-amber-500 text-white' : 'text-gray-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              <BarChart3 size={18} />
              <span>Dashboard</span>
            </button>
          </div>
        )}
      </nav>

      {/* View toggle */}
      <div className="p-3 border-t border-white/10">
        <button
          onClick={onToggleView}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-300 hover:bg-white/10 hover:text-white transition-all"
        >
          {isUniversityView ? <User size={18} /> : <BarChart3 size={18} />}
          <span>{isUniversityView ? 'Vista Alumno' : 'Vista Universidad'}</span>
        </button>
      </div>

      {/* Maestro */}
      {!isUniversityView && (
        <div className="p-3 border-t border-white/10">
          <div className="flex items-center gap-2">
            <MaestroAvatar size="sm" />
            <div>
              <p className="text-amber-400 text-xs font-bold">Maestro Chamba</p>
              <p className="text-gray-400 text-xs">Tu mentor virtual</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 w-10 h-10 bg-indigo-900 rounded-xl flex items-center justify-center text-white shadow-lg"
      >
        {mobileOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 bg-black/50 z-40" onClick={() => setMobileOpen(false)} />
      )}

      {/* Mobile sidebar */}
      <div className={`lg:hidden fixed left-0 top-0 h-full w-64 bg-gradient-to-b from-indigo-950 to-purple-950 z-40 transform transition-transform duration-300 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <SidebarContent />
      </div>

      {/* Desktop sidebar */}
      <div className="hidden lg:flex flex-col w-64 bg-gradient-to-b from-indigo-950 to-purple-950 h-screen sticky top-0 flex-shrink-0">
        <SidebarContent />
      </div>
    </>
  );
}
