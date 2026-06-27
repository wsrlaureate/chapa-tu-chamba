'use client';

import { useState, useEffect, useRef } from 'react';
import { StudentProfile, AppView } from '@/lib/types';
import { addPoints, unlockBadge } from '@/lib/store';
import { MaestroInlineCard } from '../MaestroChamba';
import ProgressBar from '../ProgressBar';
import Confetti, { PointsPopup } from '../Confetti';
import { 
  Mic, MicOff, Send, CheckCircle, ArrowRight, Volume2, 
  VolumeX, RefreshCw, Star, AlertCircle, Sparkles, MessageSquare,
  Key, ToggleLeft, ToggleRight, Loader2
} from 'lucide-react';

interface InterviewProps {
  profile: StudentProfile;
  onNavigate: (view: AppView) => void;
  onUpdateProfile: (profile: StudentProfile) => void;
}

interface Interviewer {
  id: string;
  name: string;
  role: string;
  emoji: string;
  accent: string;
  voicePitch: number;
  voiceRate: number;
  elevenLabsVoiceId: string; // Voice ID for ElevenLabs integration
  intro: string;
  questions: {
    question: string;
    type: string;
    tip: string;
    transitionalFeedback: string;
    feedbackRules: (ans: string) => { score: number; text: string };
  }[];
}

const INTERVIEWERS: Interviewer[] = [
  {
    id: 'marta',
    name: 'Marta Rivas',
    role: 'Reclutadora de RRHH',
    emoji: '👩‍💼',
    accent: 'es-ES',
    voicePitch: 1.1,
    voiceRate: 1.0,
    elevenLabsVoiceId: 'EXAVITQu4vr4xnSDxMaL', // Sarah - mature, reassuring, confident
    intro: 'Hola, soy Marta. Haré preguntas de perfil general para conocer tus motivaciones e intereses. ¡Empecemos!',
    questions: [
      {
        question: 'Hola. Cuéntame sobre ti y por qué te interesa iniciar tus prácticas en esta empresa.',
        type: 'General',
        tip: 'Di qué estudias, cuáles son tus fortalezas y qué valor aportas a nuestro equipo.',
        transitionalFeedback: 'Entendido. Es fundamental conocer tu motivación. Sigamos con la segunda.',
        feedbackRules: (ans) => {
          const score = ans.length > 80 ? 82 : 55;
          const text = ans.length > 80 
            ? 'Excelente fluidez. Resaltaste muy bien tus competencias personales.' 
            : 'Respuesta breve. Intenta detallar más tus intereses y qué te atrae de nuestro rubro.';
          return { score, text };
        }
      },
      {
        question: 'Descríbeme una situación retadora que hayas tenido trabajando en equipo. ¿Cómo resolviste los problemas?',
        type: 'Competencias',
        tip: 'Aplica la técnica SAR: explica la Situación, tu Acción y el Resultado final logrado.',
        transitionalFeedback: 'Bien. La resolución de conflictos es vital en nuestros equipos. Vamos a la última pregunta.',
        feedbackRules: (ans) => {
          const hasSAR = ans.toLowerCase().includes('resol') || ans.toLowerCase().includes('hic') || ans.toLowerCase().includes('resultado');
          const score = hasSAR ? 85 : 60;
          const text = hasSAR
            ? '¡Excelente! Estructuraste tu respuesta explicando cómo resolviste la situación en grupo.'
            : 'Falta explicar el desenlace o qué hiciste exactamente tú para resolver el conflicto de grupo.';
          return { score, text };
        }
      },
      {
        question: '¿Cuáles consideras que son tus dos principales fortalezas y en qué área sientes que debes mejorar?',
        type: 'Autoconocimiento',
        tip: 'Menciona fortalezas útiles para el puesto y un área de mejora que estés trabajando activamente.',
        transitionalFeedback: 'Muchas gracias. Tomo nota de tus comentarios.',
        feedbackRules: (ans) => {
          const hasImprovement = ans.length > 60;
          const score = hasImprovement ? 80 : 50;
          const text = hasImprovement
            ? 'Buena honestidad laboral. Mostrar que estás mejorando una debilidad da mucha madurez.'
            : 'Debes argumentar mejor qué estás haciendo para corregir tu punto débil.';
          return { score, text };
        }
      }
    ]
  },
  {
    id: 'carlos',
    name: 'Carlos Mendoza',
    role: 'Líder Técnico de Analítica',
    emoji: '👨‍💻',
    accent: 'es-MX',
    voicePitch: 0.9,
    voiceRate: 1.05,
    elevenLabsVoiceId: 'cjVigY5qzO86Huf0OWal', // Eric - smooth, trustworthy
    intro: '¿Qué tal? Soy Carlos. Conmigo veremos la parte técnica. Me interesa saber qué herramientas dominas y cómo resuelves problemas de datos.',
    questions: [
      {
        question: 'Cuéntame sobre algún dashboard o reporte de datos que hayas construido. ¿De dónde sacaste los datos y cómo los procesaste?',
        type: 'Técnica',
        tip: 'Menciona herramientas como Excel, Power BI o SQL. Explica el origen y transformación de los datos.',
        transitionalFeedback: 'Bien, me queda clara la infraestructura de datos que utilizaste. Siguiente pregunta.',
        feedbackRules: (ans) => {
          const tools = ['power bi', 'excel', 'sql', 'python', 'tabla'];
          const matched = tools.filter(t => ans.toLowerCase().includes(t));
          const score = matched.length > 0 ? 88 : 55;
          const text = matched.length > 0
            ? `Excelente. Mencionaste herramientas clave de datos: ${matched.join(', ')}.`
            : 'Para un rol de datos, es mandatorio detallar las herramientas técnicas (Excel, Power BI, SQL) que usas.';
          return { score, text };
        }
      },
      {
        question: 'Si detectas que dos bases de datos tienen registros de clientes duplicados, ¿cómo procederías a limpiarlos de forma eficiente?',
        type: 'Resolución técnica',
        tip: 'Explica procesos de ETL, llaves primarias, comandos DISTINCT o herramientas de remover duplicados.',
        transitionalFeedback: 'Correcto. Asegurar la calidad de los datos es el primer paso de todo análisis. Vamos con la última.',
        feedbackRules: (ans) => {
          const cleanTerms = ['distinct', 'limpiar', 'query', 'excel', 'id', 'llave', 'duplicados'];
          const matched = cleanTerms.some(t => ans.toLowerCase().includes(t));
          const score = matched ? 84 : 58;
          const text = matched
            ? 'Muy bien. Propones un flujo lógico de depuración o filtrado para mantener los datos consistentes.'
            : 'Explica qué funciones (ej. comandos SQL o botones de Excel) usarías para automatizar la limpieza de datos.';
          return { score, text };
        }
      },
      {
        question: '¿Cómo explicarías un KPI comercial técnico a un gerente del área de ventas que no sabe de analítica de datos?',
        type: 'Comunicación',
        tip: 'Traduce tecnicismos a lenguaje de negocios. Enfócate en el impacto y valor del indicador.',
        transitionalFeedback: 'Perfecto. Lograr esa traducción técnica es vital en el día a día. Hemos terminado.',
        feedbackRules: (ans) => {
          const score = ans.length > 70 ? 80 : 50;
          const text = ans.length > 70
            ? 'Gran enfoque de comunicación. Explicar los datos de forma simple genera mucha empatía laboral.'
            : 'Respuesta muy técnica o muy corta. Intenta explicarlo con metáforas o comparaciones comerciales.';
          return { score, text };
        }
      }
    ]
  },
  {
    id: 'sofia',
    name: 'Sofía Valenzuela',
    role: 'Directora de Marketing',
    emoji: '👩‍🎨',
    accent: 'es-ES',
    voicePitch: 1.15,
    voiceRate: 0.95,
    elevenLabsVoiceId: 'rEVYTKPqwSMhytFPayIb', // Sandra - dynamic marketing voice
    intro: '¡Hola! Soy Sofía. En marketing nos movemos por creatividad pero también por métricas de conversión. Veamos qué tal manejas campañas y contenido.',
    questions: [
      {
        question: '¿Qué herramientas de pauta publicitaria o diseño digital has manejado y cómo mides el éxito de tus piezas?',
        type: 'Herramientas',
        tip: 'Menciona herramientas como Canva, Meta Ads, Figma o Google Analytics y métricas como clics o interacciones.',
        transitionalFeedback: 'Me parece genial tu conocimiento en herramientas. Vayamos a la siguiente.',
        feedbackRules: (ans) => {
          const items = ['meta ads', 'canva', 'ads', 'google analytics', 'figma', 'redes'];
          const matched = items.filter(t => ans.toLowerCase().includes(t));
          const score = matched.length > 0 ? 86 : 58;
          const text = matched.length > 0
            ? `Muy bien. Mencionar el uso de ${matched.join(', ')} demuestra que ya has tenido contacto con el sector.`
            : 'Debes referenciar herramientas digitales de pauta o diseño gráfico que manejes, aunque sea a nivel básico.';
          return { score, text };
        }
      },
      {
        question: 'Imagina que tenemos un presupuesto de pauta muy bajo. ¿Cómo lo distribuirías para captar clientes rápido?',
        type: 'Estrategia',
        tip: 'Propón segmentaciones específicas, campañas de leads o uso de canales orgánicos para maximizar recursos.',
        transitionalFeedback: 'Excelente visión. En el marketing real siempre debemos optimizar cada centavo. Última pregunta.',
        feedbackRules: (ans) => {
          const mktTerms = ['roi', 'conversión', 'leads', 'redes', 'ads', 'orgánico', 'segmentar'];
          const matched = mktTerms.some(t => ans.toLowerCase().includes(t));
          const score = matched ? 85 : 55;
          const text = matched
            ? 'Buena estrategia de optimización. Focalizar el presupuesto en públicos tibios o leads genera mayor conversión.'
            : 'Faltan palabras clave como segmentación, conversión, ROI o Meta Ads para justificar la inversión comercial.';
          return { score, text };
        }
      },
      {
        question: '¿Cuál ha sido la campaña digital en redes sociales que más te ha llamado la atención últimamente y por qué?',
        type: 'Tendencias',
        tip: 'Menciona una marca real, explica el mensaje y por qué enganchó al público.',
        transitionalFeedback: '¡Qué buen ejemplo! Esa campaña de verdad rompió esquemas. Gracias por compartirlo.',
        feedbackRules: (ans) => {
          const score = ans.length > 60 ? 82 : 50;
          const text = ans.length > 60
            ? 'Demuestras estar al día con las tendencias de las marcas y el comportamiento del consumidor digital.'
            : 'Respuesta muy vaga. Nombra marcas concretas y dinos qué formato o copy publicitario te llamó la atención.';
          return { score, text };
        }
      }
    ]
  }
];

export default function Interview({ profile, onNavigate, onUpdateProfile }: InterviewProps) {
  const [phase, setPhase] = useState<'select' | 'intro' | 'talk' | 'results'>('select');
  const [selectedInterviewer, setSelectedInterviewer] = useState<Interviewer | null>(null);
  
  const [currentQIdx, setCurrentQIdx] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [currentAnswer, setCurrentAnswer] = useState('');
  const [scores, setScores] = useState<{ score: number; text: string }[]>([]);
  
  // Voice Synthesis & Recognition states
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [isRecording, setIsRecording] = useState(false);
  const [interviewerSpeaking, setInterviewerSpeaking] = useState(false);
  const [recognitionSupported, setRecognitionSupported] = useState(false);
  const [speechError, setSpeechError] = useState<string | null>(null);
  const [isKeyboardMode, setIsKeyboardMode] = useState(false);

  // ElevenLabs runs through a server route so the API key never reaches the browser.
  const elevenLabsEnabled = true;
  const [elevenLabsLoading, setElevenLabsLoading] = useState(false);
  const [elevenLabsError, setElevenLabsError] = useState<string | null>(null);

  const [showConfetti, setShowConfetti] = useState(false);
  const [showPoints, setShowPoints] = useState(false);

  // References for Web Speech API & HTML5 Audio
  const recognitionRef = useRef<any>(null);
  const synthRef = useRef<SpeechSynthesis | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Check browser speech recognition support
    if (typeof window !== 'undefined') {
      synthRef.current = window.speechSynthesis;
      const SpeechRecognition = 
        (window as any).SpeechRecognition || 
        (window as any).webkitSpeechRecognition || 
        (window as any).mozSpeechRecognition || 
        (window as any).msSpeechRecognition;
      
      if (SpeechRecognition) {
        setRecognitionSupported(true);
        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'es-ES';

        recognition.onresult = (event: any) => {
          let interimTranscript = '';
          let finalTranscript = '';
          for (let i = event.resultIndex; i < event.results.length; ++i) {
            if (event.results[i].isFinal) {
              finalTranscript += event.results[i][0].transcript;
            } else {
              interimTranscript += event.results[i][0].transcript;
            }
          }
          setCurrentAnswer(prev => {
            return finalTranscript || interimTranscript;
          });
        };

        recognition.onerror = (event: any) => {
          console.error('Speech recognition error:', event.error);
          setSpeechError(event.error === 'not-allowed' ? 'Permiso de micrófono denegado' : 'Error al capturar voz');
          setIsRecording(false);
        };

        recognition.onend = () => {
          setIsRecording(false);
        };

        recognitionRef.current = recognition;
      }
    }
  }, []);

  // Play audio using ElevenLabs API
  const speakElevenLabs = async (text: string, voiceId: string, callback?: () => void) => {
    if (synthRef.current) {
      synthRef.current.cancel();
    }
    setElevenLabsLoading(true);
    setElevenLabsError(null);
    setInterviewerSpeaking(true);

    try {
      const response = await fetch('/api/elevenlabs/tts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text,
          voiceId,
        })
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        throw new Error(errorData?.error || `Error API (${response.status}): no se pudo generar la voz.`);
      }

      const blob = await response.blob();
      const audioUrl = URL.createObjectURL(blob);
      
      if (audioRef.current) {
        audioRef.current.pause();
      }

      const audio = new Audio(audioUrl);
      audioRef.current = audio;

      audio.onended = () => {
        setInterviewerSpeaking(false);
        setElevenLabsLoading(false);
        URL.revokeObjectURL(audioUrl);
        if (callback) callback();
      };

      audio.onerror = () => {
        URL.revokeObjectURL(audioUrl);
        setElevenLabsError('Error de reproduccion de audio. Usando voz del navegador.');
        setElevenLabsLoading(false);
        setInterviewerSpeaking(false);
        speakBrowserSpeech(text, callback);
      };

      await audio.play();
      setElevenLabsLoading(false);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Error al conectar con ElevenLabs.';
      console.error(err);
      setElevenLabsError(message);
      setElevenLabsLoading(false);
      setInterviewerSpeaking(false);
      
      // Graceful fallback to browser Web Speech API
      speakBrowserSpeech(text, callback);
    }
  };

  // Browser standard SpeechSynthesis speaker
  const speakBrowserSpeech = (text: string, callback?: () => void) => {
    if (!synthRef.current) {
      if (callback) callback();
      return;
    }
    
    synthRef.current.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = selectedInterviewer?.accent || 'es-ES';
    utterance.pitch = selectedInterviewer?.voicePitch || 1.0;
    utterance.rate = selectedInterviewer?.voiceRate || 1.0;
    
    const voices = synthRef.current.getVoices();
    const esVoice = voices.find(v => v.lang.includes('es') || v.lang.includes('ES'));
    if (esVoice) utterance.voice = esVoice;

    utterance.onstart = () => setInterviewerSpeaking(true);
    utterance.onend = () => {
      setInterviewerSpeaking(false);
      if (callback) callback();
    };
    utterance.onerror = () => {
      setInterviewerSpeaking(false);
      if (callback) callback();
    };
    
    synthRef.current.speak(utterance);
  };

  // High-level speak dispatcher
  const speakText = (text: string, callback?: () => void, interviewer = selectedInterviewer) => {
    if (!voiceEnabled) {
      if (callback) callback();
      return;
    }

    if (elevenLabsEnabled && interviewer) {
      speakElevenLabs(text, interviewer.elevenLabsVoiceId, callback);
    } else {
      speakBrowserSpeech(text, callback);
    }
  };

  // Start interviewer session
  const handleSelectInterviewer = (interviewer: Interviewer) => {
    setSelectedInterviewer(interviewer);
    setPhase('intro');
    setCurrentQIdx(0);
    setAnswers([]);
    setScores([]);
    setCurrentAnswer('');
    
    setTimeout(() => {
      speakText(interviewer.intro, () => {
        setPhase('talk');
        askQuestion(0, interviewer);
      }, interviewer);
    }, 100);
  };

  const askQuestion = (idx: number, interviewer: Interviewer) => {
    const q = interviewer.questions[idx];
    setCurrentAnswer('');
    speakText(q.question, () => {
      if (recognitionSupported && !isKeyboardMode) {
        startRecording();
      }
    }, interviewer);
  };

  const startRecording = () => {
    if (!recognitionSupported || isRecording || interviewerSpeaking) return;
    setSpeechError(null);
    setCurrentAnswer('');
    setIsRecording(true);
    try {
      recognitionRef.current.start();
    } catch (err) {
      console.error(err);
    }
  };

  const stopRecording = () => {
    if (!isRecording) return;
    setIsRecording(false);
    try {
      recognitionRef.current.stop();
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmitAnswer = () => {
    stopRecording();
    if (!currentAnswer.trim() || !selectedInterviewer) return;

    const currentQ = selectedInterviewer.questions[currentQIdx];
    const feedback = currentQ.feedbackRules(currentAnswer);

    const newAnswers = [...answers, currentAnswer];
    const newScores = [...scores, feedback];
    
    setAnswers(newAnswers);
    setScores(newScores);
    
    speakText(currentQ.transitionalFeedback, () => {
      if (currentQIdx < selectedInterviewer.questions.length - 1) {
        const nextIdx = currentQIdx + 1;
        setCurrentQIdx(nextIdx);
        askQuestion(nextIdx, selectedInterviewer);
      } else {
        setPhase('results');
        setShowConfetti(true);
        setShowPoints(true);
        
        let updated = { ...profile, interviewsDone: profile.interviewsDone + 1, currentStage: Math.max(profile.currentStage, 8) };
        updated = addPoints(updated, 150);
        if (profile.interviewsDone === 0) updated = unlockBadge(updated, 'sin-miedo');
        onUpdateProfile(updated);
      }
    });
  };

  const resetAll = () => {
    if (synthRef.current) synthRef.current.cancel();
    if (audioRef.current) audioRef.current.pause();
    setSelectedInterviewer(null);
    setPhase('select');
  };

  const avgScore = scores.length > 0 ? Math.round(scores.reduce((a, s) => a + s.score, 0) / scores.length) : 0;

  return (
    <div className="p-4 sm:p-6 max-w-3xl mx-auto space-y-6">
      <Confetti active={showConfetti} />
      <PointsPopup points={150} visible={showPoints} onHide={() => setShowPoints(false)} />

      {/* Voice controls */}
      {phase !== 'select' && (
        <div className="flex items-center justify-between bg-slate-100 p-3 rounded-2xl">
          <button 
            onClick={resetAll} 
            className="text-xs font-bold text-slate-500 hover:text-slate-700 bg-white border border-slate-200 px-3 py-1.5 rounded-xl transition-all"
          >
            &larr; Salir de entrevista
          </button>
          
          <div className="flex items-center gap-2">
            {elevenLabsEnabled && (
              <span className="text-[9px] font-black bg-indigo-150 text-indigo-700 px-2 py-1 rounded-md animate-pulse">
                ELEVENLABS AI VOICE
              </span>
            )}
            {elevenLabsError && (
              <span className="hidden sm:inline text-[9px] font-bold text-amber-600 bg-amber-50 px-2 py-1 rounded-md">
                Voz local de respaldo
              </span>
            )}
            <button
              onClick={() => {
                setVoiceEnabled(!voiceEnabled);
                if (synthRef.current) synthRef.current.cancel();
                if (audioRef.current) audioRef.current.pause();
              }}
              className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-xl transition-all ${
                voiceEnabled ? 'bg-indigo-50 text-indigo-700' : 'bg-slate-200 text-slate-500'
              }`}
            >
              {voiceEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
              {voiceEnabled ? 'Voz activada' : 'Voz desactivada'}
            </button>
          </div>
        </div>
      )}

      {/* PHASE 1: SELECT INTERVIEWER */}
      {phase === 'select' && (
        <div className="space-y-6 animate-slide-up">
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 flex items-center gap-2">
              <Mic className="text-indigo-600 w-8 h-8" /> Simulador de Entrevista por Voz
            </h1>
            <p className="text-slate-500 text-sm">
              Selecciona al jefe de tu área de interés para iniciar la entrevista conversacional.
            </p>
          </div>

          <MaestroInlineCard
            title="Maestro Chamba"
            message="¡Habla, brother! Habilita tu micro y conversa con el jefe de tu área. Responde oralmente y con soltura para ver qué tal te va. ¡Con todo!"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {INTERVIEWERS.map((interviewer) => (
              <div
                key={interviewer.id}
                onClick={() => handleSelectInterviewer(interviewer)}
                className="bg-white border border-slate-100 rounded-3xl p-5 hover:shadow-md cursor-pointer hover:border-indigo-300 transition-all text-center flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-4xl mx-auto shadow-inner border border-slate-100">
                    {interviewer.emoji}
                  </div>
                  <div>
                    <h3 className="font-black text-slate-900 text-base">{interviewer.name}</h3>
                    <p className="text-indigo-600 text-xs font-bold">{interviewer.role}</p>
                  </div>
                  <p className="text-slate-400 text-[10px] leading-relaxed">
                    {interviewer.questions.length} preguntas de área &bull; Feedback al finalizar
                  </p>
                </div>

                <button
                  className="w-full bg-indigo-50 group-hover:bg-indigo-600 text-indigo-700 font-bold py-2 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors"
                >
                  Entrevistarse <ArrowRight size={12} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* PHASE 2: INTRO CARD */}
      {phase === 'intro' && selectedInterviewer && (
        <div className="bg-white border border-slate-100 rounded-3xl p-10 flex flex-col items-center justify-center text-center space-y-6 animate-slide-up">
          <div className="relative">
            <div className={`w-28 h-28 bg-indigo-50 border-2 border-indigo-200 rounded-full flex items-center justify-center text-7xl shadow-lg ${
              interviewerSpeaking ? 'animate-bounce' : ''
            }`}>
              {selectedInterviewer.emoji}
            </div>
            {interviewerSpeaking && (
              <div className="absolute -bottom-2 -right-2 bg-indigo-600 text-white rounded-full p-2 animate-ping">
                <Volume2 size={16} />
              </div>
            )}
          </div>
          <div className="space-y-2 max-w-md">
            <h2 className="text-xl font-black text-slate-900">{selectedInterviewer.name}</h2>
            <p className="text-xs font-bold text-indigo-600">{selectedInterviewer.role}</p>
            
            {elevenLabsLoading ? (
              <div className="flex items-center justify-center gap-2 text-indigo-600 text-xs font-bold bg-indigo-50 px-4 py-3 rounded-2xl border border-indigo-150 mt-4 animate-pulse">
                <Loader2 size={16} className="animate-spin" /> Generando voz premium de IA con ElevenLabs...
              </div>
            ) : (
              <p className="text-slate-600 text-sm italic mt-4 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                "{selectedInterviewer.intro}"
              </p>
            )}


          </div>
          <div className="flex items-center gap-2 text-xs text-slate-400 font-bold">
            <RefreshCw className="animate-spin text-indigo-600" size={14} /> Preparando sala conversacional...
          </div>
        </div>
      )}

      {/* PHASE 3: INTERVIEW CHAT (TALK ROOM) */}
      {phase === 'talk' && selectedInterviewer && (
        <div className="grid md:grid-cols-3 gap-6">
          
          {/* Interviewer Persona view */}
          <div className="bg-white border border-slate-100 rounded-3xl p-5 text-center flex flex-col items-center justify-center space-y-4">
            <div className="relative">
              <div className={`w-24 h-24 rounded-full bg-slate-50 border-2 border-slate-200 flex items-center justify-center text-6xl shadow ${
                interviewerSpeaking ? 'ring-4 ring-indigo-500/20 scale-105 animate-bounce' : ''
              } transition-all duration-300`}>
                {selectedInterviewer.emoji}
              </div>
              {interviewerSpeaking && (
                <div className="absolute bottom-0 right-0 bg-indigo-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-[10px] animate-pulse">
                  🔊
                </div>
              )}
            </div>

            <div className="space-y-1">
              <h3 className="font-black text-slate-900 text-base">{selectedInterviewer.name}</h3>
              <p className="text-xs text-slate-400 font-semibold">{selectedInterviewer.role}</p>
            </div>

            <div className="w-full bg-slate-50 rounded-2xl p-4 border border-slate-100 text-left text-xs leading-relaxed space-y-1">
              <span className="font-bold text-[10px] text-amber-600 uppercase flex items-center gap-1">
                📌 Tip del Maestro:
              </span>
              <p className="text-slate-600">{selectedInterviewer.questions[currentQIdx].tip}</p>
            </div>
            
            <div className="w-full">
              <div className="flex justify-between text-[10px] font-bold text-slate-400 mb-1">
                <span>Avance de la sesión</span>
                <span>{currentQIdx + 1} de {selectedInterviewer.questions.length}</span>
              </div>
              <ProgressBar value={Math.round(((currentQIdx) / selectedInterviewer.questions.length) * 100)} color="purple" size="sm" showLabel={false} />
            </div>
          </div>

          {/* Voice Room Input View */}
          <div className="md:col-span-2 space-y-4 flex flex-col justify-between">
            {/* The Question Bubble */}
            <div className="bg-gradient-to-br from-indigo-950 to-purple-950 rounded-3xl p-5 text-white space-y-2 shadow relative">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold tracking-wider text-amber-400 bg-amber-400/20 px-2.5 py-0.5 rounded-full uppercase">
                  Pregunta {currentQIdx + 1}
                </span>
                <span className="text-[10px] text-indigo-300 font-semibold">
                  Módulo: {selectedInterviewer.questions[currentQIdx].type}
                </span>
              </div>
              
              {elevenLabsLoading ? (
                <div className="flex items-center gap-2 text-amber-400 text-xs font-bold animate-pulse py-1">
                  <Loader2 size={14} className="animate-spin" /> Generando voz hiperrealista ElevenLabs...
                </div>
              ) : (
                <p className="text-sm sm:text-base font-black leading-snug">
                  {selectedInterviewer.questions[currentQIdx].question}
                </p>
              )}
            </div>

            {/* Answer Box */}
            <div className="bg-white border border-slate-100 rounded-3xl p-5 space-y-4 shadow-sm flex-1 flex flex-col justify-between min-h-[220px]">
              
              <div className="space-y-2 flex-1 flex flex-col justify-between">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Respuesta Transcrita:</label>
                
                {isKeyboardMode ? (
                  <textarea
                    value={currentAnswer}
                    onChange={(e) => setCurrentAnswer(e.target.value)}
                    placeholder="Escribe tu respuesta aquí. Procura estructurarla con la metodología SAR..."
                    className="w-full flex-1 border-2 border-slate-200 rounded-xl p-3 text-xs text-slate-700 focus:border-indigo-400 focus:outline-none resize-none transition-all"
                  />
                ) : (
                  <div className="flex-1 bg-slate-50 border border-slate-100 rounded-xl p-3 text-xs leading-relaxed text-slate-700 min-h-[100px] flex items-center justify-center text-center">
                    {currentAnswer ? (
                      <p className="text-left w-full h-full text-slate-700 text-xs overflow-y-auto">{currentAnswer}</p>
                    ) : isRecording ? (
                      <div className="space-y-2">
                        {/* Audio wave animation */}
                        <div className="flex items-center justify-center gap-1.5 h-6">
                          {[1, 2, 3, 4, 5, 6].map(i => (
                            <div key={i} className="bg-indigo-600 w-1.5 rounded-full animate-wave" style={{ animationDelay: `${i * 0.15}s` }} />
                          ))}
                        </div>
                        <p className="text-[10px] font-bold text-indigo-600 animate-pulse">Escuchando tu voz... Habla con claridad</p>
                      </div>
                    ) : (
                      <p className="text-slate-400 italic">Haz clic abajo en "Grabar por Voz" y responde oralmente.</p>
                    )}
                  </div>
                )}
                
                {speechError && (
                  <p className="text-rose-500 font-bold text-[10px] text-center flex items-center gap-1 justify-center mt-1">
                    <AlertCircle size={10} /> {speechError}. Activando modo teclado.
                  </p>
                )}

              </div>

              {/* Spoken control buttons */}
              <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    setIsKeyboardMode(!isKeyboardMode);
                    stopRecording();
                  }}
                  className="text-xs text-slate-500 hover:text-indigo-600 font-bold underline"
                >
                  {isKeyboardMode ? 'Responder por Voz 🎤' : 'Escribir con Teclado ⌨️'}
                </button>

                <div className="flex gap-2">
                  {!isKeyboardMode && recognitionSupported && (
                    <button
                      onClick={isRecording ? stopRecording : startRecording}
                      disabled={interviewerSpeaking || elevenLabsLoading}
                      className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow transition-all ${
                        interviewerSpeaking || elevenLabsLoading
                          ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                          : isRecording 
                          ? 'bg-rose-500 text-white animate-pulse' 
                          : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                      }`}
                    >
                      {isRecording ? <MicOff size={14} /> : <Mic size={14} />}
                      {isRecording ? 'Detener Mic' : 'Grabar por Voz'}
                    </button>
                  )}

                  <button
                    onClick={handleSubmitAnswer}
                    disabled={currentAnswer.trim().length < 15 || interviewerSpeaking || elevenLabsLoading}
                    className={`px-5 py-2.5 rounded-xl text-xs font-black flex items-center gap-1.5 shadow transition-all ${
                      currentAnswer.trim().length >= 15 && !interviewerSpeaking && !elevenLabsLoading
                        ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-white hover:shadow active:scale-95'
                        : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                    }`}
                  >
                    Enviar Respuesta <Send size={12} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PHASE 4: FINAL INTERVIEW RESULTS */}
      {phase === 'results' && selectedInterviewer && (
        <div className="space-y-6 animate-slide-up">
          {/* Overall rating */}
          <div className="bg-gradient-to-br from-indigo-900 to-purple-950 rounded-3xl p-6 text-white text-center space-y-3">
            <div className="text-5xl">🏆</div>
            <div>
              <p className="text-indigo-300 text-xs font-bold uppercase tracking-wider">Desempeño general de la entrevista</p>
              <h2 className="text-5xl font-black text-amber-400 mt-1">{avgScore}%</h2>
            </div>
            <p className="text-indigo-200 text-sm max-w-md mx-auto">
              {avgScore >= 80 
                ? '¡Increíble! Tus respuestas muestran madurez profesional y dominio técnico.' 
                : avgScore >= 60 
                ? '¡Buen intento! Tienes bases sólidas pero debes expandir las respuestas usando cifras y resultados.' 
                : 'Sigue practicando. Intenta responder de forma más detallada y usar palabras del área.'}
            </p>
          </div>

          {/* Points reward banner */}
          <div className="bg-amber-50 border border-amber-200 rounded-3xl p-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-3xl">⚡</span>
              <div>
                <h4 className="font-black text-sm text-amber-800">¡Ganaste +150 ChambaPoints!</h4>
                <p className="text-[10px] text-amber-600 font-semibold">
                  Insignia "Sin Miedo" desbloqueada (si es tu primera entrevista).
                </p>
              </div>
            </div>
            <div className="text-xs bg-amber-400 text-slate-900 font-black px-3 py-1.5 rounded-xl shadow-sm">
              +150 XP
            </div>
          </div>

          {/* Detailed breakdown list */}
          <div className="space-y-4">
            <h3 className="font-black text-slate-900 text-lg">Resumen de Evaluación</h3>

            {selectedInterviewer.questions.map((q, i) => (
              <div key={q.question} className="bg-white border border-slate-100 rounded-2xl p-5 space-y-3 shadow-sm">
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <h4 className="font-bold text-sm text-slate-900">Pregunta {i + 1}: {q.type}</h4>
                    <p className="text-slate-500 text-xs mt-0.5 italic">"{q.question}"</p>
                  </div>
                  <span className={`text-base font-black px-2.5 py-0.5 rounded-lg ${
                    scores[i]?.score >= 80 ? 'text-emerald-700 bg-emerald-50' : 'text-amber-700 bg-amber-50'
                  }`}>
                    {scores[i]?.score}%
                  </span>
                </div>

                <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 space-y-1.5">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Tu Respuesta:</span>
                    <p className="text-xs text-slate-700 italic">"{answers[i]}"</p>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-indigo-500 uppercase">Retroalimentación del Jefe:</span>
                    <p className="text-xs text-indigo-900 leading-relaxed font-medium">
                      {scores[i]?.text}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Action buttons */}
          <div className="flex gap-4">
            <button
              onClick={resetAll}
              className="flex-1 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-2xl text-sm transition-all"
            >
              Cambiar de Jefe / Repetir
            </button>
            <button
              onClick={() => onNavigate('vacancies')}
              className="flex-1 py-3.5 bg-gradient-to-r from-amber-400 to-orange-500 text-white font-black rounded-2xl text-sm shadow-md transition-all active:scale-95"
            >
              Postular a Vacantes
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
