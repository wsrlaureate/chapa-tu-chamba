'use client';

import { StudentProfile, AppView } from '@/lib/types';
import { LEVEL_NAMES } from '@/lib/mockData';
import { getProgressToNextLevel } from '@/lib/store';
import ProgressBar from '../ProgressBar';
import MaestroChamba, { MaestroInlineCard } from '../MaestroChamba';
import { 
  Zap, Award, CheckCircle2, Circle, ArrowRight, Star, Flame, Sparkles,
  UserCheck, Search, Target, Brain, FileText, Mic, Briefcase, Send, Users
} from 'lucide-react';

interface DashboardProps {
  profile: StudentProfile;
  onNavigate: (view: AppView) => void;
}

export default function Dashboard({ profile, onNavigate }: DashboardProps) {
  const nextLevelProgress = getProgressToNextLevel(profile.chambaPoints, profile.level);
  
  // List of modules and their evaluation status
  const modules = [
    {
      id: 'onboarding',
      label: '1. Registro Inicial',
      desc: 'Tu ingreso y configuración base en la plataforma.',
      icon: UserCheck,
      view: 'onboarding' as AppView,
      isCompleted: profile.onboardingComplete,
      isNext: false,
    },
    {
      id: 'profile',
      label: '2. Perfil Académico',
      desc: 'Herramientas, idiomas, disponibilidad e intereses.',
      icon: Star,
      view: 'profile' as AppView,
      isCompleted: profile.profileComplete,
      isNext: profile.onboardingComplete && !profile.profileComplete,
    },
    {
      id: 'diagnosis',
      label: '3. Diagnóstico de Empleabilidad',
      desc: 'Evaluación de brechas y potencial laboral.',
      icon: Search,
      view: 'diagnosis' as AppView,
      isCompleted: profile.diagnosisComplete,
      isNext: profile.profileComplete && !profile.diagnosisComplete,
    },
    {
      id: 'target-position',
      label: '4. Definir Puesto Objetivo',
      desc: 'Selecciona el rol ideal al que apuntas.',
      icon: Target,
      view: 'target-position' as AppView,
      isCompleted: !!profile.targetPosition,
      isNext: profile.diagnosisComplete && !profile.targetPosition,
    },
    {
      id: 'skills',
      label: '5. Nivelar Habilidades',
      desc: 'Mide tus conocimientos y certifícalos con trivias.',
      icon: Brain,
      view: 'skills' as AppView,
      isCompleted: profile.skills.length >= 5, // Completed if they have 5 or more skills/tools
      isNext: !!profile.targetPosition && profile.skills.length < 5,
    },
    {
      id: 'missions',
      label: '6. Misiones de Práctica',
      desc: 'Proyectos aplicados de marketing, datos y gestión.',
      icon: Zap,
      view: 'missions' as AppView,
      isCompleted: profile.completedMissions.length > 0,
      isNext: !!profile.targetPosition && profile.completedMissions.length === 0,
    },
    {
      id: 'cv',
      label: '7. Optimizar Currículum (ATS)',
      desc: 'Sube tu CV, evalúalo y expórtalo en formato ATS.',
      icon: FileText,
      view: 'cv' as AppView,
      isCompleted: profile.cvScore >= 80,
      isNext: profile.completedMissions.length > 0 && profile.cvScore < 80,
    },
    {
      id: 'interview',
      label: '8. Simulador de Entrevista por Voz',
      desc: 'Habla cara a cara con jefes virtuales entrenados por IA.',
      icon: Mic,
      view: 'interview' as AppView,
      isCompleted: profile.interviewsDone > 0,
      isNext: profile.cvScore >= 80 && profile.interviewsDone === 0,
    },
    {
      id: 'vacancies',
      label: '9. Bolsa de Vacantes Compatibles',
      desc: 'Encuentra prácticas que coincidan con tus habilidades.',
      icon: Briefcase,
      view: 'vacancies' as AppView,
      isCompleted: profile.applications.length > 0,
      isNext: profile.interviewsDone > 0 && profile.applications.length === 0,
    },
    {
      id: 'applications',
      label: '10. Seguimiento de Postulaciones',
      desc: 'Monitorea el estado y avance de tus candidaturas.',
      icon: Send,
      view: 'applications' as AppView,
      isCompleted: profile.applications.some(a => a.status === 'selected' || a.status === 'interview'),
      isNext: profile.applications.length > 0,
    },
    {
      id: 'mentors',
      label: '11. Habla con un Mentor',
      desc: 'Conéctate con egresados reales dispuestos a orientarte.',
      icon: Users,
      view: 'mentors' as AppView,
      isCompleted: profile.chambaPoints > 1000,
      isNext: false,
    },
    {
      id: 'rewards',
      label: '12. Recompensas e Insignias',
      desc: 'Mira tus medallas ganadas y sube de rango.',
      icon: Award,
      view: 'rewards' as AppView,
      isCompleted: profile.level >= 8,
      isNext: false,
    }
  ];

  // Dynamic next view calculation
  const nextSuggested = modules.find(m => m.isNext) || modules.find(m => !m.isCompleted) || modules[0];

  const getPeruvianMaestroMessage = () => {
    const name = profile.name.split(' ')[0];
    if (profile.cvScore < 80) {
      return `¡Habla, brother ${name}! Tu CV está en ${profile.cvScore}%. Tienes que ponerte las pilas ya mismo porque se acerca la temporada de prácticas en Interbank, BCP y Alicorp. ¡Empieza por el Optimizador ATS para pasar el primer filtro y quedar listo!`;
    }
    if (profile.interviewsDone === 0) {
      return `¡Bien ahí, brother ${name}! Tu CV ya pasa la valla del 80% ATS. Pero ojo, se acerca la temporada de prácticas en Interbank y la entrevista es matadora. Entra al simulador por voz y practica para que no te agarren frío. ¡Tú puedes!`;
    }
    return `¡Espectacular, brother ${name}! Tienes el CV optimizado y ya practicaste la entrevista. Estás listo para seguir el camino. Postula a las vacantes de Interbank y BCP ahora que ya abrieron convocatorias. ¡Ese puesto es tuyo!`;
  };

  return (
    <div className="p-4 sm:p-6 max-w-5xl mx-auto space-y-6">
      
      {/* Header & Avatar */}
      <div className="flex items-center justify-between bg-white border border-slate-100 rounded-3xl p-5 shadow-sm">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
            ¡Hola, {profile.name || 'Estudiante'}! 👋
          </h1>
          <p className="text-slate-500 text-sm">
            Rango actual: <span className="font-bold text-indigo-600">Nivel {profile.level} · {LEVEL_NAMES[profile.level]}</span>
          </p>
        </div>
        <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl flex items-center justify-center text-4xl shadow-lg shadow-orange-500/20 border-2 border-white">
          {profile.avatar || '🎓'}
        </div>
      </div>

      {/* Simplified Stats & Progress */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        {/* ChambaPoints Progress */}
        <div className="bg-gradient-to-br from-indigo-900 to-purple-950 rounded-3xl p-5 text-white shadow-md relative overflow-hidden">
          <div className="absolute top-2 right-2 opacity-10">
            <Sparkles size={80} />
          </div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-indigo-200 uppercase tracking-wider">Puntuación</span>
            <div className="bg-white/10 px-2 py-0.5 rounded-lg text-xs font-bold text-amber-400">⚡ XP</div>
          </div>
          <p className="text-3xl font-black text-white">{profile.chambaPoints} <span className="text-sm font-normal text-indigo-300">pts</span></p>
          <div className="mt-4 space-y-1">
            <ProgressBar value={nextLevelProgress} color="yellow" size="sm" showLabel={false} />
            <div className="flex justify-between text-[10px] text-indigo-300">
              <span>{nextLevelProgress}% para Nivel {Math.min(profile.level + 1, 10)}</span>
              <span>{LEVEL_NAMES[Math.min(profile.level + 1, 10)]}</span>
            </div>
          </div>
        </div>

        {/* ATS CV Score */}
        <div className="bg-gradient-to-br from-emerald-800 to-teal-950 rounded-3xl p-5 text-white shadow-md">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-emerald-200 uppercase tracking-wider">Filtro ATS</span>
            <div className="bg-white/10 px-2 py-0.5 rounded-lg text-xs font-bold text-emerald-400">📄 CV</div>
          </div>
          <p className="text-3xl font-black text-white">{profile.cvScore}% <span className="text-sm font-normal text-emerald-300">Compatibilidad</span></p>
          <div className="mt-4">
            <div className="flex justify-between text-[10px] text-emerald-300 mb-1">
              <span>{profile.cvScore >= 80 ? '✅ Apto para postulación' : `Falta ${80 - profile.cvScore}% para meta ATS (80%)`}</span>
            </div>
            <ProgressBar value={profile.cvScore} color="green" size="sm" showLabel={false} />
          </div>
        </div>

        {/* Racha / Streak */}
        <div className="bg-gradient-to-br from-orange-500 to-red-600 rounded-3xl p-5 text-white shadow-md">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-orange-200 uppercase tracking-wider">Actividad</span>
            <div className="bg-white/10 px-2 py-0.5 rounded-lg text-xs font-bold text-orange-200">🔥 Racha</div>
          </div>
          <p className="text-3xl font-black text-white">{profile.streak} <span className="text-sm font-normal text-orange-200">días</span></p>
          <p className="text-[10px] text-orange-100 mt-4 leading-none">
            {profile.streak >= 3 ? '¡Estás intratable! Sigue practicando.' : 'Entra diario para no perder tu racha.'}
          </p>
        </div>
      </div>

      {/* Maestro Inline Card */}
      <MaestroInlineCard
        message={getPeruvianMaestroMessage()}
        title="Maestro Chamba"
      />

      {/* Modules Checklist */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-black text-slate-800 tracking-tight">Tu Mapa de Aventura Laboral</h2>
          <span className="text-xs text-slate-500 font-bold bg-slate-100 px-2.5 py-1 rounded-full">
            {modules.filter(m => m.isCompleted).length} de {modules.length} Listos
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {modules.map(mod => {
            const Icon = mod.icon;
            return (
              <div
                key={mod.id}
                onClick={() => onNavigate(mod.view)}
                className={`group flex items-start gap-4 p-4 bg-white border rounded-2xl cursor-pointer hover:shadow-md hover:border-indigo-300 transition-all ${
                  mod.isNext ? 'ring-2 ring-indigo-500/80 border-indigo-300 bg-indigo-50/10' : 'border-slate-100'
                }`}
              >
                {/* Check/State Circle */}
                <div className="mt-1 flex-shrink-0">
                  {mod.isCompleted ? (
                    <CheckCircle2 className="text-emerald-500 w-6 h-6" />
                  ) : mod.isNext ? (
                    <Circle className="text-indigo-500 w-6 h-6 animate-pulse stroke-[3px]" />
                  ) : (
                    <Circle className="text-slate-300 w-6 h-6" />
                  )}
                </div>

                {/* Info */}
                <div className="flex-1 space-y-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className={`font-bold text-sm ${mod.isCompleted ? 'text-slate-700' : 'text-slate-900 group-hover:text-indigo-600 transition-colors'}`}>
                      {mod.label}
                    </h3>
                    {mod.isNext && (
                      <span className="text-[10px] font-black text-indigo-700 bg-indigo-100 px-2 py-0.5 rounded-md animate-pulse">
                        HACER AHORA
                      </span>
                    )}
                  </div>
                  <p className="text-slate-400 text-xs leading-relaxed truncate group-hover:text-slate-500 transition-colors">
                    {mod.desc}
                  </p>
                </div>

                {/* Action button */}
                <div className="w-8 h-8 rounded-lg bg-slate-50 group-hover:bg-indigo-50 group-hover:text-indigo-600 flex items-center justify-center text-slate-400 transition-all flex-shrink-0">
                  <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Floating Maestro */}
      <MaestroChamba
        message={`¡Habla, brother! ¿Listo para seguir el camino? Se acerca la temporada de prácticas en Interbank, ¡empieza ya!`}
        position="bottom-right"
        size="md"
      />
    </div>
  );
}
