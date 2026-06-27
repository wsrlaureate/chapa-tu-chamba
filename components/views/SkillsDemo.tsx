'use client';

import { useState } from 'react';
import { StudentProfile, AppView } from '@/lib/types';
import { addPoints } from '@/lib/store';
import { MaestroInlineCard } from '../MaestroChamba';
import ProgressBar from '../ProgressBar';
import Confetti, { PointsPopup } from '../Confetti';
import { 
  Brain, Zap, CheckCircle2, AlertCircle, ArrowRight, Play, BookOpen, Star
} from 'lucide-react';

interface SkillsDemoProps {
  profile: StudentProfile;
  onNavigate: (view: AppView) => void;
  onUpdateProfile: (profile: StudentProfile) => void;
}

interface Question {
  q: string;
  options: string[];
  answerIdx: number;
}

const QUIZZES: Record<string, { title: string; icon: string; questions: Question[] }> = {
  'SQL': {
    title: 'Consultas de Bases de Datos (SQL)',
    icon: '🗄️',
    questions: [
      {
        q: '¿Qué palabra clave se utiliza para retornar únicamente valores distintos o no duplicados?',
        options: ['SELECT DIFFERENT', 'SELECT UNIQUE', 'SELECT DISTINCT', 'SELECT ONLY'],
        answerIdx: 2
      },
      {
        q: 'Para filtrar registros grupales creados con GROUP BY, ¿cuál cláusula debemos utilizar?',
        options: ['WHERE', 'HAVING', 'GROUP FILTER', 'SORT BY'],
        answerIdx: 1
      },
      {
        q: '¿Cuál es la forma correcta de ordenar los resultados de un SELECT de mayor a menor?',
        options: ['ORDER BY DESC', 'ORDER BY DOWN', 'SORT DESCENDING', 'ORDER BY MAX'],
        answerIdx: 0
      }
    ]
  },
  'Power BI': {
    title: 'Visualización y Modelado (Power BI)',
    icon: '📊',
    questions: [
      {
        q: '¿Qué lenguaje de fórmulas y expresiones utiliza Power BI para cálculos avanzados de modelado?',
        options: ['Python', 'DAX', 'SQL', 'M Language'],
        answerIdx: 1
      },
      {
        q: '¿Cuál es la función del editor Power Query en Power BI Desktop?',
        options: ['Publicar reportes en la web', 'Modelar las relaciones de datos', 'Extraer, transformar y cargar datos (ETL)', 'Diseñar el diseño visual de los tableros'],
        answerIdx: 2
      },
      {
        q: 'En Power BI, ¿qué tipo de relación es la más recomendada para evitar ambigüedades en el modelo estrella?',
        options: ['Muchos a muchos (*:*)', 'Uno a muchos (1:*)', 'Uno a uno (1:1)', 'Relación bidireccional forzada'],
        answerIdx: 1
      }
    ]
  },
  'Meta Ads': {
    title: 'Campañas Publicitarias (Meta Ads)',
    icon: '🎯',
    questions: [
      {
        q: '¿Qué métrica mide la proporción de clics respecto al número total de impresiones de un anuncio?',
        options: ['ROI (Return on Investment)', 'CPM (Cost per Mille)', 'CTR (Click-Through Rate)', 'CPA (Cost per Acquisition)'],
        answerIdx: 2
      },
      {
        q: '¿Para qué sirve el píxel de seguimiento de Meta Ads en una campaña?',
        options: ['Para rastrear conversiones y optimizar anuncios basados en acciones de la web', 'Para mejorar la velocidad de carga de las imágenes del anuncio', 'Para bloquear los comentarios negativos automáticamente', 'Para diseñar anuncios en formato carrusel'],
        answerIdx: 0
      },
      {
        q: 'Si inviertes S/100 y generas S/500 en ventas a través de tus anuncios, ¿cuál es tu ROAS?',
        options: ['ROAS = 1', 'ROAS = 5', 'ROAS = 500%', 'ROAS = S/400'],
        answerIdx: 1
      }
    ]
  }
};

export default function SkillsDemo({ profile, onNavigate, onUpdateProfile }: SkillsDemoProps) {
  // Determine skills based on target position or generic default
  const isBI = profile.targetPosition?.includes('Business Intelligence');
  const isMkt = profile.targetPosition?.includes('Marketing');

  const defaultSkills = isBI ? [
    { name: 'Excel avanzado', level: 2, xp: 60, icon: '📈' },
    { name: 'Power BI', level: 1, xp: 20, icon: '📊', hasQuiz: true },
    { name: 'SQL', level: 1, xp: 10, icon: '🗄️', hasQuiz: true },
    { name: 'Análisis de datos', level: 2, xp: 50, icon: '🔍' }
  ] : isMkt ? [
    { name: 'Meta Ads', level: 1, xp: 15, icon: '🎯', hasQuiz: true },
    { name: 'Google Analytics', level: 1, xp: 30, icon: '📊' },
    { name: 'SEO/SEM básico', level: 1, xp: 20, icon: '🔍' },
    { name: 'Copywriting digital', level: 2, xp: 70, icon: '✏️' }
  ] : [
    { name: 'Excel básico/intermedio', level: 2, xp: 60, icon: '📈' },
    { name: 'Trabajo en equipo', level: 2, xp: 80, icon: '👥' },
    { name: 'Comunicación laboral', level: 2, xp: 75, icon: '🗣️' },
    { name: 'Resolución de problemas', level: 1, xp: 40, icon: '🔧' }
  ];

  const [skillsList, setSkillsList] = useState(defaultSkills);
  const [activeQuizKey, setActiveQuizKey] = useState<string | null>(null);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showPoints, setShowPoints] = useState(false);
  const [pointsAwarded, setPointsAwarded] = useState(0);

  // Starts a quiz
  const handleStartQuiz = (key: string) => {
    setActiveQuizKey(key);
    setCurrentQuestionIdx(0);
    setSelectedOptIdx(null);
    setQuizScore(0);
    setQuizFinished(false);
  };

  // Handles selecting an answer
  const handleSelectOption = (idx: number) => {
    if (selectedOptIdx !== null) return; // Answered already
    setSelectedOptIdx(idx);
    const activeQuiz = QUIZZES[activeQuizKey!];
    const isCorrect = idx === activeQuiz.questions[currentQuestionIdx].answerIdx;
    
    if (isCorrect) {
      setQuizScore(prev => prev + 1);
    }
  };

  // Next question / Finish quiz
  const handleNextQuestion = () => {
    const activeQuiz = QUIZZES[activeQuizKey!];
    if (currentQuestionIdx < activeQuiz.questions.length - 1) {
      setCurrentQuestionIdx(prev => prev + 1);
      setSelectedOptIdx(null);
    } else {
      // Quiz finished
      setQuizFinished(true);
      if (quizScore >= 2) { // 2 out of 3 correct answers to pass
        const updatedSkills = skillsList.map(skill => {
          if (skill.name === activeQuizKey) {
            return {
              ...skill,
              level: Math.min(skill.level + 1, 3),
              xp: 100
            };
          }
          return skill;
        });
        setSkillsList(updatedSkills);
        
        // Award points and badges
        const pts = 100;
        setPointsAwarded(pts);
        setShowPoints(true);
        setShowConfetti(true);

        let updated = { ...profile };
        // Add skill to student profile's skills list if not present
        if (activeQuizKey && !updated.skills.includes(activeQuizKey)) {
          updated.skills = [...updated.skills, activeQuizKey];
        }
        updated = addPoints(updated, pts);
        onUpdateProfile(updated);
      }
    }
  };

  const activeQuiz = activeQuizKey ? QUIZZES[activeQuizKey] : null;

  return (
    <div className="p-4 sm:p-6 max-w-4xl mx-auto space-y-6">
      <Confetti active={showConfetti} />
      <PointsPopup points={pointsAwarded} visible={showPoints} onHide={() => setShowPoints(false)} />

      {/* Header */}
      <div className="bg-white border border-slate-100 rounded-3xl p-5 shadow-sm flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 flex items-center gap-2">
            <Brain className="text-indigo-600 w-8 h-8" /> Entrenamiento de Habilidades
          </h1>
          <p className="text-slate-500 text-sm">
            Nivela y demuestra tus conocimientos técnicos para impresionar a los jefes.
          </p>
        </div>
      </div>

      <MaestroInlineCard
        title="Maestro Chamba"
        message="Las empresas no solo miran lo que pones en tu CV, quieren ver que sabes aplicarlo. Resuelve los test rápidos de herramientas para certificar tus habilidades."
      />

      <div className="grid md:grid-cols-3 gap-6">
        {/* Left Side: Skills Level board */}
        <div className="md:col-span-2 space-y-4">
          <div className="bg-white border border-slate-100 rounded-3xl p-5 space-y-4">
            <h2 className="text-lg font-black text-slate-900 border-b border-slate-100 pb-2">Mis Habilidades Meta</h2>
            
            <div className="space-y-5">
              {skillsList.map((skill) => (
                <div key={skill.name} className="space-y-2">
                  <div className="flex justify-between items-center text-sm font-semibold">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{skill.icon}</span>
                      <span className="text-slate-800 font-bold">{skill.name}</span>
                    </div>
                    <span className="text-xs text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full font-bold">
                      {skill.level === 1 && 'Básico (Nv. 1)'}
                      {skill.level === 2 && 'Intermedio (Nv. 2)'}
                      {skill.level === 3 && 'Experto (Nv. 3) 👑'}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="flex-1">
                      <ProgressBar value={skill.xp} color="purple" size="md" showLabel={false} />
                    </div>
                    <span className="text-[10px] text-slate-400 font-bold w-12 text-right">{skill.xp} / 100 XP</span>
                  </div>

                  {/* Practice CTA */}
                  {skill.hasQuiz && skill.level < 3 && (
                    <div className="flex justify-end pt-1">
                      <button
                        onClick={() => handleStartQuiz(skill.name)}
                        className="flex items-center gap-1 text-[11px] font-bold text-amber-600 hover:text-amber-700 bg-amber-50 hover:bg-amber-100 px-3 py-1 rounded-lg transition-all"
                      >
                        <Play size={10} /> Test de Nivelación (+100 pts)
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Interactive Quiz Panel */}
        <div className="bg-white border border-slate-100 rounded-3xl p-5 space-y-4">
          <h2 className="text-lg font-black text-slate-900 border-b border-slate-100 pb-2">Panel de Certificación</h2>
          
          {activeQuizKey && activeQuiz ? (
            <div className="space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <span className="text-xl">{activeQuiz.icon}</span>
                <h3 className="font-bold text-sm text-slate-800 leading-tight">{activeQuiz.title}</h3>
              </div>

              {!quizFinished ? (
                <div className="space-y-4">
                  {/* Progress Indicator */}
                  <div className="flex justify-between text-xs font-bold text-slate-400">
                    <span>Pregunta {currentQuestionIdx + 1} de {activeQuiz.questions.length}</span>
                    <span>Aciertos: {quizScore}</span>
                  </div>

                  {/* Question Title */}
                  <p className="font-bold text-xs sm:text-sm text-slate-700 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100">
                    {activeQuiz.questions[currentQuestionIdx].q}
                  </p>

                  {/* Answer Options */}
                  <div className="space-y-2">
                    {activeQuiz.questions[currentQuestionIdx].options.map((opt, oIdx) => {
                      const isSelected = selectedOptIdx === oIdx;
                      const isCorrect = oIdx === activeQuiz.questions[currentQuestionIdx].answerIdx;
                      const hasAnswered = selectedOptIdx !== null;
                      
                      let btnClass = 'border-slate-200 hover:border-slate-300 text-slate-600';
                      if (hasAnswered) {
                        if (isCorrect) {
                          btnClass = 'border-emerald-500 bg-emerald-50 text-emerald-800 font-bold';
                        } else if (isSelected) {
                          btnClass = 'border-rose-500 bg-rose-50 text-rose-800 font-bold';
                        } else {
                          btnClass = 'border-slate-100 text-slate-300 opacity-60';
                        }
                      }
                      
                      return (
                        <button
                          key={oIdx}
                          disabled={hasAnswered}
                          onClick={() => handleSelectOption(oIdx)}
                          className={`w-full text-left p-3 border-2 rounded-xl text-xs sm:text-xs tracking-wide transition-all ${btnClass}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {/* Next / Continue button */}
                  {selectedOptIdx !== null && (
                    <button
                      onClick={handleNextQuestion}
                      className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-xl text-xs flex items-center justify-center gap-1 active:scale-95 transition-all shadow"
                    >
                      {currentQuestionIdx < activeQuiz.questions.length - 1 ? 'Siguiente Pregunta' : 'Finalizar Test'}
                      <ArrowRight size={14} />
                    </button>
                  )}
                </div>
              ) : (
                // Quiz Finish screen
                <div className="text-center space-y-4 py-4 animate-slide-up">
                  <div className="text-4xl">
                    {quizScore >= 2 ? '🎉' : '❌'}
                  </div>
                  <div>
                    <h4 className="font-black text-sm text-slate-900">
                      {quizScore >= 2 ? '¡Prueba Aprobada!' : 'Prueba No Superada'}
                    </h4>
                    <p className="text-xs text-slate-400 mt-1">
                      Respondiste {quizScore} de {activeQuiz.questions.length} preguntas correctamente.
                    </p>
                  </div>

                  {quizScore >= 2 ? (
                    <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3 text-xs text-emerald-800">
                      ¡Felicidades! Subiste tu nivel de herramienta y ganaste +100 ChambaPoints.
                    </div>
                  ) : (
                    <div className="bg-rose-50 border border-rose-200 rounded-2xl p-3 text-xs text-rose-800">
                      Necesitas responder al menos 2 correctas para nivelar tu habilidad. ¡Repasa y vuelve a intentarlo!
                    </div>
                  )}

                  <div className="flex gap-2">
                    <button
                      onClick={() => handleStartQuiz(activeQuizKey)}
                      className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs transition-colors"
                    >
                      Reintentar
                    </button>
                    <button
                      onClick={() => setActiveQuizKey(null)}
                      className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-xl text-xs shadow transition-colors"
                    >
                      Ver Habilidades
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            // Idle Panel
            <div className="border border-dashed border-slate-200 rounded-2xl p-6 text-center text-slate-400 space-y-3 py-10">
              <BookOpen className="mx-auto w-10 h-10 text-slate-300" />
              <p className="text-xs font-medium">Selecciona un "Test de Nivelación" al lado de una habilidad técnica para empezar.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
