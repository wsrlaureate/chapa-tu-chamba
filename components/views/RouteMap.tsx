'use client';

import { StudentProfile, AppView } from '@/lib/types';
import { ROUTE_STAGES } from '@/lib/mockData';
import { MaestroInlineCard } from '../MaestroChamba';
import { CheckCircle, Lock, Play, Zap, ArrowRight } from 'lucide-react';

interface RouteMapProps {
  profile: StudentProfile;
  onNavigate: (view: AppView) => void;
  onUpdateProfile: (profile: StudentProfile) => void;
}

const STAGE_VIEWS: Record<number, AppView> = {
  1: 'onboarding',
  2: 'profile',
  3: 'diagnosis',
  4: 'target-position',
  5: 'missions',
  6: 'cv',
  7: 'interview',
  8: 'vacancies',
  9: 'vacancies',
  10: 'applications',
  11: 'celebration',
};

const STAGE_TIPS: Record<number, string> = {
  1: 'El primer paso siempre es el más importante. ¡Ya lo diste!',
  2: 'Cuéntame más sobre ti. Mientras más completo tu perfil, mejor puedo ayudarte.',
  3: 'Vamos a descubrir tus fortalezas y las áreas donde puedes mejorar.',
  4: 'Elige el puesto que quieres conseguir. ¡Eso le da dirección a todo tu entrenamiento!',
  5: 'Aquí es donde entrenas de verdad. Completa misiones y cierra tus brechas.',
  6: 'Tu CV es tu carta de presentación. Vamos a hacerlo irresistible para los reclutadores.',
  7: 'Practica hasta que responder preguntas difíciles se sienta natural.',
  8: 'Encuentra vacantes que hagan match con tu perfil. ¡Ya estás listo!',
  9: 'Postular es dar un paso real. ¡Cada postulación te acerca más a tu chamba!',
  10: 'El seguimiento es clave. Aprende de cada proceso y mejora continuamente.',
  11: '¡Este es el momento que estuviste entrenando! ¡Chapa tu chamba!',
};

export default function RouteMap({ profile, onNavigate }: RouteMapProps) {
  const getStageStatus = (stageId: number) => {
    if (stageId < profile.currentStage) return 'completed';
    if (stageId === profile.currentStage) return 'in_progress';
    if (stageId === profile.currentStage + 1) return 'available';
    return 'locked';
  };

  const handleStageClick = (stageId: number) => {
    const status = getStageStatus(stageId);
    if (status === 'locked') return;
    const view = STAGE_VIEWS[stageId];
    if (view) onNavigate(view);
  };

  return (
    <div className="p-4 sm:p-6 max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-black text-gray-900 mb-2">🗺️ Mi Ruta Profesional</h1>
        <p className="text-gray-500">Tu aventura hacia la primera chamba, paso a paso.</p>
      </div>

      <div className="mb-6">
        <MaestroInlineCard
          message="Esta es tu ruta completa. Cada etapa te acerca más a chapar tu primera chamba. ¡Avanza a tu ritmo, pero no pares!"
          title="Maestro Chamba"
        />
      </div>

      {/* Progress overview */}
      <div className="bg-gradient-to-r from-indigo-900 to-purple-900 rounded-2xl p-5 text-white mb-8">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-indigo-300 text-sm">Progreso general</p>
            <p className="text-2xl font-black">{Math.round(((profile.currentStage - 1) / 11) * 100)}% completado</p>
          </div>
          <div className="text-right">
            <p className="text-indigo-300 text-sm">Etapa actual</p>
            <p className="text-xl font-black">{profile.currentStage} / 11</p>
          </div>
        </div>
        <div className="w-full bg-white/20 rounded-full h-3">
          <div
            className="h-3 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full transition-all duration-1000"
            style={{ width: `${Math.round(((profile.currentStage - 1) / 11) * 100)}%` }}
          />
        </div>
      </div>

      {/* Stages */}
      <div className="space-y-4">
        {ROUTE_STAGES.map((stage, index) => {
          const status = getStageStatus(stage.id);
          const isClickable = status !== 'locked';

          return (
            <div key={stage.id} className="relative">
              {/* Connector line */}
              {index < ROUTE_STAGES.length - 1 && (
                <div className={`absolute left-7 top-16 w-0.5 h-4 z-0 ${
                  status === 'completed' ? 'bg-amber-400' : 'bg-gray-200'
                }`} />
              )}

              <div
                onClick={() => handleStageClick(stage.id)}
                className={`relative z-10 flex items-start gap-4 p-4 rounded-2xl border-2 transition-all duration-200 ${
                  status === 'completed'
                    ? 'bg-emerald-50 border-emerald-200 cursor-pointer hover:shadow-md'
                    : status === 'in_progress'
                    ? 'bg-amber-50 border-amber-300 cursor-pointer hover:shadow-md shadow-sm'
                    : status === 'available'
                    ? 'bg-white border-indigo-200 cursor-pointer hover:shadow-md hover:border-indigo-300'
                    : 'bg-gray-50 border-gray-200 cursor-not-allowed opacity-60'
                }`}
              >
                {/* Stage icon */}
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0 shadow-sm ${
                  status === 'completed'
                    ? 'bg-gradient-to-br from-emerald-400 to-teal-500'
                    : status === 'in_progress'
                    ? 'bg-gradient-to-br from-amber-400 to-orange-500'
                    : status === 'available'
                    ? 'bg-gradient-to-br from-indigo-400 to-purple-500'
                    : 'bg-gray-200'
                }`}>
                  {status === 'completed' ? '✅' : status === 'locked' ? '🔒' : stage.icon}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                          status === 'completed' ? 'bg-emerald-100 text-emerald-700' :
                          status === 'in_progress' ? 'bg-amber-100 text-amber-700' :
                          status === 'available' ? 'bg-indigo-100 text-indigo-700' :
                          'bg-gray-100 text-gray-500'
                        }`}>
                          {stage.level}
                        </span>
                        {status === 'in_progress' && (
                          <span className="text-xs bg-amber-400 text-white px-2 py-0.5 rounded-full font-bold animate-pulse">
                            EN PROGRESO
                          </span>
                        )}
                      </div>
                      <h3 className={`font-bold text-sm ${status === 'locked' ? 'text-gray-400' : 'text-gray-900'}`}>
                        {stage.name}
                      </h3>
                      <p className={`text-xs mt-1 ${status === 'locked' ? 'text-gray-400' : 'text-gray-500'}`}>
                        {STAGE_TIPS[stage.id]}
                      </p>
                    </div>

                    {/* Action button */}
                    <div className="flex-shrink-0">
                      {status === 'completed' && (
                        <CheckCircle size={24} className="text-emerald-500" />
                      )}
                      {status === 'in_progress' && (
                        <div className="bg-amber-400 text-white rounded-xl p-2">
                          <Play size={16} />
                        </div>
                      )}
                      {status === 'available' && (
                        <div className="bg-indigo-500 text-white rounded-xl p-2">
                          <ArrowRight size={16} />
                        </div>
                      )}
                      {status === 'locked' && (
                        <Lock size={20} className="text-gray-400" />
                      )}
                    </div>
                  </div>

                  {/* Reward */}
                  <div className="flex items-center gap-1 mt-2">
                    <Zap size={12} className={status === 'locked' ? 'text-gray-400' : 'text-amber-500'} />
                    <span className={`text-xs font-bold ${status === 'locked' ? 'text-gray-400' : 'text-amber-600'}`}>
                      +{stage.points} ChambaPoints
                    </span>
                    {status === 'completed' && (
                      <span className="text-xs text-emerald-600 font-medium ml-2">✓ Ganados</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Final CTA */}
      <div className="mt-8 bg-gradient-to-r from-amber-400 to-orange-500 rounded-2xl p-6 text-white text-center">
        <div className="text-4xl mb-3">🏆</div>
        <h3 className="text-xl font-black mb-2">¡Chapa tu Chamba!</h3>
        <p className="text-white/90 text-sm mb-4">
          Completa todas las etapas y consigue tu primera práctica o empleo.
          <br />Recompensa final: <strong>+1,000 ChambaPoints</strong> e insignia especial.
        </p>
        <button
          onClick={() => onNavigate('dashboard')}
          className="bg-white text-orange-600 font-black px-6 py-3 rounded-xl hover:shadow-lg transition-all"
        >
          Continuar mi aventura
        </button>
      </div>
    </div>
  );
}
