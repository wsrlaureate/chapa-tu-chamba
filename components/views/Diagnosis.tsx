'use client';

import { useState } from 'react';
import { StudentProfile, AppView } from '@/lib/types';
import { DIAGNOSIS_RESULTS } from '@/lib/mockData';
import { addPoints, unlockBadge } from '@/lib/store';
import { MaestroInlineCard } from '../MaestroChamba';
import ProgressBar, { CircularProgress } from '../ProgressBar';
import Confetti, { PointsPopup } from '../Confetti';
import { ArrowRight, CheckCircle, AlertCircle, Zap, TrendingUp } from 'lucide-react';

interface DiagnosisProps {
  profile: StudentProfile;
  onNavigate: (view: AppView) => void;
  onUpdateProfile: (profile: StudentProfile) => void;
}

const QUESTIONS = [
  {
    id: 'q1',
    text: '¿Cuál es tu nivel de claridad sobre qué tipo de trabajo quieres?',
    options: ['Muy claro, ya sé exactamente qué quiero', 'Tengo algunas ideas pero no estoy seguro', 'No tengo idea todavía', 'Estoy explorando opciones'],
  },
  {
    id: 'q2',
    text: '¿Cuáles son tus cursos favoritos en la universidad?',
    options: ['Análisis de datos y estadística', 'Marketing y comunicación', 'Finanzas y contabilidad', 'Gestión de personas y organizaciones'],
  },
  {
    id: 'q3',
    text: '¿Qué herramientas digitales manejas?',
    options: ['Excel avanzado y herramientas de datos', 'Redes sociales y herramientas de diseño', 'Software contable y financiero', 'Herramientas de gestión y productividad'],
  },
  {
    id: 'q4',
    text: '¿Cómo describes tu habilidad para comunicarte?',
    options: ['Excelente, me expreso muy bien', 'Buena, aunque puedo mejorar', 'Regular, me cuesta en público', 'Prefiero comunicarme por escrito'],
  },
  {
    id: 'q5',
    text: '¿Tienes alguna experiencia laboral o de voluntariado?',
    options: ['Sí, tengo experiencia laboral formal', 'Solo voluntariados o proyectos académicos', 'Pequeñas experiencias informales', 'No tengo experiencia aún'],
  },
  {
    id: 'q6',
    text: '¿Qué tipo de ambiente de trabajo prefieres?',
    options: ['Analítico, con datos y métricas', 'Creativo, con ideas y contenido', 'Estructurado, con procesos claros', 'Social, trabajando con personas'],
  },
];

export default function Diagnosis({ profile, onNavigate, onUpdateProfile }: DiagnosisProps) {
  const [phase, setPhase] = useState<'intro' | 'questions' | 'results'>(
    profile.diagnosisComplete ? 'results' : 'intro'
  );
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [showConfetti, setShowConfetti] = useState(false);
  const [showPoints, setShowPoints] = useState(false);

  const result = DIAGNOSIS_RESULTS[profile.routeType || 'ruta1'];

  const handleAnswer = (optionIndex: number) => {
    const newAnswers = { ...answers, [QUESTIONS[currentQ].id]: optionIndex };
    setAnswers(newAnswers);

    if (currentQ < QUESTIONS.length - 1) {
      setTimeout(() => setCurrentQ(currentQ + 1), 300);
    } else {
      setTimeout(() => {
        setPhase('results');
        if (!profile.diagnosisComplete) {
          setShowConfetti(true);
          setShowPoints(true);
          let updated = { ...profile, diagnosisComplete: true, currentStage: Math.max(profile.currentStage, 4) };
          updated = addPoints(updated, 150);
          updated = unlockBadge(updated, 'descubridor');
          onUpdateProfile(updated);
        }
      }, 400);
    }
  };

  return (
    <div className="p-4 sm:p-6 max-w-3xl mx-auto">
      <Confetti active={showConfetti} />
      <PointsPopup points={150} visible={showPoints} onHide={() => setShowPoints(false)} />

      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-black text-gray-900 mb-2">🔍 Diagnóstico de Empleabilidad</h1>
        <p className="text-gray-500">Descubre tus fortalezas y las áreas donde puedes mejorar.</p>
      </div>

      {phase === 'intro' && (
        <div className="animate-slide-up">
          <MaestroInlineCard
            message="Vamos a hacer un diagnóstico rápido para entender mejor tu perfil. No hay respuestas correctas o incorrectas. ¡Sé honesto y descubriremos juntos dónde puedes brillar!"
            title="Maestro Chamba"
          />
          <div className="mt-6 bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="text-xl font-black text-gray-900 mb-4">¿Qué vas a descubrir?</h2>
            <div className="space-y-3 mb-6">
              {[
                { icon: '💪', text: 'Tus principales fortalezas profesionales' },
                { icon: '🎯', text: 'Las áreas donde tienes mayor afinidad' },
                { icon: '📈', text: 'Tu nivel de preparación actual' },
                { icon: '🔧', text: 'Las brechas que necesitas cerrar' },
                { icon: '💼', text: 'Los puestos más compatibles con tu perfil' },
              ].map(item => (
                <div key={item.text} className="flex items-center gap-3">
                  <span className="text-xl">{item.icon}</span>
                  <span className="text-gray-700 text-sm">{item.text}</span>
                </div>
              ))}
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6">
              <div className="flex items-center gap-2">
                <Zap size={16} className="text-amber-500" />
                <span className="text-amber-700 font-bold text-sm">Recompensa: +150 ChambaPoints + Insignia Descubridor de Talento</span>
              </div>
            </div>
            <button
              onClick={() => setPhase('questions')}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-400 to-orange-500 text-white font-black py-4 rounded-2xl text-lg hover:shadow-lg transition-all"
            >
              Comenzar diagnóstico <ArrowRight size={20} />
            </button>
          </div>
        </div>
      )}

      {phase === 'questions' && (
        <div className="animate-slide-up">
          {/* Progress */}
          <div className="mb-6">
            <div className="flex justify-between text-sm text-gray-500 mb-2">
              <span>Pregunta {currentQ + 1} de {QUESTIONS.length}</span>
              <span>{Math.round(((currentQ) / QUESTIONS.length) * 100)}% completado</span>
            </div>
            <ProgressBar value={Math.round(((currentQ) / QUESTIONS.length) * 100)} color="purple" size="md" showLabel={false} />
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">{QUESTIONS[currentQ].text}</h2>
            <div className="space-y-3">
              {QUESTIONS[currentQ].options.map((option, i) => (
                <button
                  key={i}
                  onClick={() => handleAnswer(i)}
                  className={`w-full text-left p-4 rounded-2xl border-2 transition-all hover:border-amber-300 hover:bg-amber-50 ${
                    answers[QUESTIONS[currentQ].id] === i
                      ? 'border-amber-400 bg-amber-50'
                      : 'border-gray-200'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                      answers[QUESTIONS[currentQ].id] === i ? 'border-amber-400 bg-amber-400' : 'border-gray-300'
                    }`}>
                      {answers[QUESTIONS[currentQ].id] === i && <div className="w-2 h-2 bg-white rounded-full" />}
                    </div>
                    <span className="text-gray-700 text-sm">{option}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {phase === 'results' && (
        <div className="animate-slide-up space-y-6">
          {/* Score card */}
          <div className="bg-gradient-to-br from-indigo-900 to-purple-900 rounded-2xl p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-indigo-300 text-sm mb-1">Tu nivel de preparación</p>
                <p className="text-4xl font-black">{result.overallScore}%</p>
                <p className="text-indigo-300 text-sm mt-1">Meta para postular: 80%</p>
              </div>
              <CircularProgress value={result.overallScore} size={100} color="#f59e0b" />
            </div>
          </div>

          {/* Maestro message */}
          <MaestroInlineCard
            message={`Tu perfil tiene alta afinidad con ${result.affinityAreas.slice(0, 2).join(' y ')}. Tienes buenas bases, pero hay áreas donde podemos mejorar juntos. ¡Vamos a entrenar!`}
            title="Maestro Chamba"
          />

          {/* Strengths & Gaps */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-4">
                <CheckCircle size={18} className="text-emerald-600" />
                <h3 className="font-bold text-emerald-800">Tus fortalezas</h3>
              </div>
              <div className="space-y-2">
                {result.strengths.map(s => (
                  <div key={s} className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full" />
                    <span className="text-emerald-700 text-sm">{s}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-orange-50 border border-orange-200 rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-4">
                <AlertCircle size={18} className="text-orange-600" />
                <h3 className="font-bold text-orange-800">Áreas a mejorar</h3>
              </div>
              <div className="space-y-2">
                {result.gaps.map(g => (
                  <div key={g} className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-orange-500 rounded-full" />
                    <span className="text-orange-700 text-sm">{g}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Affinity areas */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp size={18} className="text-indigo-600" />
              <h3 className="font-bold text-gray-900">Áreas de mayor afinidad</h3>
            </div>
            <div className="flex flex-wrap gap-2 mb-4">
              {result.affinityAreas.map(area => (
                <span key={area} className="bg-indigo-100 text-indigo-700 font-medium px-3 py-1.5 rounded-xl text-sm">
                  {area}
                </span>
              ))}
            </div>
            <h4 className="font-bold text-gray-700 text-sm mb-3">Puestos recomendados para ti:</h4>
            <div className="space-y-2">
              {result.recommendedPositions.map((pos, i) => (
                <div key={pos} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <span className="text-lg">{['🥇', '🥈', '🥉'][i] || '💼'}</span>
                  <span className="text-gray-700 text-sm font-medium">{pos}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Reward */}
          {profile.diagnosisComplete && (
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-amber-200 rounded-2xl p-5">
              <div className="flex items-center gap-3">
                <span className="text-3xl">🔭</span>
                <div>
                  <p className="font-black text-amber-700">¡Insignia desbloqueada!</p>
                  <p className="text-amber-600 text-sm">Descubridor de Talento · +150 ChambaPoints</p>
                </div>
              </div>
            </div>
          )}

          {/* CTA */}
          <button
            onClick={() => onNavigate('target-position')}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-400 to-orange-500 text-white font-black py-4 rounded-2xl text-lg hover:shadow-lg transition-all"
          >
            Definir mi puesto objetivo <ArrowRight size={20} />
          </button>
        </div>
      )}
    </div>
  );
}
