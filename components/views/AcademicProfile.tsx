'use client';

import { useState } from 'react';
import { StudentProfile, AppView } from '@/lib/types';
import { addPoints, unlockBadge } from '@/lib/store';
import { MaestroInlineCard } from '../MaestroChamba';
import Confetti, { PointsPopup } from '../Confetti';
import { Check, Plus, X, ArrowRight, Zap } from 'lucide-react';

interface AcademicProfileProps {
  profile: StudentProfile;
  onNavigate: (view: AppView) => void;
  onUpdateProfile: (profile: StudentProfile) => void;
}

const SKILL_OPTIONS = ['Comunicación', 'Trabajo en equipo', 'Liderazgo', 'Análisis', 'Creatividad', 'Organización', 'Resolución de problemas', 'Adaptabilidad'];
const TOOL_OPTIONS = ['Excel', 'Power BI', 'SQL', 'Python', 'Canva', 'Meta Ads', 'Google Analytics', 'Word', 'PowerPoint', 'Figma', 'Tableau'];
const LANGUAGE_OPTIONS = ['Español', 'Inglés básico', 'Inglés intermedio', 'Inglés avanzado', 'Portugués', 'Francés'];
const INTEREST_OPTIONS = ['Marketing Digital', 'Analítica de datos', 'Finanzas', 'Recursos Humanos', 'Operaciones', 'Tecnología', 'Comercial', 'Branding'];
const FAVORITE_COURSES = ['Estadística', 'Marketing', 'Finanzas', 'Gestión de personas', 'Análisis de datos', 'Estrategia', 'Contabilidad', 'Sistemas de información'];

export default function AcademicProfile({ profile, onNavigate, onUpdateProfile }: AcademicProfileProps) {
  const [skills, setSkills] = useState<string[]>(profile.skills.length > 0 ? profile.skills : []);
  const [tools, setTools] = useState<string[]>(profile.tools.length > 0 ? profile.tools : []);
  const [languages, setLanguages] = useState<string[]>(profile.languages.length > 0 ? profile.languages : []);
  const [interests, setInterests] = useState<string[]>(profile.interests.length > 0 ? profile.interests : []);
  const [courses, setCourses] = useState<string[]>([]);
  const [availability, setAvailability] = useState('');
  const [showConfetti, setShowConfetti] = useState(false);
  const [showPoints, setShowPoints] = useState(false);
  const [saved, setSaved] = useState(profile.profileComplete);

  const toggle = (arr: string[], setArr: (v: string[]) => void, item: string) => {
    setArr(arr.includes(item) ? arr.filter(i => i !== item) : [...arr, item]);
  };

  const completionPercent = Math.round(
    ([skills.length > 0, tools.length > 0, languages.length > 0, interests.length > 0, courses.length > 0, availability.length > 0].filter(Boolean).length / 6) * 100
  );

  const handleSave = () => {
    setShowConfetti(true);
    setShowPoints(true);
    setSaved(true);

    let updated = {
      ...profile,
      skills,
      tools,
      languages,
      interests,
      profileComplete: true,
      currentStage: Math.max(profile.currentStage, 3),
    };
    updated = addPoints(updated, 100);
    updated = unlockBadge(updated, 'perfil-completo');
    onUpdateProfile(updated);
  };

  const ChipSelector = ({
    options, selected, onToggle, color = 'amber'
  }: { options: string[]; selected: string[]; onToggle: (item: string) => void; color?: string }) => (
    <div className="flex flex-wrap gap-2">
      {options.map(opt => (
        <button
          key={opt}
          onClick={() => onToggle(opt)}
          className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-sm font-medium transition-all border-2 ${
            selected.includes(opt)
              ? color === 'amber' ? 'border-amber-400 bg-amber-50 text-amber-700' :
                color === 'purple' ? 'border-purple-400 bg-purple-50 text-purple-700' :
                'border-emerald-400 bg-emerald-50 text-emerald-700'
              : 'border-gray-200 text-gray-600 hover:border-gray-300'
          }`}
        >
          {selected.includes(opt) && <Check size={12} />}
          {opt}
        </button>
      ))}
    </div>
  );

  return (
    <div className="p-4 sm:p-6 max-w-3xl mx-auto">
      <Confetti active={showConfetti} />
      <PointsPopup points={100} visible={showPoints} onHide={() => setShowPoints(false)} />

      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-black text-gray-900 mb-2">📚 Perfil Académico</h1>
        <p className="text-gray-500">Cuéntame más sobre ti para personalizar tu ruta.</p>
      </div>

      {/* Completion bar */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 mb-6">
        <div className="flex justify-between text-sm mb-2">
          <span className="font-bold text-gray-700">Completitud del perfil</span>
          <span className="font-black text-amber-600">{completionPercent}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className="h-3 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full transition-all duration-500"
            style={{ width: `${completionPercent}%` }}
          />
        </div>
      </div>

      <MaestroInlineCard
        message="Mientras más completo tu perfil, mejor puedo ayudarte a encontrar tu camino. ¡Cuéntame todo sobre ti!"
        title="Maestro Chamba"
      />

      <div className="mt-6 space-y-6">
        {/* Skills */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h3 className="font-bold text-gray-900 mb-3">💪 Habilidades blandas</h3>
          <ChipSelector options={SKILL_OPTIONS} selected={skills} onToggle={item => toggle(skills, setSkills, item)} color="amber" />
        </div>

        {/* Tools */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h3 className="font-bold text-gray-900 mb-3">🔧 Herramientas que manejas</h3>
          <ChipSelector options={TOOL_OPTIONS} selected={tools} onToggle={item => toggle(tools, setTools, item)} color="purple" />
        </div>

        {/* Languages */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h3 className="font-bold text-gray-900 mb-3">🌍 Idiomas</h3>
          <ChipSelector options={LANGUAGE_OPTIONS} selected={languages} onToggle={item => toggle(languages, setLanguages, item)} color="emerald" />
        </div>

        {/* Interests */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h3 className="font-bold text-gray-900 mb-3">🎯 Áreas de interés profesional</h3>
          <ChipSelector options={INTEREST_OPTIONS} selected={interests} onToggle={item => toggle(interests, setInterests, item)} color="amber" />
        </div>

        {/* Favorite courses */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h3 className="font-bold text-gray-900 mb-3">📖 Cursos favoritos</h3>
          <ChipSelector options={FAVORITE_COURSES} selected={courses} onToggle={item => toggle(courses, setCourses, item)} color="purple" />
        </div>

        {/* Availability */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h3 className="font-bold text-gray-900 mb-3">⏰ Disponibilidad</h3>
          <div className="grid grid-cols-2 gap-3">
            {['Tiempo completo', 'Medio tiempo', 'Fines de semana', 'Flexible'].map(opt => (
              <button
                key={opt}
                onClick={() => setAvailability(opt)}
                className={`p-3 rounded-xl border-2 text-sm font-medium transition-all ${
                  availability === opt ? 'border-amber-400 bg-amber-50 text-amber-700' : 'border-gray-200 hover:border-amber-200'
                }`}
              >
                {availability === opt && <Check size={14} className="inline mr-1" />}
                {opt}
              </button>
            ))}
          </div>
        </div>

        {/* Reward */}
        {!saved && (
          <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-4">
            <div className="flex items-center gap-2">
              <Zap size={16} className="text-amber-500" />
              <span className="text-amber-700 font-bold text-sm">Recompensa: +100 ChambaPoints + Insignia "Perfil Completo"</span>
            </div>
          </div>
        )}

        {saved ? (
          <div className="space-y-3">
            <div className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-4 text-center">
              <p className="font-black text-emerald-700">✅ ¡Perfil guardado!</p>
              <p className="text-emerald-600 text-sm">+100 ChambaPoints · Insignia Perfil Completo desbloqueada</p>
            </div>
            <button
              onClick={() => onNavigate('diagnosis')}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-400 to-orange-500 text-white font-black py-4 rounded-2xl hover:shadow-lg transition-all"
            >
              Ir al diagnóstico <ArrowRight size={20} />
            </button>
          </div>
        ) : (
          <button
            onClick={handleSave}
            disabled={completionPercent < 33}
            className={`w-full flex items-center justify-center gap-2 font-black py-4 rounded-2xl text-lg transition-all ${
              completionPercent >= 33
                ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-white hover:shadow-lg'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            Guardar perfil y ganar +100 ChambaPoints <Zap size={20} />
          </button>
        )}
      </div>
    </div>
  );
}
