'use client';

import { useState } from 'react';
import { StudentProfile, RouteType } from '@/lib/types';
import { addPoints, unlockBadge } from '@/lib/store';
import { MaestroAvatar } from '../MaestroChamba';
import { ArrowLeft } from 'lucide-react';
import Confetti, { PointsPopup } from '../Confetti';

interface OnboardingProps {
  profile: StudentProfile;
  onComplete: (profile: StudentProfile) => void;
}

const CAREERS = [
  { name: 'Administración', emoji: '📊' },
  { name: 'Marketing', emoji: '📣' },
  { name: 'Ing. de Sistemas', emoji: '💻' },
  { name: 'Contabilidad', emoji: '🧾' },
  { name: 'Psicología', emoji: '🧠' },
  { name: 'Economía', emoji: '📈' },
  { name: 'Comunicaciones', emoji: '📡' },
  { name: 'Derecho', emoji: '⚖️' },
  { name: 'Otra', emoji: '🎓' },
];

const AVATARS = ['👨‍🎓','👩‍🎓','👨‍💼','👩‍💼','👨‍💻','👩‍💻','👨‍🎨','👩‍🎨','🧑‍🚀','👩‍🔬','🧑‍🏫','👩‍🏫'];

const ROUTE_OPTIONS = [
  {
    id: 'ruta1' as RouteType,
    emoji: '🎯',
    title: 'Ya sé qué puesto quiero',
    desc: 'Tengo claro mi objetivo y quiero prepararme.',
    gradient: 'from-amber-400 to-orange-500',
  },
  {
    id: 'ruta2' as RouteType,
    emoji: '🔍',
    title: 'Todavía no sé en qué trabajar',
    desc: 'Quiero explorar y descubrir dónde puedo brillar.',
    gradient: 'from-purple-500 to-indigo-600',
  },
  {
    id: 'ruta3' as RouteType,
    emoji: '🏋️',
    title: 'Necesito ganar experiencia',
    desc: 'Quiero construir proyectos y demostrar lo que sé.',
    gradient: 'from-emerald-500 to-teal-600',
  },
];

const MAESTRO_MESSAGES = [
  '¡Hola! Soy el Maestro Chamba. ¿Cómo te llamas?',
  '¡Genial! ¿Qué carrera estudias?',
  '¿En qué ciclo estás?',
  '¿Cuál es tu situación actual?',
  'Elige tu avatar. ¡Será tu identidad!',
  '¡Todo listo! Tu aventura comienza ahora.',
];

const TOTAL_STEPS = 6;

export default function Onboarding({ profile, onComplete }: OnboardingProps) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState({
    name: profile.name || '',
    career: profile.career || '',
    cycle: profile.cycle || '',
    routeType: profile.routeType as RouteType,
    avatar: profile.avatar || '👨‍🎓',
  });
  const [showConfetti, setShowConfetti] = useState(false);
  const [showPoints, setShowPoints] = useState(false);

  const goNext = () => setStep(s => Math.min(s + 1, TOTAL_STEPS - 1));
  const goBack = () => setStep(s => Math.max(s - 1, 0));

  const handleComplete = () => {
    setShowConfetti(true);
    setShowPoints(true);
    let updated = {
      ...profile,
      ...data,
      career: data.career === 'Ing. de Sistemas' ? 'Ingeniería de Sistemas' : data.career,
      university: 'UPC',
      onboardingComplete: true,
      currentStage: 1,
    };
    updated = addPoints(updated, 50);
    updated = unlockBadge(updated, 'primer-paso');
    setTimeout(() => onComplete(updated), 2500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-indigo-900 flex flex-col items-center justify-center p-4">
      <Confetti active={showConfetti} />
      <PointsPopup points={50} visible={showPoints} onHide={() => setShowPoints(false)} />

      {/* Progress dots */}
      <div className="flex gap-2 mb-8">
        {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
          <div
            key={i}
            className={`rounded-full transition-all duration-500 ${
              i === step ? 'w-6 h-3 bg-amber-400' : i < step ? 'w-3 h-3 bg-amber-400/60' : 'w-3 h-3 bg-white/20'
            }`}
          />
        ))}
      </div>

      <div className="w-full max-w-sm">
        {/* Maestro header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="animate-float flex-shrink-0">
            <MaestroAvatar size="sm" />
          </div>
          <div className="bg-white/10 backdrop-blur rounded-2xl px-4 py-3 flex-1">
            <p className="text-white text-sm font-medium leading-snug">{MAESTRO_MESSAGES[step]}</p>
          </div>
        </div>

        <div className="animate-slide-up">
          {/* Step 0: Name */}
          {step === 0 && (
            <div className="space-y-4">
              <input
                type="text"
                value={data.name}
                onChange={e => setData({ ...data, name: e.target.value })}
                placeholder="Tu nombre..."
                className="w-full bg-white rounded-2xl px-5 py-5 text-xl font-bold text-gray-900 focus:outline-none focus:ring-4 focus:ring-amber-400/50 placeholder:text-gray-300 text-center"
                onKeyDown={e => e.key === 'Enter' && data.name.trim() && goNext()}
                autoFocus
              />
              <button
                onClick={goNext}
                disabled={!data.name.trim()}
                className={`w-full py-4 rounded-2xl font-black text-lg transition-all ${
                  data.name.trim()
                    ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-white shadow-lg shadow-amber-500/30 active:scale-95'
                    : 'bg-white/10 text-white/30 cursor-not-allowed'
                }`}
              >
                Continuar →
              </button>
            </div>
          )}

          {/* Step 1: Career */}
          {step === 1 && (
            <div className="grid grid-cols-3 gap-3">
              {CAREERS.map(c => (
                <button
                  key={c.name}
                  onClick={() => { setData({ ...data, career: c.name }); setTimeout(goNext, 200); }}
                  className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all active:scale-95 ${
                    data.career === c.name
                      ? 'border-amber-400 bg-amber-400/20 scale-105'
                      : 'border-white/20 bg-white/10 hover:border-amber-400/50'
                  }`}
                >
                  <span className="text-3xl">{c.emoji}</span>
                  <span className="text-white text-xs font-medium text-center leading-tight">{c.name}</span>
                </button>
              ))}
            </div>
          )}

          {/* Step 2: Cycle */}
          {step === 2 && (
            <div className="space-y-4">
              {['7.º ciclo', '8.º ciclo'].map(cycle => (
                <button
                  key={cycle}
                  onClick={() => { setData({ ...data, cycle }); setTimeout(goNext, 200); }}
                  className={`w-full py-6 rounded-2xl border-2 font-black text-2xl transition-all active:scale-95 ${
                    data.cycle === cycle
                      ? 'border-amber-400 bg-amber-400/20 text-amber-300'
                      : 'border-white/20 bg-white/10 text-white hover:border-amber-400/50'
                  }`}
                >
                  {cycle}
                </button>
              ))}
            </div>
          )}

          {/* Step 3: Route */}
          {step === 3 && (
            <div className="space-y-3">
              {ROUTE_OPTIONS.map(opt => (
                <button
                  key={opt.id}
                  onClick={() => { setData({ ...data, routeType: opt.id }); setTimeout(goNext, 250); }}
                  className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 transition-all active:scale-95 text-left ${
                    data.routeType === opt.id
                      ? 'border-amber-400 bg-amber-400/20'
                      : 'border-white/20 bg-white/10 hover:border-amber-400/50'
                  }`}
                >
                  <div className={`w-14 h-14 bg-gradient-to-br ${opt.gradient} rounded-xl flex items-center justify-center text-3xl flex-shrink-0 shadow-lg`}>
                    {opt.emoji}
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm">{opt.title}</p>
                    <p className="text-white/60 text-xs mt-0.5">{opt.desc}</p>
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* Step 4: Avatar */}
          {step === 4 && (
            <div className="grid grid-cols-4 gap-3">
              {AVATARS.map(av => (
                <button
                  key={av}
                  onClick={() => { setData({ ...data, avatar: av }); setTimeout(goNext, 200); }}
                  className={`aspect-square rounded-2xl flex items-center justify-center text-4xl border-2 transition-all active:scale-95 ${
                    data.avatar === av
                      ? 'border-amber-400 bg-amber-400/20 scale-110 shadow-lg'
                      : 'border-white/20 bg-white/10 hover:border-amber-400/50'
                  }`}
                >
                  {av}
                </button>
              ))}
            </div>
          )}

          {/* Step 5: Welcome */}
          {step === 5 && (
            <div className="text-center space-y-5">
              <div className="text-7xl animate-bounce-in">🎉</div>
              <div>
                <h2 className="text-3xl font-black text-white">¡Hola, {data.name}!</h2>
                <p className="text-white/70 mt-2">Tu aventura profesional comienza ahora.</p>
              </div>
              <div className="bg-white/10 rounded-2xl p-5 space-y-3">
                <div className="flex items-center justify-center gap-3">
                  <span className="text-3xl">⚡</span>
                  <div className="text-left">
                    <p className="text-amber-400 font-black text-2xl">+50 ChambaPoints</p>
                    <p className="text-white/60 text-sm">Por completar tu registro</p>
                  </div>
                </div>
                <div className="flex items-center justify-center gap-2 bg-white/10 rounded-xl p-3">
                  <span className="text-xl">👣</span>
                  <p className="text-white text-sm font-medium">Insignia desbloqueada: <strong className="text-amber-400">Primer Paso</strong></p>
                </div>
              </div>
              <button
                onClick={handleComplete}
                className="w-full py-5 bg-gradient-to-r from-amber-400 to-orange-500 text-white font-black text-xl rounded-2xl shadow-lg shadow-amber-500/30 active:scale-95 transition-all"
              >
                ¡Comenzar aventura! 🚀
              </button>
            </div>
          )}
        </div>

        {step > 0 && step < 5 && (
          <button
            onClick={goBack}
            className="flex items-center gap-2 text-white/50 hover:text-white/80 transition-colors mt-6 mx-auto"
          >
            <ArrowLeft size={16} /> Atrás
          </button>
        )}
      </div>
    </div>
  );
}
