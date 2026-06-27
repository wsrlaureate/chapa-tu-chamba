'use client';

import { useState } from 'react';
import { StudentProfile, AppView, Mission } from '@/lib/types';
import { addPoints, unlockBadge } from '@/lib/store';
import { MaestroInlineCard } from '../MaestroChamba';
import ProgressBar from '../ProgressBar';
import Confetti, { PointsPopup } from '../Confetti';
import { 
  BookOpen, Award, CheckCircle, ExternalLink, Calendar, 
  DollarSign, GraduationCap, X, Trophy, Check, AlertCircle
} from 'lucide-react';

interface MissionsProps {
  profile: StudentProfile;
  onNavigate: (view: AppView) => void;
  onUpdateProfile: (profile: StudentProfile) => void;
}

interface UPCCourse {
  id: string;
  title: string;
  provider: string;
  duration: string;
  cost: string;
  certificate: string;
  externalLink: string;
  skill: string;
  description: string;
  category: string;
}

const UPC_COURSES: UPCCourse[] = [
  {
    id: 'upc-pbi',
    title: 'Curso Especializado de Power BI Desktop',
    provider: 'UPC Virtual (Subvencionado)',
    duration: '12 horas de clase',
    cost: 'Gratuito para UPC (Subvencionado)',
    certificate: 'Certificado Académico Laureate en BI',
    externalLink: 'https://educacioncontinua.upc.edu.pe/',
    skill: 'Power BI',
    description: 'Aprende a conectar orígenes de datos, modelar en estrella, crear medidas DAX avanzadas y construir tableros comerciales interactivos para toma de decisiones.',
    category: 'Analítica'
  },
  {
    id: 'google-analytics',
    title: 'Certificación Individual de Google Analytics (GA4)',
    provider: 'Google Skillshop (Oficial)',
    duration: '4 horas de preparación',
    cost: 'Gratuito (Acceso Libre)',
    certificate: 'Certificación Oficial Google Analytics Individual (GAIQ)',
    externalLink: 'https://educacioncontinua.upc.edu.pe/',
    skill: 'Google Analytics',
    description: 'Certificación oficial de Google. Aprende a configurar propiedades de Google Analytics 4, medir eventos de clics, scrolls, conversiones y analizar reportes de adquisición.',
    category: 'Herramientas'
  },
  {
    id: 'upc-sql',
    title: 'SQL y Bases de Datos para Negocios',
    provider: 'UPC Aula Digital',
    duration: '16 horas lectivas',
    cost: 'Gratuito para UPC (Subvencionado)',
    certificate: 'Certificado de Aprobación en Consultas SQL',
    externalLink: 'https://educacioncontinua.upc.edu.pe/',
    skill: 'SQL',
    description: 'Domina el diseño de base de datos relacionales, consultas SELECT, filtros WHERE, agrupaciones GROUP BY y uniones JOIN para extracción de datos comerciales.',
    category: 'Herramientas'
  },
  {
    id: 'meta-marketing',
    title: 'Certificación de Compra de Medios de Meta (Ads)',
    provider: 'Meta Blueprint',
    duration: '6 horas de clase',
    cost: 'Gratuito el curso / Examen subvencionado por UPC',
    certificate: 'Certificación Oficial de Meta Media Buying Associate',
    externalLink: 'https://educacioncontinua.upc.edu.pe/',
    skill: 'Meta Ads',
    description: 'Curso oficial de Meta. Diseña campañas publicitarias en Facebook e Instagram, aprende segmentación por intereses, públicos similares y configuración del Píxel de Meta.',
    category: 'Estrategia'
  },
  {
    id: 'upc-liderazgo',
    title: 'Programa de Liderazgo y Habilidades Directivas',
    provider: 'Escuela de Postgrado UPC',
    duration: '8 horas online',
    cost: 'Subvencionado 100% por UPC',
    certificate: 'Certificado de Habilidades Directivas Laureate',
    externalLink: 'https://educacioncontinua.upc.edu.pe/',
    skill: 'Liderazgo',
    description: 'Focalizado en la gestión de equipos de alto rendimiento, comunicación asertiva, resolución de conflictos ganar-ganar y fomento de seguridad psicológica laboral.',
    category: 'Habilidades'
  }
];

const CATEGORY_COLORS: Record<string, string> = {
  'Analítica': 'bg-indigo-100 text-indigo-700',
  'Herramientas': 'bg-blue-100 text-blue-700',
  'Estrategia': 'bg-purple-100 text-purple-700',
  'Habilidades': 'bg-emerald-100 text-emerald-700',
};

// Course Sheet modal
function CourseSheetModal({ 
  course, profile, onComplete, onClose 
}: { 
  course: UPCCourse; 
  profile: StudentProfile; 
  onComplete: (grade: number) => void; 
  onClose: () => void; 
}) {
  const [grade, setGrade] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmitGrade = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedGrade = parseFloat(grade);
    if (isNaN(parsedGrade) || parsedGrade < 0 || parsedGrade > 20) {
      setErrorMsg('Por favor ingresa una nota válida entre 0 y 20 (Sistema peruano).');
      return;
    }
    
    if (parsedGrade < 14) {
      setErrorMsg('La nota mínima aprobatoria para validar el curso en UPC es 14. ¡Revisa el curso externo y vuelve a intentarlo!');
      return;
    }

    onComplete(parsedGrade);
  };

  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden animate-slide-up">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-950 via-purple-900 to-indigo-900 p-5 text-white flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold text-amber-300 bg-amber-400/20 px-2.5 py-0.5 rounded-full border border-amber-400/30">
              Ficha de Certificación Virtual
            </span>
            <h3 className="text-base sm:text-lg font-black">{course.title}</h3>
          </div>
          <button onClick={onClose} className="text-white/60 hover:text-white transition-colors bg-white/10 p-1.5 rounded-lg">
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          
          {/* Details list */}
          <div className="space-y-3">
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed text-justify">
              {course.description}
            </p>

            <div className="grid grid-cols-2 gap-3 text-xs bg-slate-50 p-4 rounded-2xl border border-slate-100 mt-2">
              <div className="space-y-0.5">
                <span className="text-slate-400 font-medium">Proveedor:</span>
                <p className="font-bold text-slate-700 flex items-center gap-1">
                  <GraduationCap size={14} className="text-indigo-600" /> {course.provider}
                </p>
              </div>
              <div className="space-y-0.5">
                <span className="text-slate-400 font-medium">Duración:</span>
                <p className="font-bold text-slate-700 flex items-center gap-1">
                  <Calendar size={14} className="text-indigo-600" /> {course.duration}
                </p>
              </div>
              <div className="space-y-0.5">
                <span className="text-slate-400 font-medium">Costo:</span>
                <p className="font-bold text-slate-700 flex items-center gap-1">
                  <DollarSign size={14} className="text-emerald-600" /> {course.cost}
                </p>
              </div>
              <div className="space-y-0.5">
                <span className="text-slate-400 font-medium">Insignia / Certificado:</span>
                <p className="font-bold text-slate-750 flex items-center gap-1">
                  <Award size={14} className="text-amber-500" /> {course.certificate}
                </p>
              </div>
            </div>
          </div>

          {/* Course action Link */}
          <div className="space-y-2">
            <h4 className="font-bold text-xs text-slate-500 uppercase tracking-widest">1. Ir a la plataforma virtual:</h4>
            <a
              href={course.externalLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-indigo-50 border-2 border-indigo-200 text-indigo-700 font-black py-3 rounded-2xl text-xs hover:bg-indigo-100 transition-colors shadow-sm"
            >
              Llevar Curso / Certificación Externa <ExternalLink size={14} />
            </a>
            <p className="text-[10px] text-slate-400 text-center">
              Se abrirá la plataforma de Google Analytics Academy, Skillshop, Meta Blueprint o el Aula UPC en otra pestaña.
            </p>
          </div>

          {/* Academic validation form */}
          <div className="border-t border-slate-100 pt-4 space-y-3">
            <h4 className="font-bold text-xs text-slate-500 uppercase tracking-widest">2. Validar tu Nota en UPC:</h4>
            
            <form onSubmit={handleSubmitGrade} className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="flex-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Nota Final de Aprobación (0-20)</label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="20"
                    value={grade}
                    onChange={(e) => {
                      setGrade(e.target.value);
                      setErrorMsg('');
                    }}
                    placeholder="Ej: 16.5"
                    className="w-full mt-1 border-2 border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-700 focus:border-indigo-400 focus:outline-none"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="bg-gradient-to-r from-amber-400 to-orange-500 text-white font-black px-6 py-2.5 rounded-2xl text-xs shadow-md hover:shadow-lg active:scale-95 transition-all mt-4"
                >
                  Registrar Nota
                </button>
              </div>

              {errorMsg && (
                <p className="text-rose-500 text-[10px] font-bold flex items-center gap-1">
                  <AlertCircle size={12} className="flex-shrink-0" /> {errorMsg}
                </p>
              )}
            </form>
            <p className="text-[10px] text-slate-400 leading-relaxed">
              * La nota registrada pasará al sistema académico de la universidad de forma automática, validando tus créditos de pauta de empleabilidad y otorgando tus ChambaPoints correspondientes.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}

export default function Missions({ profile, onNavigate, onUpdateProfile }: MissionsProps) {
  const [coursesState, setCoursesState] = useState<Mission[]>(() => {
    return UPC_COURSES.map(c => ({
      id: c.id,
      title: c.title,
      description: c.description,
      skill: c.skill,
      status: profile.completedMissions.includes(c.id) ? 'completed' as const : 'available' as const,
      points: 150,
      category: c.category
    }));
  });

  const [activeCourse, setActiveCourse] = useState<UPCCourse | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showPoints, setShowPoints] = useState(false);
  const [earnedPoints, setEarnedPoints] = useState(0);

  const completedCount = coursesState.filter(c => c.status === 'completed').length;
  const matchPercent = Math.min(35 + completedCount * 15, 95);

  const handleValidateGrade = (courseId: string, gradeValue: number) => {
    const courseDetail = UPC_COURSES.find(c => c.id === courseId);
    if (!courseDetail) return;

    setShowConfetti(true);
    setShowPoints(true);
    setEarnedPoints(150);

    // Update list state
    setCoursesState(prev => prev.map(c => {
      if (c.id === courseId) return { ...c, status: 'completed' as const };
      return c;
    }));
    setActiveCourse(null);

    // Update profile
    let updatedProfile = {
      ...profile,
      completedMissions: [...profile.completedMissions, courseId],
      currentStage: Math.max(profile.currentStage, 6),
      cvScore: Math.min(profile.cvScore + 10, 95),
      projectsDone: profile.projectsDone + 1,
    };
    
    // Add skill/tool to profile lists
    if (courseDetail.skill && !updatedProfile.tools.includes(courseDetail.skill)) {
      updatedProfile.tools = [...updatedProfile.tools, courseDetail.skill];
    }
    if (courseDetail.skill && !updatedProfile.skills.includes(courseDetail.skill)) {
      updatedProfile.skills = [...updatedProfile.skills, courseDetail.skill];
    }

    updatedProfile = addPoints(updatedProfile, 150);
    updatedProfile = unlockBadge(updatedProfile, 'cierra-brechas');
    if (profile.projectsDone === 0) updatedProfile = unlockBadge(updatedProfile, 'portafolio');
    
    onUpdateProfile(updatedProfile);
  };

  return (
    <div className="p-4 sm:p-6 max-w-3xl mx-auto space-y-6">
      <Confetti active={showConfetti} />
      <PointsPopup points={earnedPoints} visible={showPoints} onHide={() => setShowPoints(false)} />

      {activeCourse && (
        <CourseSheetModal
          course={activeCourse}
          profile={profile}
          onClose={() => setActiveCourse(null)}
          onComplete={(gradeValue) => handleValidateGrade(activeCourse.id, gradeValue)}
        />
      )}

      {/* Progress header */}
      <div className="bg-gradient-to-br from-indigo-900 to-purple-950 rounded-3xl p-5 text-white shadow-md">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-indigo-300 text-sm">Match con tu puesto objetivo</p>
            <p className="text-4xl font-black">{matchPercent}%</p>
          </div>
          <div className="text-right">
            <p className="text-indigo-300 text-sm">Meta</p>
            <p className="text-2xl font-black text-amber-400">80%</p>
          </div>
        </div>
        <ProgressBar value={matchPercent} color="yellow" size="lg" showLabel={false} />
        <p className="text-indigo-300 text-xs mt-2 font-medium">
          {matchPercent >= 80 ? '🎉 ¡Compatibilidad recomendada alcanzada!' : `Completaste ${completedCount} de ${coursesState.length} certificaciones. Faltan ${80 - matchPercent}%`}
        </p>
      </div>

      <MaestroInlineCard
        title="Maestro Chamba"
        message="¡Habla, brother! Aquí tienes el catálogo de cursos y certificaciones recomendadas en la UPC. Llévalas en las plataformas oficiales de Google o Meta, sube tu nota de aprobación aquí y la ingresaremos directo a tu expediente académico. ¡Ponte las pilas!"
      />

      {/* Courses list */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-black text-slate-800 text-base sm:text-lg">Catálogo de Cursos & Certificaciones Virtuales</h3>
          <span className="text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
            {completedCount} de {coursesState.length} Registrados
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {coursesState.map(c => {
            const courseDetail = UPC_COURSES.find(item => item.id === c.id)!;
            return (
              <div
                key={c.id}
                className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-3xl border-2 transition-all ${
                  c.status === 'completed' 
                    ? 'border-emerald-250 bg-emerald-50/20' 
                    : 'border-slate-150 bg-white hover:shadow-sm'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 text-white ${
                    c.status === 'completed' ? 'bg-emerald-500' : 'bg-gradient-to-br from-indigo-500 to-purple-600'
                  }`}>
                    {c.status === 'completed' ? <CheckCircle size={22} /> : <BookOpen size={20} />}
                  </div>
                  
                  <div className="space-y-1">
                    <h4 className="font-bold text-slate-900 text-sm leading-snug">{c.title}</h4>
                    <p className="text-slate-500 text-xs leading-normal">{courseDetail.provider} &bull; {courseDetail.duration}</p>
                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${CATEGORY_COLORS[c.category] || 'bg-slate-150 text-slate-600'}`}>
                        {c.category}
                      </span>
                      <span className="text-[9px] text-slate-400 font-bold bg-slate-50 border border-slate-150 px-2 py-0.5 rounded-full">
                        {courseDetail.certificate}
                      </span>
                      <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${c.status === 'completed' ? 'text-emerald-700 bg-emerald-100' : 'text-amber-700 bg-amber-50'}`}>
                        {c.status === 'completed' ? '✓ Validado en UPC' : '+150 pts'}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="sm:self-center flex-shrink-0">
                  {c.status === 'completed' ? (
                    <div className="bg-emerald-100 text-emerald-800 text-[10px] font-black px-3 py-2 rounded-xl flex items-center gap-1">
                      <Check size={12} /> Aprobado & Validado
                    </div>
                  ) : (
                    <button
                      onClick={() => setActiveCourse(courseDetail)}
                      className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white font-black px-4 py-2.5 rounded-xl text-xs shadow-sm hover:scale-105 active:scale-95 transition-all text-center"
                    >
                      Ver Ficha de Registro
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
