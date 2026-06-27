'use client';

import { useEffect, useState } from 'react';
import { StudentProfile, AppView } from '@/lib/types';
import { addPoints, unlockBadge } from '@/lib/store';
import { MaestroAvatar } from '../MaestroChamba';
import Confetti from '../Confetti';
import { Trophy, Star, Zap, Share2, ArrowRight } from 'lucide-react';

interface CelebrationProps {
  profile: StudentProfile;
  onNavigate: (view: AppView) => void;
  onUpdateProfile: (profile: StudentProfile) => void;
}

export default function Celebration({ profile, onNavigate, onUpdateProfile }: CelebrationProps) {
  const [confettiActive, setConfettiActive] = useState(true);
  const [celebrated, setCelebrated] = useState(false);

  useEffect(() => {
    if (!celebrated) {
      setCelebrated(true);
      let updated = { ...profile, currentStage: 11 };
      updated = addPoints(updated, 1000);
      updated = unlockBadge(updated, 'chapa-tu-chamba');
      onUpdateProfile(updated);
    }
    const timer = setTimeout(() => setConfettiActive(false), 6000);
    return () => clearTimeout(timer);
  }, []);

  const stats = [
    { label: 'Misiones completadas', value: profile.completedMissions.length, icon: '⚡' },
    { label: 'ChambaPoints acumulados', value: profile.chambaPoints + 1000, icon: '🏆' },
    { label: 'Entrevistas practicadas', value: profile.interviewsDone, icon: '🎤' },
    { label: 'Proyectos completados', value: profile.projectsDone, icon: '💼' },
    { label: 'Vacantes postuladas', value: profile.applications.length, icon: '📨' },
    { label: 'Nivel alcanzado', value: profile.level, icon: '⭐' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-400 via-orange-500 to-red-500 flex items-center justify-center p-4 relative overflow-hidden">
      <Confetti active={confettiActive} duration={6000} />

      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden">
        {['🌟', '⭐', '✨', '🎉', '🎊', '🏆', '🥇', '💫'].map((emoji, i) => (
          <div
            key={i}
            className="absolute text-4xl opacity-20 animate-float"
            style={{
              left: `${10 + i * 12}%`,
              top: `${10 + (i % 3) * 30}%`,
              animationDelay: `${i * 0.5}s`,
            }}
          >
            {emoji}
          </div>
        ))}
      </div>

      <div className="relative z-10 max-w-2xl w-full">
        {/* Main card */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-indigo-900 to-purple-900 p-8 text-center">
            <div className="flex justify-center mb-4">
              <div className="animate-float">
                <MaestroAvatar size="lg" />
              </div>
            </div>
            <div className="text-6xl mb-4 animate-bounce-in">🏆</div>
            <h1 className="text-4xl font-black text-white mb-2">¡Chapaste tu Chamba!</h1>
            <p className="text-indigo-300 text-lg">
              {profile.name}, lo lograste. Tu primera chamba es solo el inicio de una gran aventura profesional.
            </p>
          </div>

          {/* Maestro message */}
          <div className="bg-amber-50 border-b border-amber-100 p-5">
            <div className="flex items-start gap-3">
              <MaestroAvatar size="sm" />
              <div>
                <p className="font-bold text-amber-700 text-sm mb-1">Maestro Chamba</p>
                <p className="text-amber-800 text-sm leading-relaxed">
                  ¡Lo lograste! Tu primera chamba es solo el inicio de una gran aventura profesional. Recuerda: cada reto que superaste aquí te preparó para este momento. ¡Sigue creciendo, causa! 🚀
                </p>
              </div>
            </div>
          </div>

          {/* Points reward */}
          <div className="p-6 border-b border-gray-100">
            <div className="flex items-center justify-center gap-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-5">
              <div className="text-center">
                <div className="flex items-center gap-2 justify-center mb-1">
                  <Zap size={20} className="text-amber-500" />
                  <span className="text-4xl font-black text-amber-600">+1,000</span>
                </div>
                <p className="text-amber-700 font-medium">ChambaPoints finales</p>
              </div>
              <div className="w-px h-12 bg-amber-200" />
              <div className="text-center">
                <div className="text-4xl mb-1">🏆</div>
                <p className="text-amber-700 font-medium text-sm">Insignia desbloqueada</p>
                <p className="text-amber-600 font-black text-sm">Chapa tu Chamba</p>
              </div>
            </div>
          </div>

          {/* Journey stats */}
          <div className="p-6 border-b border-gray-100">
            <h3 className="font-black text-gray-900 text-lg mb-4 text-center">Tu recorrido completo</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {stats.map(stat => (
                <div key={stat.label} className="bg-gray-50 rounded-2xl p-3 text-center">
                  <div className="text-2xl mb-1">{stat.icon}</div>
                  <p className="text-2xl font-black text-gray-900">{stat.value}</p>
                  <p className="text-gray-500 text-xs leading-tight">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Badges earned */}
          <div className="p-6 border-b border-gray-100">
            <h3 className="font-bold text-gray-900 mb-3">Insignias ganadas en tu aventura</h3>
            <div className="flex flex-wrap gap-2 justify-center">
              {profile.badges.filter(b => b.unlocked).map(badge => (
                <div
                  key={badge.id}
                  className={`w-12 h-12 ${badge.color} rounded-xl flex items-center justify-center text-2xl shadow-md`}
                  title={badge.name}
                >
                  {badge.icon}
                </div>
              ))}
              {/* Final badge */}
              <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl flex items-center justify-center text-2xl shadow-md badge-glow">
                🏆
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="p-6 space-y-3">
            <button
              onClick={() => {
                alert('¡Comparte tu logro en LinkedIn y redes sociales! #ChapaTuChamba #PrimerEmpleo');
              }}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-700 text-white font-black py-4 rounded-2xl hover:shadow-lg transition-all"
            >
              <Share2 size={20} /> Compartir mi logro
            </button>
            <button
              onClick={() => onNavigate('dashboard')}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-400 to-orange-500 text-white font-black py-4 rounded-2xl hover:shadow-lg transition-all"
            >
              Seguir creciendo profesionalmente <ArrowRight size={20} />
            </button>
          </div>
        </div>

        {/* Bottom message */}
        <div className="text-center mt-6">
          <p className="text-white font-bold text-lg">🎊 ¡Felicitaciones, {profile.name}! 🎊</p>
          <p className="text-white/80 text-sm mt-1">Entrena tu perfil. Sube de nivel. Chapa tu primera chamba.</p>
        </div>
      </div>
    </div>
  );
}
