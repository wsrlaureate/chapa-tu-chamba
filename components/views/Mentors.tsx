'use client';

import { useState } from 'react';
import { StudentProfile, AppView } from '@/lib/types';
import { addPoints } from '@/lib/store';
import { MaestroInlineCard } from '../MaestroChamba';
import Confetti, { PointsPopup } from '../Confetti';
import { 
  Users, MessageSquare, Video, FileText, Send, X, Check, CheckCircle2 
} from 'lucide-react';

interface MentorsProps {
  profile: StudentProfile;
  onNavigate: (view: AppView) => void;
  onUpdateProfile: (profile: StudentProfile) => void;
}

interface Mentor {
  id: string;
  name: string;
  role: string;
  company: string;
  almaMater: string;
  gradYear: number;
  initials: string;
  niche: 'Data' | 'Actuarial' | 'BI';
  helpTags: string[];
}

const MENTORS_LIST: Mentor[] = [
  {
    id: 'diego-v',
    name: 'Diego V.',
    role: 'Data Scientist',
    company: 'BCP',
    almaMater: 'UPC',
    gradYear: 2022,
    initials: 'DV',
    niche: 'Data',
    helpTags: ['Revisar CVs', 'Proceso BCP', 'Videollamada 20 min']
  },
  {
    id: 'lucia-m',
    name: 'Lucía M.',
    role: 'Actuaria',
    company: 'Rímac',
    almaMater: 'PUCP',
    gradYear: 2021,
    initials: 'LM',
    niche: 'Actuarial',
    helpTags: ['Orientación actuarial', 'Tips SBS', 'Chat']
  },
  {
    id: 'andres-t',
    name: 'Andrés T.',
    role: 'Analista BI',
    company: 'Alicorp',
    almaMater: 'UPN',
    gradYear: 2023,
    initials: 'AT',
    niche: 'BI',
    helpTags: ['Portafolio Power BI', 'Entrevistas Alicorp', 'Chat']
  },
  {
    id: 'valeria-c',
    name: 'Valeria C.',
    role: 'Data Engineer',
    company: 'Yape',
    almaMater: 'UPC',
    gradYear: 2022,
    initials: 'VC',
    niche: 'Data',
    helpTags: ['Python avanzado', 'Stack Yape', 'Videollamada 20 min']
  }
];

export default function Mentors({ profile, onNavigate, onUpdateProfile }: MentorsProps) {
  const [selectedNiche, setSelectedNiche] = useState<string>('Todos los nichos');
  const [activeMentor, setActiveMentor] = useState<Mentor | null>(null);
  
  // Form states
  const [selectedTopic, setSelectedTopic] = useState('');
  const [message, setMessage] = useState('');
  const [linkedinUrl, setLinkedinUrl] = useState('');
  
  const [requestSent, setRequestSent] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showPoints, setShowPoints] = useState(false);
  const [pointsAwarded, setPointsAwarded] = useState(0);

  // Filter list
  const filteredMentors = MENTORS_LIST.filter(m => {
    if (selectedNiche === 'Todos los nichos') return true;
    return m.niche === selectedNiche;
  });

  const handleOpenRequest = (mentor: Mentor) => {
    setActiveMentor(mentor);
    setSelectedTopic(mentor.helpTags[0]);
    setMessage(`Hola ${mentor.name}, vi tu perfil en Chapa tu Chamba. Soy estudiante en la ${profile.university} y me gustaría mucho que me orientes sobre ${mentor.helpTags[0].toLowerCase()} y cómo te preparaste para entrar a ${mentor.company}. ¡Muchas gracias!`);
    setLinkedinUrl(`linkedin.com/in/${profile.name.toLowerCase().replace(' ', '-')}`);
    setRequestSent(false);
  };

  const handleSubmitRequest = (e: React.FormEvent) => {
    e.preventDefault();
    setRequestSent(true);
    setShowConfetti(true);
    setShowPoints(true);
    setPointsAwarded(50);

    let updated = { ...profile };
    updated = addPoints(updated, 50);
    onUpdateProfile(updated);
  };

  return (
    <div className="p-4 sm:p-6 max-w-4xl mx-auto space-y-6">
      <Confetti active={showConfetti} />
      <PointsPopup points={pointsAwarded} visible={showPoints} onHide={() => setShowPoints(false)} />

      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2">
          Habla con alguien que ya está donde tú quieres llegar 👥
        </h1>
        <p className="text-slate-500 text-sm">
          Egresados de tu nicho dispuestos a orientarte de forma voluntaria.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 bg-slate-100 p-1 rounded-2xl w-fit">
        {['Todos los nichos', 'Data', 'Actuarial', 'BI'].map(niche => (
          <button
            key={niche}
            onClick={() => setSelectedNiche(niche)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              selectedNiche === niche
                ? 'bg-amber-500 text-white shadow-sm'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            {niche}
          </button>
        ))}
      </div>

      {/* Mentors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredMentors.map(mentor => (
          <div
            key={mentor.id}
            className="bg-white border border-slate-150 rounded-3xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4"
          >
            <div className="flex items-start gap-4">
              {/* Initial Bubble (Purple Theme matching image) */}
              <div className="w-12 h-12 bg-violet-600 text-white rounded-full flex items-center justify-center font-bold text-sm shadow-inner flex-shrink-0">
                {mentor.initials}
              </div>

              {/* Title & Info */}
              <div className="space-y-1">
                <h3 className="font-black text-slate-900 text-base">{mentor.name}</h3>
                <p className="text-slate-600 text-xs font-semibold">
                  {mentor.role} en <span className="font-bold text-slate-800">{mentor.company}</span>
                </p>
                <p className="text-slate-400 text-[10px]">
                  {mentor.almaMater} {mentor.gradYear}
                </p>
              </div>
            </div>

            {/* Help Tags */}
            <div className="space-y-1.5 border-t border-slate-100 pt-3">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Ayuda con:</span>
              <div className="flex flex-wrap gap-1.5">
                {mentor.helpTags.map((tag, idx) => (
                  <span
                    key={tag}
                    className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                      idx === 2 
                        ? 'bg-slate-100 text-slate-600 border border-slate-200'
                        : 'bg-violet-50 text-violet-700 border border-violet-100'
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA Button */}
            <button
              onClick={() => handleOpenRequest(mentor)}
              className="w-full bg-orange-600 hover:bg-orange-700 text-white font-black py-3 rounded-2xl text-xs flex items-center justify-center gap-1 hover:shadow-lg active:scale-95 transition-all shadow-orange-500/10 cursor-pointer"
            >
              Solicitar orientación &rarr;
            </button>
          </div>
        ))}
      </div>

      <MaestroInlineCard
        title="Maestro Chamba"
        message="¡Habla, brother! Estos mentores son egresados reales de la UPC y otras universidades top. A ellos les gusta dar la mano y ayudar a los que están empezando. Pídeles una videollamada de 20 minutos o revisión de CV, ¡les va a encantar guiarte!"
      />

      {/* Orientation Request Modal */}
      {activeMentor && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden animate-slide-up">
            
            {/* Header */}
            <div className="bg-gradient-to-r from-indigo-950 via-purple-900 to-indigo-900 p-5 text-white flex items-center justify-between">
              <div className="space-y-1">
                <span className="text-[10px] uppercase font-bold text-amber-300 bg-amber-400/20 px-2.5 py-0.5 rounded-full border border-amber-400/30">
                  Solicitud de Mentoría Libre
                </span>
                <h3 className="text-base sm:text-lg font-black">Conectar con {activeMentor.name}</h3>
              </div>
              <button onClick={() => setActiveMentor(null)} className="text-white/60 hover:text-white transition-colors bg-white/10 p-1.5 rounded-lg">
                <X size={18} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6">
              {!requestSent ? (
                <form onSubmit={handleSubmitRequest} className="space-y-4">
                  {/* Select Topic */}
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Tema de consulta principal</label>
                    <select
                      value={selectedTopic}
                      onChange={(e) => setSelectedTopic(e.target.value)}
                      className="w-full mt-1 border-2 border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-700 bg-white focus:border-indigo-400 focus:outline-none"
                    >
                      {activeMentor.helpTags.map(tag => (
                        <option key={tag} value={tag}>{tag}</option>
                      ))}
                    </select>
                  </div>

                  {/* LinkedIn Profile */}
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Enlace a tu perfil de LinkedIn</label>
                    <input
                      type="text"
                      value={linkedinUrl}
                      onChange={(e) => setLinkedinUrl(e.target.value)}
                      className="w-full mt-1 border-2 border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-700 focus:border-indigo-400 focus:outline-none"
                      required
                    />
                  </div>

                  {/* Custom Message */}
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Mensaje Personalizado de Ayuda</label>
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      rows={4}
                      className="w-full mt-1 border-2 border-slate-200 rounded-xl p-3 text-xs text-slate-750 focus:border-indigo-400 focus:outline-none resize-none"
                      required
                    />
                  </div>

                  {/* Submit button */}
                  <button
                    type="submit"
                    className="w-full bg-orange-600 hover:bg-orange-700 text-white font-black py-4 rounded-2xl text-xs shadow-md hover:shadow-lg active:scale-95 transition-all text-center flex items-center justify-center gap-1"
                  >
                    Enviar Mensaje de Solicitud <Send size={14} />
                  </button>
                </form>
              ) : (
                // Success screen
                <div className="text-center space-y-5 py-4 animate-slide-up">
                  <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto text-emerald-500 shadow-inner">
                    <CheckCircle2 size={36} />
                  </div>
                  
                  <div className="space-y-1.5">
                    <h4 className="font-black text-slate-900 text-lg">¡Solicitud de Orientación Enviada!</h4>
                    <p className="text-slate-500 text-xs max-w-sm mx-auto leading-relaxed">
                      Tu solicitud ha sido transmitida a <strong>{activeMentor.name}</strong>. Se contactará contigo mediante LinkedIn o el chat integrado del sistema académico en las próximas 48 horas.
                    </p>
                  </div>

                  <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 max-w-xs mx-auto">
                    <p className="text-3xl font-black text-amber-600">+50</p>
                    <p className="text-amber-700 text-[10px] uppercase font-bold tracking-wider">ChambaPoints ganados</p>
                  </div>

                  <button
                    onClick={() => setActiveMentor(null)}
                    className="px-6 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold rounded-xl"
                  >
                    Cerrar ventana
                  </button>
                </div>
              )}
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
