'use client';

import { useState } from 'react';
import { StudentProfile, AppView } from '@/lib/types';
import { MaestroInlineCard } from '../MaestroChamba';
import { CheckCircle, Clock, XCircle, Send, Eye, Calendar, ArrowRight, Zap } from 'lucide-react';

interface ApplicationsProps {
  profile: StudentProfile;
  onNavigate: (view: AppView) => void;
  onUpdateProfile: (profile: StudentProfile) => void;
}

const STATUS_CONFIG = {
  sent: { label: 'Postulación enviada', color: 'bg-blue-100 text-blue-700', icon: Send },
  reviewed: { label: 'CV revisado', color: 'bg-indigo-100 text-indigo-700', icon: Eye },
  interview: { label: 'Entrevista programada', color: 'bg-amber-100 text-amber-700', icon: Calendar },
  evaluating: { label: 'En evaluación', color: 'bg-purple-100 text-purple-700', icon: Clock },
  rejected: { label: 'No seleccionado', color: 'bg-red-100 text-red-700', icon: XCircle },
  selected: { label: 'Seleccionado', color: 'bg-emerald-100 text-emerald-700', icon: CheckCircle },
};

const MOCK_APPLICATIONS_DEMO = [
  { vacancyId: 'v1', company: 'Empresa Andina', position: 'Practicante de Marketing Digital', appliedAt: '2026-05-20', status: 'evaluating' as const },
  { vacancyId: 'v2', company: 'DataLab Perú', position: 'Practicante de Business Intelligence', appliedAt: '2026-05-15', status: 'reviewed' as const },
  { vacancyId: 'v3', company: 'TechStart Lima', position: 'Practicante de Desarrollo', appliedAt: '2026-05-10', status: 'rejected' as const },
];

export default function Applications({ profile, onNavigate, onUpdateProfile }: ApplicationsProps) {
  const applications = profile.applications.length > 0 ? profile.applications : MOCK_APPLICATIONS_DEMO;
  const [selectedApp, setSelectedApp] = useState<string | null>(null);

  const rejectedApps = applications.filter(a => a.status === 'rejected');
  const activeApps = applications.filter(a => a.status !== 'rejected');

  return (
    <div className="p-4 sm:p-6 max-w-3xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-black text-gray-900 mb-2">🧭 Seguimiento + Coaching</h1>
        <p className="text-gray-500">Monitorea tus postulaciones y recibe apoyo en cada etapa.</p>
      </div>

      <MaestroInlineCard
        message="El seguimiento es clave. Aprende de cada proceso y mejora continuamente. Un rechazo no te baja de nivel, te da experiencia para el siguiente intento."
        title="Maestro Chamba"
      />

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mt-6 mb-6">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 text-center">
          <p className="text-3xl font-black text-indigo-700">{applications.length}</p>
          <p className="text-gray-500 text-xs mt-1">Postulaciones</p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 text-center">
          <p className="text-3xl font-black text-amber-600">{activeApps.length}</p>
          <p className="text-gray-500 text-xs mt-1">En proceso</p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 text-center">
          <p className="text-3xl font-black text-emerald-600">{applications.filter(a => a.status === 'selected').length}</p>
          <p className="text-gray-500 text-xs mt-1">Seleccionado</p>
        </div>
      </div>

      {/* Applications list */}
      <div className="space-y-4 mb-6">
        <h3 className="font-bold text-gray-900">Mis postulaciones</h3>
        {applications.map((app, i) => {
          const config = STATUS_CONFIG[app.status];
          const Icon = config.icon;
          const isExpanded = selectedApp === app.vacancyId;

          return (
            <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div
                className="p-4 cursor-pointer hover:bg-gray-50 transition-colors"
                onClick={() => setSelectedApp(isExpanded ? null : app.vacancyId)}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm">{app.position}</h4>
                    <p className="text-gray-500 text-xs">{app.company}</p>
                    <p className="text-gray-400 text-xs mt-1">
                      Postulado: {new Date(app.appliedAt).toLocaleDateString('es-PE', { day: 'numeric', month: 'long' })}
                    </p>
                  </div>
                  <span className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${config.color}`}>
                    <Icon size={12} />
                    {config.label}
                  </span>
                </div>

                {/* Progress steps */}
                <div className="flex items-center gap-1 mt-3">
                  {['sent', 'reviewed', 'interview', 'evaluating', 'selected'].map((step, si) => {
                    const steps = ['sent', 'reviewed', 'interview', 'evaluating', 'selected'];
                    const currentIdx = steps.indexOf(app.status);
                    const isCompleted = si <= currentIdx && app.status !== 'rejected';
                    const isCurrent = si === currentIdx && app.status !== 'rejected';

                    return (
                      <div key={step} className="flex items-center flex-1">
                        <div className={`w-full h-1.5 rounded-full ${
                          app.status === 'rejected' ? 'bg-red-200' :
                          isCompleted ? 'bg-amber-400' : 'bg-gray-200'
                        }`} />
                        {si === 4 && (
                          <div className={`w-3 h-3 rounded-full flex-shrink-0 ${
                            app.status === 'rejected' ? 'bg-red-300' :
                            isCurrent ? 'bg-amber-400' :
                            isCompleted ? 'bg-emerald-500' : 'bg-gray-200'
                          }`} />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Expanded content */}
              {isExpanded && (
                <div className="border-t border-gray-100 p-4 bg-gray-50">
                  {app.status === 'rejected' ? (
                    <div className="space-y-3">
                      <div className="bg-red-50 border border-red-200 rounded-xl p-3">
                        <p className="text-red-700 text-sm">
                          No avanzaste en esta vacante, pero detectamos una oportunidad de mejora: practica respuestas técnicas y actualiza tu proyecto en el CV.
                        </p>
                      </div>
                      <div className="bg-amber-50 border border-amber-200 rounded-xl p-3">
                        <p className="text-amber-800 text-sm">
                          <strong>Maestro Chamba:</strong> Un rechazo no te baja de nivel. Te da experiencia para el siguiente intento. ¡Vamos!
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => onNavigate('interview')}
                          className="flex-1 border-2 border-indigo-200 text-indigo-700 font-bold py-2.5 rounded-xl text-sm hover:bg-indigo-50 transition-all"
                        >
                          Practicar entrevista
                        </button>
                        <button
                          onClick={() => onNavigate('cv')}
                          className="flex-1 border-2 border-amber-200 text-amber-700 font-bold py-2.5 rounded-xl text-sm hover:bg-amber-50 transition-all"
                        >
                          Mejorar CV
                        </button>
                      </div>
                    </div>
                  ) : app.status === 'interview' ? (
                    <div className="space-y-3">
                      <div className="bg-amber-50 border border-amber-200 rounded-xl p-3">
                        <p className="text-amber-800 text-sm">
                          <strong>Maestro Chamba:</strong> ¡Tienes una entrevista! Practica tus respuestas con la técnica SAR y llega con confianza.
                        </p>
                      </div>
                      <button
                        onClick={() => onNavigate('interview')}
                        className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-400 to-orange-500 text-white font-black py-3 rounded-xl hover:shadow-lg transition-all text-sm"
                      >
                        Practicar para la entrevista <ArrowRight size={16} />
                      </button>
                    </div>
                  ) : (
                    <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-3">
                      <p className="text-indigo-700 text-sm">
                        Tu postulación está siendo revisada. Mientras tanto, sigue entrenando y mejorando tu perfil.
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Mentors section */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-6">
        <h3 className="font-bold text-gray-900 mb-4">Tu equipo de mentores</h3>
        <div className="space-y-3">
          {[
            { emoji: '🧙‍♂️', name: 'Maestro Chamba', role: 'Mentor virtual de empleabilidad', status: 'Activo', color: 'bg-amber-100 text-amber-700' },
            { emoji: '👔', name: 'Mentor de empleabilidad', role: 'Revisa CV y entrevistas', status: 'Disponible', color: 'bg-indigo-100 text-indigo-700' },
            { emoji: '🎓', name: 'Mentor profesional', role: 'Egresado que orienta sobre carrera', status: 'Próximamente', color: 'bg-gray-100 text-gray-500' },
            { emoji: '📚', name: 'Tutor académico', role: 'Conecta aprendizajes con habilidades', status: 'Próximamente', color: 'bg-gray-100 text-gray-500' },
          ].map(mentor => (
            <div key={mentor.name} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-100 to-orange-100 rounded-xl flex items-center justify-center text-xl">
                {mentor.emoji}
              </div>
              <div className="flex-1">
                <p className="font-bold text-gray-900 text-sm">{mentor.name}</p>
                <p className="text-gray-500 text-xs">{mentor.role}</p>
              </div>
              <span className={`text-xs font-bold px-2 py-1 rounded-full ${mentor.color}`}>
                {mentor.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* CTA to celebration */}
      <div className="bg-gradient-to-r from-amber-400 to-orange-500 rounded-2xl p-5 text-white">
        <div className="flex items-center gap-4">
          <div className="text-4xl">🏆</div>
          <div className="flex-1">
            <p className="font-black text-lg">¿Ya conseguiste tu primera chamba?</p>
            <p className="text-white/80 text-sm">¡Regístralo y celebra tu logro!</p>
          </div>
          <button
            onClick={() => onNavigate('celebration')}
            className="flex-shrink-0 bg-white text-orange-600 font-black px-4 py-2 rounded-xl hover:shadow-lg transition-all text-sm"
          >
            Registrar <ArrowRight size={14} className="inline ml-1" />
          </button>
        </div>
      </div>
    </div>
  );
}
