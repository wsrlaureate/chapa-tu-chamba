'use client';

import { useState } from 'react';
import { StudentProfile, AppView, Vacancy } from '@/lib/types';
import { MOCK_VACANCIES } from '@/lib/mockData';
import { addPoints, unlockBadge } from '@/lib/store';
import { MaestroInlineCard } from '../MaestroChamba';
import ProgressBar from '../ProgressBar';
import Confetti, { PointsPopup } from '../Confetti';
import { MapPin, Briefcase, Zap, ArrowRight, CheckCircle, AlertCircle, Clock } from 'lucide-react';

interface VacanciesProps {
  profile: StudentProfile;
  onNavigate: (view: AppView) => void;
  onUpdateProfile: (profile: StudentProfile) => void;
}

const STATUS_CONFIG = {
  can_apply: { label: 'Puedes postular', color: 'bg-emerald-100 text-emerald-700 border-emerald-200', icon: CheckCircle, iconColor: 'text-emerald-500' },
  almost_ready: { label: 'Casi listo', color: 'bg-amber-100 text-amber-700 border-amber-200', icon: Clock, iconColor: 'text-amber-500' },
  train_first: { label: 'Primero entrena', color: 'bg-orange-100 text-orange-700 border-orange-200', icon: AlertCircle, iconColor: 'text-orange-500' },
};

export default function Vacancies({ profile, onNavigate, onUpdateProfile }: VacanciesProps) {
  const [vacancies, setVacancies] = useState<Vacancy[]>(MOCK_VACANCIES);
  const [applyingId, setApplyingId] = useState<string | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showPoints, setShowPoints] = useState(false);
  const [appliedVacancy, setAppliedVacancy] = useState<Vacancy | null>(null);

  const handleApply = (vacancy: Vacancy) => {
    if (vacancy.applied) return;
    setApplyingId(vacancy.id);
  };

  const confirmApply = (vacancy: Vacancy) => {
    const updated = vacancies.map(v => v.id === vacancy.id ? { ...v, applied: true } : v);
    setVacancies(updated);
    setApplyingId(null);
    setAppliedVacancy(vacancy);
    setShowConfetti(true);
    setShowPoints(true);

    const isFirst = !profile.applications.length;
    let updatedProfile = {
      ...profile,
      applications: [
        ...profile.applications,
        {
          vacancyId: vacancy.id,
          company: vacancy.company,
          position: vacancy.position,
          appliedAt: new Date().toISOString(),
          status: 'sent' as const,
        },
      ],
      currentStage: Math.max(profile.currentStage, 10),
    };
    updatedProfile = addPoints(updatedProfile, 200);
    if (isFirst) {
      updatedProfile = unlockBadge(updatedProfile, 'primera-postulacion');
    }
    if (vacancy.matchPercent >= 80) {
      updatedProfile = unlockBadge(updatedProfile, 'match-real');
    }
    onUpdateProfile(updatedProfile);
  };

  return (
    <div className="p-4 sm:p-6 max-w-3xl mx-auto">
      <Confetti active={showConfetti} />
      <PointsPopup points={200} visible={showPoints} onHide={() => setShowPoints(false)} />

      {/* Apply confirmation modal */}
      {applyingId && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full shadow-2xl p-6 animate-bounce-in">
            {(() => {
              const v = vacancies.find(v => v.id === applyingId);
              if (!v) return null;
              return (
                <>
                  <div className="text-center mb-4">
                    <div className="text-4xl mb-3">📨</div>
                    <h3 className="text-xl font-black text-gray-900">¿Confirmar postulación?</h3>
                    <p className="text-gray-600 text-sm mt-2">{v.position} en {v.company}</p>
                  </div>
                  <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 mb-4">
                    <p className="text-amber-800 text-sm">
                      <strong>Maestro Chamba:</strong> ¡Excelente! Ya diste un paso real. Ahora vamos a prepararte para lo que viene.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 mb-4 bg-emerald-50 rounded-xl p-3">
                    <Zap size={16} className="text-amber-500" />
                    <span className="text-emerald-700 font-bold text-sm">+200 ChambaPoints al postular</span>
                  </div>
                  <div className="flex gap-3">
                    <button onClick={() => setApplyingId(null)} className="flex-1 border-2 border-gray-200 text-gray-700 font-bold py-3 rounded-xl">
                      Cancelar
                    </button>
                    <button
                      onClick={() => confirmApply(v)}
                      className="flex-1 bg-gradient-to-r from-amber-400 to-orange-500 text-white font-black py-3 rounded-xl hover:shadow-lg transition-all"
                    >
                      Postular
                    </button>
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}

      {/* Success modal */}
      {appliedVacancy && showConfetti && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full shadow-2xl p-6 animate-bounce-in text-center">
            <div className="text-5xl mb-3">🎉</div>
            <h3 className="text-2xl font-black text-gray-900 mb-2">¡Postulación enviada!</h3>
            <p className="text-gray-600 mb-4">{appliedVacancy.position} en {appliedVacancy.company}</p>
            <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-4 mb-4">
              <p className="text-3xl font-black text-amber-600">+200</p>
              <p className="text-amber-700 text-sm">ChambaPoints ganados</p>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 mb-4">
              <p className="text-amber-800 text-sm">
                <strong>Maestro Chamba:</strong> ¡Causa, tu primera chamba está más cerca de lo que crees!
              </p>
            </div>
            <button
              onClick={() => { setAppliedVacancy(null); setShowConfetti(false); onNavigate('applications'); }}
              className="w-full bg-gradient-to-r from-amber-400 to-orange-500 text-white font-black py-3 rounded-xl hover:shadow-lg transition-all"
            >
              Ver seguimiento
            </button>
          </div>
        </div>
      )}

      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-black text-gray-900 mb-2">💼 Vacantes para ti</h1>
        <p className="text-gray-500">Encuentra oportunidades que hagan match con tu perfil.</p>
      </div>

      <MaestroInlineCard
        message={
          profile.cvScore >= 80
            ? '¡Tu perfil está listo! Hay vacantes con alto match para ti. ¡Postula con confianza!'
            : 'Algunas vacantes están casi listas para ti. Refuerza tus habilidades y tu match subirá.'
        }
        title="Maestro Chamba"
      />

      <div className="mt-6 space-y-4">
        {vacancies.map(vacancy => {
          const statusConfig = STATUS_CONFIG[vacancy.status];
          const StatusIcon = statusConfig.icon;

          return (
            <div
              key={vacancy.id}
              className={`bg-white rounded-2xl border-2 shadow-sm overflow-hidden transition-all card-hover ${
                vacancy.applied ? 'border-emerald-200' : 'border-gray-100 hover:border-amber-200'
              }`}
            >
              {/* Header */}
              <div className="p-5">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <h3 className="font-black text-gray-900">{vacancy.position}</h3>
                    <p className="text-gray-600 font-medium text-sm">{vacancy.company}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <div className="flex items-center gap-1 text-gray-400 text-xs">
                        <MapPin size={12} />
                        <span>{vacancy.location}</span>
                      </div>
                      <div className="flex items-center gap-1 text-gray-400 text-xs">
                        <Briefcase size={12} />
                        <span>{vacancy.modality}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <div className={`text-2xl font-black px-3 py-1 rounded-xl ${
                      vacancy.matchPercent >= 80 ? 'bg-emerald-100 text-emerald-700' :
                      vacancy.matchPercent >= 60 ? 'bg-amber-100 text-amber-700' :
                      'bg-orange-100 text-orange-700'
                    }`}>
                      {vacancy.matchPercent}%
                    </div>
                    <span className="text-xs text-gray-400">match</span>
                  </div>
                </div>

                {/* Match bar */}
                <div className="mb-3">
                  <ProgressBar
                    value={vacancy.matchPercent}
                    color={vacancy.matchPercent >= 80 ? 'green' : vacancy.matchPercent >= 60 ? 'yellow' : 'orange'}
                    size="sm"
                    showLabel={false}
                  />
                </div>

                {/* Status badge */}
                <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-bold ${statusConfig.color}`}>
                  <StatusIcon size={12} className={statusConfig.iconColor} />
                  {statusConfig.label}
                </div>
              </div>

              {/* Details */}
              <div className="px-5 pb-4">
                <div className="grid sm:grid-cols-2 gap-3 mb-4">
                  <div>
                    <p className="text-xs font-bold text-gray-500 mb-1">Tus fortalezas</p>
                    <div className="space-y-1">
                      {vacancy.strengths.map(s => (
                        <div key={s} className="flex items-center gap-1.5">
                          <CheckCircle size={12} className="text-emerald-500" />
                          <span className="text-xs text-gray-600">{s}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  {vacancy.gaps.length > 0 && (
                    <div>
                      <p className="text-xs font-bold text-gray-500 mb-1">Brechas pendientes</p>
                      <div className="space-y-1">
                        {vacancy.gaps.map(g => (
                          <div key={g} className="flex items-center gap-1.5">
                            <AlertCircle size={12} className="text-orange-400" />
                            <span className="text-xs text-gray-600">{g}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Requirements */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {vacancy.requirements.map(req => (
                    <span key={req} className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-lg">{req}</span>
                  ))}
                </div>

                {/* Action */}
                {vacancy.applied ? (
                  <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3">
                    <CheckCircle size={16} className="text-emerald-500" />
                    <span className="text-emerald-700 font-bold text-sm">Postulación enviada</span>
                    <button
                      onClick={() => onNavigate('applications')}
                      className="ml-auto text-emerald-600 text-xs font-medium hover:underline"
                    >
                      Ver seguimiento
                    </button>
                  </div>
                ) : vacancy.status === 'can_apply' ? (
                  <button
                    onClick={() => handleApply(vacancy)}
                    className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-400 to-orange-500 text-white font-black py-3 rounded-xl hover:shadow-lg transition-all"
                  >
                    <Zap size={16} /> Postular y ganar +{vacancy.pointsReward} ChambaPoints
                  </button>
                ) : vacancy.status === 'almost_ready' ? (
                  <div className="flex gap-2">
                    <button
                      onClick={() => onNavigate('missions')}
                      className="flex-1 flex items-center justify-center gap-2 border-2 border-amber-300 text-amber-700 font-bold py-3 rounded-xl hover:bg-amber-50 transition-all text-sm"
                    >
                      Entrenar primero
                    </button>
                    <button
                      onClick={() => handleApply(vacancy)}
                      className="flex-1 flex items-center justify-center gap-2 bg-amber-100 text-amber-700 font-bold py-3 rounded-xl hover:bg-amber-200 transition-all text-sm"
                    >
                      Postular igual <ArrowRight size={14} />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => onNavigate('missions')}
                    className="w-full flex items-center justify-center gap-2 bg-indigo-100 text-indigo-700 font-bold py-3 rounded-xl hover:bg-indigo-200 transition-all text-sm"
                  >
                    Primero descubre tu camino
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
