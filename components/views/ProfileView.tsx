'use client';

import { StudentProfile, AppView } from '@/lib/types';
import { LEVEL_NAMES, LEVEL_POINTS } from '@/lib/mockData';
import { getProgressToNextLevel } from '@/lib/store';
import ProgressBar from '../ProgressBar';
import { BadgeGrid } from '../BadgeCard';
import { MaestroInlineCard } from '../MaestroChamba';
import { Zap, Flame, Star, Trophy, Target, FileText, Mic } from 'lucide-react';

interface ProfileViewProps {
  profile: StudentProfile;
  onNavigate: (view: AppView) => void;
}

export default function ProfileView({ profile, onNavigate }: ProfileViewProps) {
  const progress = getProgressToNextLevel(profile.chambaPoints, profile.level);
  const nextLevelPoints = LEVEL_POINTS[Math.min(profile.level + 1, 10)];
  const currentLevelPoints = LEVEL_POINTS[profile.level];

  return (
    <div className="p-4 sm:p-6 max-w-3xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-black text-gray-900 mb-2">🏅 Mis Recompensas</h1>
        <p className="text-gray-500">Tu progreso, insignias y logros en Chapa tu Chamba.</p>
      </div>

      {/* Profile card */}
      <div className="bg-gradient-to-br from-indigo-900 to-purple-900 rounded-2xl p-6 text-white mb-6">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-20 h-20 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl flex items-center justify-center text-4xl shadow-lg">
            {profile.avatar}
          </div>
          <div>
            <h2 className="text-2xl font-black">{profile.name}</h2>
            <p className="text-indigo-300">{profile.career} · {profile.cycle}</p>
            <p className="text-indigo-400 text-sm">{profile.university}</p>
          </div>
        </div>

        <div className="bg-white/10 rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <div>
              <p className="text-indigo-300 text-xs">Nivel actual</p>
              <p className="font-black text-lg">Nivel {profile.level}: {LEVEL_NAMES[profile.level]}</p>
            </div>
            <div className="text-right">
              <p className="text-indigo-300 text-xs">ChambaPoints</p>
              <p className="font-black text-2xl text-amber-400">{profile.chambaPoints}</p>
            </div>
          </div>
          <ProgressBar value={progress} color="yellow" size="lg" showLabel={false} />
          <p className="text-indigo-300 text-xs mt-1">
            {profile.chambaPoints - currentLevelPoints} / {nextLevelPoints - currentLevelPoints} pts para Nivel {Math.min(profile.level + 1, 10)}
          </p>
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {[
          { icon: Zap, label: 'ChambaPoints', value: profile.chambaPoints, color: 'text-amber-600', bg: 'bg-amber-50' },
          { icon: Flame, label: 'Racha', value: `${profile.streak} días`, color: 'text-red-600', bg: 'bg-red-50' },
          { icon: Star, label: 'Misiones', value: profile.completedMissions.length, color: 'text-purple-600', bg: 'bg-purple-50' },
          { icon: Trophy, label: 'Insignias', value: profile.badges.filter(b => b.unlocked).length, color: 'text-emerald-600', bg: 'bg-emerald-50' },
        ].map(stat => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className={`${stat.bg} rounded-2xl p-4 text-center`}>
              <Icon size={20} className={`${stat.color} mx-auto mb-2`} />
              <p className={`text-2xl font-black ${stat.color}`}>{stat.value}</p>
              <p className="text-gray-500 text-xs mt-1">{stat.label}</p>
            </div>
          );
        })}
      </div>

      {/* Activity stats */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-6">
        <h3 className="font-bold text-gray-900 mb-4">Actividad en la plataforma</h3>
        <div className="space-y-3">
          {[
            { icon: Target, label: 'Puesto objetivo', value: profile.targetPosition || 'No definido', color: 'text-amber-600' },
            { icon: FileText, label: 'Score ATS del CV', value: `${profile.cvScore}%`, color: profile.cvScore >= 80 ? 'text-emerald-600' : 'text-orange-600' },
            { icon: Mic, label: 'Entrevistas practicadas', value: profile.interviewsDone, color: 'text-indigo-600' },
            { icon: Trophy, label: 'Proyectos completados', value: profile.projectsDone, color: 'text-purple-600' },
            { icon: Zap, label: 'Postulaciones realizadas', value: profile.applications.length, color: 'text-blue-600' },
          ].map(item => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                <div className="flex items-center gap-3">
                  <Icon size={16} className="text-gray-400" />
                  <span className="text-gray-600 text-sm">{item.label}</span>
                </div>
                <span className={`font-bold text-sm ${item.color}`}>{item.value}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Badges */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-gray-900">Mis insignias</h3>
          <span className="text-sm text-gray-500">
            {profile.badges.filter(b => b.unlocked).length}/{profile.badges.length} desbloqueadas
          </span>
        </div>
        <BadgeGrid badges={profile.badges} />
      </div>

      {/* Level progression */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-6">
        <h3 className="font-bold text-gray-900 mb-4">Progresión de niveles</h3>
        <div className="space-y-3">
          {Object.entries(LEVEL_NAMES).map(([lvl, name]) => {
            const level = parseInt(lvl);
            const isCompleted = profile.level > level;
            const isCurrent = profile.level === level;
            const isLocked = profile.level < level;

            return (
              <div key={lvl} className={`flex items-center gap-3 p-3 rounded-xl ${
                isCurrent ? 'bg-amber-50 border-2 border-amber-200' :
                isCompleted ? 'bg-emerald-50' : 'bg-gray-50'
              }`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-black flex-shrink-0 ${
                  isCompleted ? 'bg-emerald-500 text-white' :
                  isCurrent ? 'bg-amber-400 text-white' :
                  'bg-gray-200 text-gray-400'
                }`}>
                  {isCompleted ? '✓' : level}
                </div>
                <div className="flex-1">
                  <p className={`font-bold text-sm ${isLocked ? 'text-gray-400' : 'text-gray-900'}`}>{name}</p>
                  <p className="text-xs text-gray-400">{LEVEL_POINTS[level]} pts</p>
                </div>
                {isCurrent && (
                  <span className="text-xs bg-amber-400 text-white px-2 py-0.5 rounded-full font-bold">ACTUAL</span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <MaestroInlineCard
        message={`¡Buenazo, ${profile.name}! Llevas ${profile.chambaPoints} ChambaPoints y ${profile.badges.filter(b => b.unlocked).length} insignias. ¡Sigue así que tu primera chamba está cerca!`}
        title="Maestro Chamba"
      />
    </div>
  );
}
