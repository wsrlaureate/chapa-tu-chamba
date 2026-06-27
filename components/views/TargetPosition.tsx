'use client';

import { useState } from 'react';
import { StudentProfile, AppView } from '@/lib/types';
import { POSITIONS_BY_CAREER } from '@/lib/mockData';
import { addPoints, unlockBadge } from '@/lib/store';
import { MaestroInlineCard } from '../MaestroChamba';
import ProgressBar from '../ProgressBar';
import Confetti, { PointsPopup } from '../Confetti';
import { ArrowRight, Zap, ChevronRight, Sparkles } from 'lucide-react';

interface TargetPositionProps {
  profile: StudentProfile;
  onNavigate: (view: AppView) => void;
  onUpdateProfile: (profile: StudentProfile) => void;
}

// Mini-reto exploratorio para ruta2
const MINI_CHALLENGES: Record<string, { question: string; options: string[]; correct: number; feedback: string }> = {
  'Practicante de Business Intelligence': {
    question: 'Tienes datos de ventas de 3 meses. ¿Qué harías primero?',
    options: ['Crear un gráfico de barras para ver la tendencia', 'Calcular el promedio de ventas', 'Identificar el mes con mayor caída', 'Buscar patrones por producto'],
    correct: 2,
    feedback: '¡Exacto! Un analista siempre busca primero las anomalías. Tienes mente de BI.',
  },
  'Practicante de Marketing Digital': {
    question: 'Tu campaña tiene 10,000 impresiones pero solo 50 clics. ¿Qué revisas?',
    options: ['El presupuesto asignado', 'El copy y la imagen del anuncio', 'La hora de publicación', 'El número de seguidores'],
    correct: 1,
    feedback: '¡Correcto! El CTR bajo indica que el mensaje no engancha. Tienes instinto de marketer.',
  },
  'Practicante Financiero': {
    question: 'Los gastos subieron 15% pero los ingresos solo 5%. ¿Qué haces?',
    options: ['Aumentar precios inmediatamente', 'Analizar qué gastos crecieron más', 'Pedir más presupuesto', 'Esperar al siguiente mes'],
    correct: 1,
    feedback: '¡Bien! Primero identificas el origen del problema. Tienes mente financiera.',
  },
  'Practicante de Selección': {
    question: 'Tienes 50 CVs para un puesto. ¿Por dónde empiezas?',
    options: ['Leer todos de principio a fin', 'Definir los criterios clave del puesto', 'Llamar a los primeros 10', 'Buscar los más bonitos'],
    correct: 1,
    feedback: '¡Exacto! Sin criterios claros, la selección es subjetiva. Tienes perfil de RRHH.',
  },
  'Practicante de Procesos': {
    question: 'Un proceso tarda 3 horas pero debería tardar 1. ¿Qué haces?',
    options: ['Contratar más personal', 'Mapear el proceso paso a paso para encontrar cuellos de botella', 'Comprar nueva tecnología', 'Cambiar al equipo'],
    correct: 1,
    feedback: '¡Correcto! Primero entiendes el proceso antes de proponer soluciones. Tienes mente de operaciones.',
  },
};

export default function TargetPosition({ profile, onNavigate, onUpdateProfile }: TargetPositionProps) {
  const [phase, setPhase] = useState<'select' | 'challenge' | 'confirmed'>(
    profile.targetPosition ? 'confirmed' : 'select'
  );
  const [selected, setSelected] = useState(profile.targetPosition || '');
  const [selectedArea, setSelectedArea] = useState(profile.targetArea || '');
  const [challengeAnswer, setChallengeAnswer] = useState<number | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showPoints, setShowPoints] = useState(false);

  const positions = POSITIONS_BY_CAREER[profile.career] || POSITIONS_BY_CAREER['Administración'];
  const challenge = MINI_CHALLENGES[selected];
  const isRuta2 = profile.routeType === 'ruta2';

  const handleSelectPosition = (pos: { position: string; area: string }) => {
    setSelected(pos.position);
    setSelectedArea(pos.area);
    if (isRuta2 && MINI_CHALLENGES[pos.position]) {
      // Show mini challenge first
      setPhase('challenge');
    } else {
      confirmPosition(pos.position, pos.area);
    }
  };

  const confirmPosition = (pos: string, area: string) => {
    setShowConfetti(true);
    setShowPoints(true);
    setPhase('confirmed');
    let updated = {
      ...profile,
      targetPosition: pos,
      targetArea: area,
      currentStage: Math.max(profile.currentStage, 5),
    };
    updated = addPoints(updated, 100);
    updated = unlockBadge(updated, 'tengo-objetivo');
    onUpdateProfile(updated);
  };

  const handleChallengeAnswer = (idx: number) => {
    setChallengeAnswer(idx);
    setTimeout(() => {
      confirmPosition(selected, selectedArea);
    }, 1800);
  };

  return (
    <div className="p-4 sm:p-6 max-w-2xl mx-auto">
      <Confetti active={showConfetti} />
      <PointsPopup points={100} visible={showPoints} onHide={() => setShowPoints(false)} />

      {/* CONFIRMED STATE */}
      {phase === 'confirmed' && (
        <div className="animate-slide-up space-y-5">
          <div className="bg-gradient-to-br from-amber-400 to-orange-500 rounded-3xl p-6 text-white shadow-xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center text-3xl">🎯</div>
              <div>
                <p className="text-white/70 text-sm">Tu puesto objetivo</p>
                <p className="text-2xl font-black leading-tight">{profile.targetPosition}</p>
              </div>
            </div>
            <div className="bg-white/20 rounded-2xl p-4">
              <div className="flex justify-between text-sm mb-2">
                <span className="font-medium">Preparación actual</span>
                <span className="font-black">{profile.cvScore}%</span>
              </div>
              <ProgressBar value={profile.cvScore} color="yellow" size="lg" showLabel={false} />
              <p className="text-white/70 text-xs mt-2">Meta para postular: 80%</p>
            </div>
          </div>

          <MaestroInlineCard
            message="¡Excelente elección! Ya sabes a dónde quieres llegar. Ahora toca entrenar para estar listo cuando aparezca la oportunidad."
            title="Maestro Chamba"
          />

          {/* Skills gap */}
          {positions.find(p => p.position === profile.targetPosition) && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <p className="font-bold text-gray-900 mb-3 text-sm">Skills que necesitas dominar</p>
              <div className="flex flex-wrap gap-2">
                {positions.find(p => p.position === profile.targetPosition)?.skills.map(skill => (
                  <span key={skill} className={`px-3 py-1.5 rounded-xl text-sm font-medium ${
                    profile.skills.some(s => s.toLowerCase().includes(skill.toLowerCase()))
                      ? 'bg-emerald-100 text-emerald-700'
                      : 'bg-orange-100 text-orange-700'
                  }`}>
                    {profile.skills.some(s => s.toLowerCase().includes(skill.toLowerCase())) ? '✓ ' : '⚡ '}{skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => onNavigate('missions')}
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-amber-400 to-orange-500 text-white font-black py-4 rounded-2xl shadow-lg active:scale-95 transition-all"
            >
              <Zap size={18} /> Entrenar
            </button>
            <button
              onClick={() => { setPhase('select'); setSelected(''); }}
              className="flex items-center justify-center gap-2 border-2 border-gray-200 text-gray-600 font-bold py-4 rounded-2xl hover:border-gray-300 transition-all"
            >
              Cambiar objetivo
            </button>
          </div>
        </div>
      )}

      {/* MINI CHALLENGE (ruta2) */}
      {phase === 'challenge' && challenge && (
        <div className="animate-slide-up space-y-5">
          <div className="text-center mb-2">
            <span className="bg-purple-100 text-purple-700 text-xs font-bold px-3 py-1 rounded-full">Mini reto exploratorio</span>
          </div>
          <div className="bg-gradient-to-br from-purple-900 to-indigo-900 rounded-3xl p-6 text-white">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles size={18} className="text-amber-400" />
              <span className="text-purple-300 text-sm font-medium">Prueba si este puesto es para ti</span>
            </div>
            <p className="text-lg font-bold leading-snug">{challenge.question}</p>
          </div>

          <div className="space-y-3">
            {challenge.options.map((opt, i) => (
              <button
                key={i}
                onClick={() => challengeAnswer === null && handleChallengeAnswer(i)}
                disabled={challengeAnswer !== null}
                className={`w-full text-left p-4 rounded-2xl border-2 font-medium text-sm transition-all ${
                  challengeAnswer === null
                    ? 'border-gray-200 bg-white hover:border-purple-300 hover:bg-purple-50 active:scale-95'
                    : challengeAnswer === i
                    ? i === challenge.correct
                      ? 'border-emerald-400 bg-emerald-50 text-emerald-700'
                      : 'border-red-300 bg-red-50 text-red-600'
                    : i === challenge.correct
                    ? 'border-emerald-400 bg-emerald-50 text-emerald-700'
                    : 'border-gray-100 bg-gray-50 text-gray-400'
                }`}
              >
                <span className="font-bold mr-2">{String.fromCharCode(65 + i)}.</span> {opt}
              </button>
            ))}
          </div>

          {challengeAnswer !== null && (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 animate-slide-up">
              <p className="text-amber-800 text-sm">
                <strong>Maestro Chamba:</strong> {challenge.feedback}
              </p>
            </div>
          )}

          <button onClick={() => setPhase('select')} className="text-gray-400 text-sm mx-auto block hover:text-gray-600">
            ← Volver a elegir
          </button>
        </div>
      )}

      {/* SELECT STATE */}
      {phase === 'select' && (
        <div className="animate-slide-up space-y-5">
          <div>
            <h1 className="text-2xl font-black text-gray-900 mb-1">🎯 Puesto Objetivo</h1>
            <p className="text-gray-500 text-sm">Elige el puesto que quieres conseguir.</p>
          </div>

          <MaestroInlineCard
            message={
              isRuta2
                ? 'Todavía no tienes un puesto objetivo, pero tranquilo. Vamos a probar un mini reto para descubrir dónde brillas más.'
                : 'Elige el puesto que quieres conseguir. Esto guiará todo tu entrenamiento.'
            }
            title="Maestro Chamba"
          />

          {isRuta2 && (
            <div className="bg-purple-50 border border-purple-200 rounded-2xl p-4">
              <div className="flex items-center gap-2">
                <Sparkles size={16} className="text-purple-500" />
                <p className="text-purple-700 text-sm font-medium">Al elegir un puesto, harás un mini reto para confirmar si es para ti.</p>
              </div>
            </div>
          )}

          <div className="space-y-3">
            {positions.map(pos => (
              <button
                key={pos.position}
                onClick={() => handleSelectPosition(pos)}
                className="w-full flex items-center gap-4 p-4 bg-white rounded-2xl border-2 border-gray-100 hover:border-amber-300 hover:shadow-md transition-all active:scale-[0.98] text-left group"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-amber-100 to-orange-100 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 group-hover:from-amber-400 group-hover:to-orange-500 transition-all">
                  🎯
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-gray-900 text-sm">{pos.position}</p>
                  <p className="text-gray-400 text-xs mt-0.5">{pos.area} · {pos.challenge}</p>
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {pos.skills.slice(0, 3).map(s => (
                      <span key={s} className="bg-indigo-50 text-indigo-600 text-xs px-2 py-0.5 rounded-full">{s}</span>
                    ))}
                  </div>
                </div>
                <ChevronRight size={18} className="text-gray-300 group-hover:text-amber-400 flex-shrink-0 transition-colors" />
              </button>
            ))}
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-center gap-3">
            <Zap size={16} className="text-amber-500 flex-shrink-0" />
            <p className="text-amber-700 text-sm">Al elegir tu puesto: <strong>+100 ChambaPoints</strong> + Insignia "Tengo un Objetivo"</p>
          </div>
        </div>
      )}
    </div>
  );
}
