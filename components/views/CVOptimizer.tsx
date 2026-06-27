'use client';

import { useState } from 'react';
import { StudentProfile, AppView } from '@/lib/types';
import { addPoints, unlockBadge } from '@/lib/store';
import { MaestroInlineCard } from '../MaestroChamba';
import ProgressBar, { CircularProgress } from '../ProgressBar';
import Confetti, { PointsPopup } from '../Confetti';
import { 
  CheckCircle, AlertCircle, ArrowRight, Zap, Edit3, Plus, 
  FileText, UploadCloud, RefreshCw, Printer, AlertTriangle, Check
} from 'lucide-react';

interface CVOptimizerProps {
  profile: StudentProfile;
  onNavigate: (view: AppView) => void;
  onUpdateProfile: (profile: StudentProfile) => void;
}

const CV_DATA: Record<string, {
  keywords: string[];
  recommendations: { text: string; impact: number; keyword?: string }[];
  sections: { title: string; placeholder: string; example: string }[];
  atsRules: { id: string; rule: string; tip: string }[];
}> = {
  'Business Intelligence': {
    keywords: ['Power BI', 'SQL', 'Dashboard', 'KPIs', 'Excel avanzado', 'Análisis de datos', 'Visualización', 'Python'],
    recommendations: [
      { text: 'Agrega Power BI a tus herramientas técnicas', impact: 12, keyword: 'Power BI' },
      { text: 'Incluye un proyecto de dashboard comercial con resultados', impact: 15, keyword: 'Dashboard' },
      { text: 'Menciona bases de datos o consultas SQL', impact: 10, keyword: 'SQL' },
      { text: 'Agrega KPIs o indicadores que hayas medido', impact: 10, keyword: 'KPIs' },
      { text: 'Menciona análisis de datos con Excel avanzado', impact: 8, keyword: 'Excel avanzado' },
    ],
    sections: [
      { title: 'Resumen profesional', placeholder: 'Escribe 2-3 líneas sobre ti y tu enfoque analítico...', example: 'Estudiante de Administración con alta capacidad analítica y pasión por la transformación de datos en insights de negocio. Manejo avanzado de Excel, Power BI y SQL.' },
      { title: 'Experiencia / Proyectos', placeholder: 'Describe un proyecto o experiencia analizando datos...', example: 'Proyecto Dashboard Comercial (Curso de BI): Diseñé un tablero interactivo en Power BI integrando 5,000 registros de ventas. Identifiqué pérdidas del 12% en inventarios y propuse mejoras de reposición.' },
      { title: 'Habilidades técnicas', placeholder: 'Lista tus herramientas de datos...', example: 'Excel avanzado, Power BI, SQL básico, Python básico, Modelado de datos, Visualización.' },
    ],
    atsRules: [
      { id: 'keywords', rule: 'Presencia de palabras clave críticas', tip: 'Usa herramientas técnicas como Power BI, SQL o Dashboard en el texto.' },
      { id: 'summary', rule: 'Resumen con perfil analítico', tip: 'Redacta un perfil profesional de 2-3 líneas al inicio de tu CV.' },
      { id: 'metrics', rule: 'Logros y métricas medibles', tip: 'Usa números como porcentajes o cantidades de registros analizados.' },
      { id: 'layout', rule: 'Estructura libre de elementos gráficos complejos', tip: 'Evita tablas, barras de nivel, logos o imágenes para que el robot de selección pueda leerlo.' },
    ],
  },
  'Marketing Digital': {
    keywords: ['Meta Ads', 'Google Analytics', 'SEO', 'SEM', 'Contenido', 'Conversión', 'ROI', 'Canva', 'Copywriting'],
    recommendations: [
      { text: 'Agrega Meta Ads a tus herramientas', impact: 12, keyword: 'Meta Ads' },
      { text: 'Menciona Google Analytics y medición de tráfico', impact: 12, keyword: 'Google Analytics' },
      { text: 'Agrega optimización SEO o redacción de contenido', impact: 10, keyword: 'SEO' },
      { text: 'Menciona métricas de conversión o ROI en campañas', impact: 15, keyword: 'ROI' },
      { text: 'Menciona diseño de piezas digitales con Canva', impact: 6, keyword: 'Canva' },
    ],
    sections: [
      { title: 'Resumen profesional', placeholder: 'Escribe 2-3 líneas sobre ti y tu enfoque creativo/estratégico...', example: 'Estudiante de Marketing enfocado en marketing de conversión y posicionamiento orgánico. Experto en campañas de Meta Ads y Google Analytics con enfoque en retorno de inversión (ROI).' },
      { title: 'Experiencia / Proyectos', placeholder: 'Describe una campaña o gestión de contenido digital...', example: 'Campaña Meta Ads (Proyecto Académico): Planifiqué y ejecuté campaña digital con S/300 de inversión, logrando un CTR de 4.2% y 18 conversiones para un e-commerce local.' },
      { title: 'Herramientas digitales', placeholder: 'Lista tus herramientas de marketing...', example: 'Meta Ads, Google Analytics, SEO/SEM básico, Canva, Copywriting, Mailchimp.' },
    ],
    atsRules: [
      { id: 'keywords', rule: 'Presencia de palabras clave críticas', tip: 'Usa palabras como Meta Ads, Google Analytics, SEO, conversión o ROI.' },
      { id: 'summary', rule: 'Resumen profesional persuasivo', tip: 'Redacta un perfil comercial de 2-3 líneas enfocado en crecimiento.' },
      { id: 'metrics', rule: 'Campañas con métricas de conversión', tip: 'Incluye porcentajes de CTR, ROI o número de leads alcanzados.' },
      { id: 'layout', rule: 'Estructura libre de elementos gráficos complejos', tip: 'Evita barras de nivel, íconos de redes o columnas complejas.' },
    ],
  },
  default: {
    keywords: ['Trabajo en equipo', 'Comunicación', 'Liderazgo', 'Excel', 'Gestión', 'Proyectos', 'Análisis', 'Resultados'],
    recommendations: [
      { text: 'Agrega un resumen profesional claro', impact: 12, keyword: 'Trabajo en equipo' },
      { text: 'Incluye palabras clave del puesto al que aspiras', impact: 15, keyword: 'Gestión' },
      { text: 'Menciona logros con resultados medibles', impact: 12, keyword: 'Resultados' },
      { text: 'Agrega proyectos académicos relevantes', impact: 10, keyword: 'Proyectos' },
      { text: 'Menciona habilidades en Microsoft Excel', impact: 8, keyword: 'Excel' },
    ],
    sections: [
      { title: 'Resumen profesional', placeholder: 'Escribe 2-3 líneas sobre ti, tu carrera y metas...', example: 'Estudiante universitario comprometido, con sólidas habilidades de comunicación y liderazgo. Experto en análisis de procesos y dominio intermedio de Excel.' },
      { title: 'Experiencia / Proyectos', placeholder: 'Describe un proyecto académico o trabajo en equipo destacado...', example: 'Proyecto de Gestión de Procesos (Curso Académico): Coordiné un equipo de 5 alumnos para optimizar el flujo de pedidos de una bodega, reduciendo los tiempos de entrega en un 15%.' },
      { title: 'Habilidades', placeholder: 'Lista tus habilidades y softwares...', example: 'Excel intermedio, PowerPoint, Gestión de proyectos, Trabajo en equipo, Comunicación efectiva.' },
    ],
    atsRules: [
      { id: 'keywords', rule: 'Presencia de palabras clave generales', tip: 'Asegúrate de incluir habilidades genéricas como Excel, proyectos, o resultados.' },
      { id: 'summary', rule: 'Resumen profesional', tip: 'Menciona quién eres y qué valor puedes aportar a la empresa.' },
      { id: 'metrics', rule: 'Detalles con cifras o porcentajes', tip: 'Añade números que prueben el impacto de tus actividades.' },
      { id: 'layout', rule: 'Estructura de lectura limpia', tip: 'Mantén un diseño sobrio y limpio en formato estándar.' },
    ],
  },
};

type CVSection = { title: string; content: string; edited: boolean };

export default function CVOptimizer({ profile, onNavigate, onUpdateProfile }: CVOptimizerProps) {
  const posKey = profile.targetPosition?.includes('Business Intelligence') ? 'Business Intelligence'
    : profile.targetPosition?.includes('Marketing') ? 'Marketing Digital' : 'default';
  const cvData = CV_DATA[posKey];

  const [cvScore, setCvScore] = useState(profile.cvScore);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showPoints, setShowPoints] = useState(false);
  const [earnedPoints, setEarnedPoints] = useState(0);
  const [activeTab, setActiveTab] = useState<'scan' | 'builder' | 'ats' | 'preview'>('scan');
  
  // Scanning simulator states
  const [dragActive, setDragActive] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [scanStep, setScanStep] = useState(0);
  const [pastedText, setPastedText] = useState('');
  
  // Builder states
  const [editingSection, setEditingSection] = useState<number | null>(null);
  const [sections, setSections] = useState<CVSection[]>([
    { title: cvData.sections[0].title, content: '', edited: false },
    { title: cvData.sections[1].title, content: '', edited: false },
    { title: cvData.sections[2].title, content: '', edited: false },
  ]);
  const [phone, setPhone] = useState('999-888-777');
  const [email, setEmail] = useState(`${profile.name.toLowerCase().replace(' ', '.')}@example.com`);
  const [linkedIn, setLinkedIn] = useState(`linkedin.com/in/${profile.name.toLowerCase().replace(' ', '-')}`);

  // Calculate score and validate rules dynamically
  const getDynamicScoreInfo = () => {
    let score = 30; // base score
    const matches: string[] = [];
    const missing: string[] = [];
    
    // Combine text from builder sections and pasted text
    const fullText = (sections.map(s => s.content).join(' ') + ' ' + pastedText).toLowerCase();
    
    // 1. Keyword check
    cvData.keywords.forEach(kw => {
      if (fullText.includes(kw.toLowerCase())) {
        score += 6;
        matches.push(kw);
      } else {
        missing.push(kw);
      }
    });

    // 2. Sections check
    let sectionsFilled = 0;
    sections.forEach(s => {
      if (s.content.trim().length > 20) {
        score += 8;
        sectionsFilled++;
      }
    });

    // 3. Metrics check (has numbers)
    const hasNumbers = /\d+/.test(fullText);
    if (hasNumbers) score += 10;

    const finalScore = Math.min(score, 100);

    const rulesStatus = {
      keywords: matches.length >= 3,
      summary: sections[0].content.trim().length > 25 || pastedText.length > 50,
      metrics: hasNumbers,
      layout: true, // assumes true for standard builder layout
    };

    return { score: finalScore, matches, missing, rulesStatus };
  };

  const { score: calculatedScore, matches, missing, rulesStatus } = getDynamicScoreInfo();

  // Handle Drag/Drop File Upload Simulation
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const processScan = (textToScan: string) => {
    setScanning(true);
    setScanStep(0);
    
    // Simulate multi-step intelligence scan
    const timer1 = setTimeout(() => setScanStep(1), 1000);
    const timer2 = setTimeout(() => setScanStep(2), 2200);
    const timer3 = setTimeout(() => setScanStep(3), 3400);
    const timer4 = setTimeout(() => {
      setScanning(false);
      setPastedText(textToScan);
      
      // Auto fill sections if paste matches structure
      if (textToScan.length > 100) {
        const dummySections = [...sections];
        dummySections[0] = { title: cvData.sections[0].title, content: textToScan.slice(0, Math.min(textToScan.length, 250)) + '...', edited: true };
        dummySections[1] = { title: cvData.sections[1].title, content: textToScan.slice(Math.min(textToScan.length, 250), Math.min(textToScan.length, 600)) + '...', edited: true };
        dummySections[2] = { title: cvData.sections[2].title, content: cvData.keywords.slice(0, 4).join(', '), edited: true };
        setSections(dummySections);
      }
      
      // Calculate points earned
      const scoreDiff = Math.max(0, calculatedScore - cvScore);
      const pointsEarned = 100;
      setCvScore(calculatedScore);
      
      let updated = { ...profile, cvScore: Math.max(profile.cvScore, calculatedScore) };
      updated = addPoints(updated, pointsEarned);
      if (calculatedScore >= 80 && !profile.badges.find(b => b.id === 'cv-potenciado')?.unlocked) {
        updated = unlockBadge(updated, 'cv-potenciado');
        setShowConfetti(true);
      }
      setEarnedPoints(pointsEarned);
      setShowPoints(true);
      onUpdateProfile(updated);

      // Move to ATS rules review
      setActiveTab('ats');
    }, 4500);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      // Simulate reading file text based on file name or type
      const dummyText = `Curriculum Vitae de ${profile.name}. Estudiante de ${profile.career} en la ${profile.university}. Busco puesto de ${profile.targetPosition || 'Practicante'}. He completado cursos de estadística y gestión. Manejo Excel e inglés intermedio. He participado en proyectos de trabajo en equipo resolviendo conflictos de procesos de almacenes de 1,200 registros mensuales.`;
      processScan(dummyText);
    }
  };

  const handleManualScan = () => {
    if (!pastedText.trim()) return;
    processScan(pastedText);
  };

  const handleSaveSection = (idx: number, content: string) => {
    const newSections = [...sections];
    newSections[idx] = { ...newSections[idx], content, edited: true };
    setSections(newSections);
    setEditingSection(null);

    const pts = 30;
    setEarnedPoints(pts);
    setShowPoints(true);

    const updatedScore = Math.min(cvScore + 10, 95);
    setCvScore(updatedScore);

    let updated = { ...profile, cvScore: updatedScore };
    updated = addPoints(updated, pts);
    if (updatedScore >= 80 && !profile.badges.find(b => b.id === 'cv-potenciado')?.unlocked) {
      updated = unlockBadge(updated, 'cv-potenciado');
      setShowConfetti(true);
    }
    onUpdateProfile(updated);
  };

  const handlePrint = () => {
    window.print();
  };

  const passedCount = Object.values(rulesStatus).filter(Boolean).length;

  return (
    <div className="p-4 sm:p-6 max-w-4xl mx-auto space-y-6">
      <Confetti active={showConfetti} />
      <PointsPopup points={earnedPoints} visible={showPoints} onHide={() => setShowPoints(false)} />

      {/* Header score */}
      <div className="bg-gradient-to-br from-indigo-900 to-purple-950 rounded-3xl p-6 text-white shadow-md flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <span className="text-[10px] uppercase font-bold text-amber-300 bg-amber-400/20 px-3 py-1 rounded-full border border-amber-400/30">
            Optimizador Curricular Inteligente
          </span>
          <h1 className="text-2xl font-black">Compatibilidad ATS de tu CV</h1>
          <p className="text-indigo-200 text-sm max-w-md">
            El {calculatedScore}% de los sistemas automáticos ATS aceptarán tu currículum para la posición: <strong className="text-white">{profile.targetPosition || 'Practicante'}</strong>.
          </p>
          {calculatedScore < 80 && (
            <p className="text-amber-300 text-xs font-semibold flex items-center gap-1 mt-2">
              <AlertTriangle size={14} /> ¡Sube al 80% o más para calificar directamente a las vacantes!
            </p>
          )}
        </div>
        <div className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-2xl p-4 self-start md:self-center">
          <CircularProgress value={calculatedScore} size={80} color={calculatedScore >= 80 ? '#10b981' : '#fbbf24'} />
          <div>
            <p className="text-2xl font-black">{calculatedScore}%</p>
            <p className="text-xs text-indigo-300">Puntaje General</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-slate-100 p-1.5 rounded-2xl">
        {[
          { id: 'scan', label: '📁 1. Escanear CV' },
          { id: 'builder', label: '✏️ 2. Crear / Editar' },
          { id: 'ats', label: `✅ 3. Analizar ATS (${passedCount}/4)` },
          { id: 'preview', label: '🖨️ 4. Plantilla ATS Exportable' },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as typeof activeTab)}
            className={`flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeTab === tab.id 
                ? 'bg-white text-slate-900 shadow-sm border border-slate-200' 
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: SCANNER */}
      {activeTab === 'scan' && (
        <div className="grid md:grid-cols-2 gap-6">
          {/* Uploader Box */}
          <div className="bg-white rounded-3xl border border-slate-150 p-6 flex flex-col justify-between space-y-4">
            <div>
              <h3 className="text-lg font-black text-slate-900 mb-1">Sube tu archivo CV</h3>
              <p className="text-slate-500 text-xs">Sube tu CV en formato PDF, Word o TXT para leer y verificar su estructura.</p>
            </div>

            {scanning ? (
              <div className="border-2 border-dashed border-indigo-200 bg-indigo-50/10 rounded-2xl p-8 flex flex-col items-center justify-center text-center space-y-4 min-h-[220px]">
                <RefreshCw className="animate-spin text-indigo-600 w-10 h-10" />
                <div className="space-y-1">
                  <p className="font-bold text-sm text-indigo-900">Analizando currículum...</p>
                  <p className="text-xs text-indigo-600">
                    {scanStep === 0 && 'Leyendo estructura del archivo...'}
                    {scanStep === 1 && 'Extrayendo textos y secciones primarias...'}
                    {scanStep === 2 && 'Mapeando palabras clave y habilidades técnicas...'}
                    {scanStep === 3 && 'Calculando legibilidad e índice de compatibilidad ATS...'}
                  </p>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2 max-w-xs overflow-hidden">
                  <div 
                    className="h-2 bg-indigo-600 rounded-full transition-all duration-700" 
                    style={{ width: `${(scanStep + 1) * 25}%` }} 
                  />
                </div>
              </div>
            ) : (
              <div
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                onClick={() => {
                  const dummyText = `Currículum Vitae de ${profile.name}. Estudiante de ${profile.career} en la ${profile.university}. Busco puesto de ${profile.targetPosition || 'Practicante'}. He completado cursos de estadística y gestión. Manejo Excel e inglés intermedio. He participado en proyectos de trabajo en equipo resolviendo conflictos de procesos de almacenes de 1,200 registros mensuales.`;
                  processScan(dummyText);
                }}
                className={`border-2 border-dashed rounded-2xl p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-all min-h-[220px] ${
                  dragActive 
                    ? 'border-indigo-500 bg-indigo-50/20' 
                    : 'border-slate-300 hover:border-indigo-400 bg-slate-50/50 hover:bg-indigo-50/10'
                }`}
              >
                <UploadCloud className="text-slate-400 group-hover:text-indigo-500 w-12 h-12 mb-3" />
                <p className="font-bold text-sm text-slate-800">Arrastra tu CV aquí o haz clic para subir</p>
                <p className="text-[10px] text-slate-400 mt-1">Soporta PDF, DOCX o TXT (Simulado)</p>
                <span className="mt-4 bg-indigo-100 text-indigo-700 text-[10px] font-bold px-3 py-1 rounded-full">
                  +100 ChambaPoints por Escanear
                </span>
              </div>
            )}

            <MaestroInlineCard
              title="Tip del Maestro"
              message="Un CV legible para ATS no debe tener tablas de dos columnas, logos, gráficos de barras ni imágenes de perfil. Manténlo estructurado a una sola columna de arriba hacia abajo."
            />
          </div>

          {/* Paste Text Area */}
          <div className="bg-white rounded-3xl border border-slate-150 p-6 flex flex-col justify-between space-y-4">
            <div>
              <h3 className="text-lg font-black text-slate-900 mb-1">O pega el texto directamente</h3>
              <p className="text-slate-500 text-xs">Pega el texto crudo de tu perfil para medir la densidad de palabras clave del puesto.</p>
            </div>
            
            <textarea
              value={pastedText}
              onChange={(e) => setPastedText(e.target.value)}
              placeholder="Ej: Estudiante de Administración con experiencia en liderazgo de proyectos comerciales y modelado de datos en Power BI..."
              className="w-full h-44 p-3 border-2 border-slate-200 rounded-xl text-xs text-slate-700 focus:border-indigo-400 focus:outline-none resize-none transition-colors"
            />

            <button
              onClick={handleManualScan}
              disabled={pastedText.trim().length < 30 || scanning}
              className={`w-full py-3.5 rounded-xl font-black text-sm flex items-center justify-center gap-2 transition-all ${
                pastedText.trim().length >= 30 && !scanning
                  ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-white shadow-md active:scale-95'
                  : 'bg-slate-100 text-slate-400 cursor-not-allowed'
              }`}
            >
              <RefreshCw size={16} className={scanning ? 'animate-spin' : ''} />
              Analizar Texto Pegado
            </button>
          </div>
        </div>
      )}

      {/* TAB 2: BUILDER */}
      {activeTab === 'builder' && (
        <div className="grid md:grid-cols-3 gap-6">
          {/* Builder Form */}
          <div className="md:col-span-2 bg-white rounded-3xl border border-slate-150 p-6 space-y-4">
            <h3 className="text-lg font-black text-slate-900 border-b border-slate-100 pb-3">Estructura tu Currículum ATS</h3>
            
            {/* Contact Details */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase">Teléfono</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full mt-1 border-2 border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-700 focus:border-indigo-400 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase">Email</label>
                <input
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full mt-1 border-2 border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-700 focus:border-indigo-400 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase">LinkedIn (Perfil)</label>
                <input
                  type="text"
                  value={linkedIn}
                  onChange={(e) => setLinkedIn(e.target.value)}
                  className="w-full mt-1 border-2 border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-700 focus:border-indigo-400 focus:outline-none"
                />
              </div>
            </div>

            {/* Editable Sections list */}
            <div className="space-y-4 pt-2">
              {sections.map((sec, idx) => (
                <div key={idx} className="border border-slate-100 rounded-2xl p-4 bg-slate-50/50">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-bold text-xs uppercase text-slate-500 tracking-wider">{sec.title}</h4>
                    <button
                      onClick={() => setEditingSection(editingSection === idx ? null : idx)}
                      className="flex items-center gap-1 text-xs text-amber-600 hover:text-amber-700 font-bold"
                    >
                      <Edit3 size={12} /> {sec.edited ? 'Editar' : 'Completar'}
                    </button>
                  </div>

                  {editingSection === idx ? (
                    <div className="space-y-3 mt-3">
                      <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-800 italic">
                        <strong>Ejemplo recomendado:</strong> "{cvData.sections[idx].example}"
                      </div>
                      <textarea
                        value={sec.content}
                        onChange={(e) => {
                          const newSecs = [...sections];
                          newSecs[idx].content = e.target.value;
                          setSections(newSecs);
                        }}
                        placeholder={cvData.sections[idx].placeholder}
                        className="w-full border-2 border-amber-300 rounded-xl p-3 text-xs text-slate-700 focus:border-amber-400 focus:outline-none resize-none"
                        rows={4}
                      />
                      <div className="flex gap-2 justify-end">
                        <button 
                          onClick={() => setEditingSection(null)} 
                          className="px-4 py-2 border border-slate-200 text-slate-500 text-xs font-bold rounded-xl bg-white hover:bg-slate-50"
                        >
                          Cancelar
                        </button>
                        <button
                          onClick={() => handleSaveSection(idx, sec.content)}
                          className="px-5 py-2 bg-gradient-to-r from-amber-400 to-orange-500 text-white text-xs font-black rounded-xl hover:shadow"
                        >
                          Guardar +30pts
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div
                      onClick={() => setEditingSection(idx)}
                      className={`p-3 text-xs rounded-xl cursor-pointer border ${
                        sec.edited 
                          ? 'bg-emerald-50/50 border-emerald-200 text-slate-700' 
                          : 'bg-white border-dashed border-slate-200 text-slate-400 hover:border-amber-300 hover:text-slate-500'
                      }`}
                    >
                      {sec.edited ? sec.content : `Haz clic para redactar esta sección. (Ej: ${cvData.sections[idx].placeholder.slice(0, 40)}...)`}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Builder Side Recommendations */}
          <div className="space-y-4">
            <div className="bg-white rounded-3xl border border-slate-150 p-5 space-y-3">
              <h4 className="font-black text-sm text-slate-900 border-b border-slate-100 pb-2">Palabras Clave Faltantes</h4>
              <p className="text-slate-400 text-[10px]">Agrega estas herramientas o conceptos en la redacción para subir tu score ATS.</p>
              
              <div className="flex flex-wrap gap-1.5 pt-1">
                {missing.map(kw => (
                  <span key={kw} className="bg-slate-100 text-slate-600 text-[10px] font-medium px-2 py-1 rounded-lg">
                    {kw}
                  </span>
                ))}
                {missing.length === 0 && (
                  <span className="text-emerald-600 font-bold text-xs">✓ ¡Tienes todas las palabras clave clave!</span>
                )}
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-slate-150 p-5 space-y-3">
              <h4 className="font-black text-sm text-slate-900 border-b border-slate-100 pb-2">Habilidades Incluidas</h4>
              <div className="flex flex-wrap gap-1.5">
                {matches.map(kw => (
                  <span key={kw} className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-1 rounded-lg flex items-center gap-1">
                    <Check size={10} /> {kw}
                  </span>
                ))}
                {matches.length === 0 && (
                  <span className="text-slate-400 text-xs">Ninguna palabra clave detectada aún.</span>
                )}
              </div>
            </div>
            
            <button
              onClick={() => setActiveTab('preview')}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-black py-3 rounded-2xl shadow text-sm flex items-center justify-center gap-2 active:scale-95 transition-all"
            >
              <Printer size={16} /> Ver Vista Impresión
            </button>
          </div>
        </div>
      )}

      {/* TAB 3: ATS RULES */}
      {activeTab === 'ats' && (
        <div className="space-y-4 max-w-2xl mx-auto">
          <div className="bg-white rounded-3xl border border-slate-150 p-6 space-y-4">
            <div>
              <h3 className="text-lg font-black text-slate-900">Verificación de Reglas ATS</h3>
              <p className="text-slate-500 text-xs">Análisis detallado de formato e impacto en el filtro computarizado.</p>
            </div>

            <div className="space-y-3">
              {cvData.atsRules.map((rule) => {
                const isPassed = rulesStatus[rule.id as keyof typeof rulesStatus];
                return (
                  <div key={rule.id} className={`flex items-start gap-4 p-4 rounded-2xl border ${isPassed ? 'bg-emerald-50/50 border-emerald-200' : 'bg-amber-50/50 border-amber-200'}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0 ${isPassed ? 'bg-emerald-500' : 'bg-amber-500'}`}>
                      {isPassed ? <Check size={16} /> : <AlertTriangle size={16} />}
                    </div>
                    <div className="space-y-1">
                      <p className={`font-bold text-sm ${isPassed ? 'text-emerald-800' : 'text-amber-800'}`}>{rule.rule}</p>
                      <p className="text-slate-500 text-xs">{rule.tip}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => setActiveTab('builder')}
              className="flex-1 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-2xl text-sm transition-all"
            >
              Volver a Corregir en Editor
            </button>
            <button
              onClick={() => setActiveTab('preview')}
              className="flex-1 py-3.5 bg-gradient-to-r from-amber-400 to-orange-500 text-white font-black rounded-2xl text-sm shadow-md transition-all active:scale-95"
            >
              Ir a Plantilla ATS
            </button>
          </div>
        </div>
      )}

      {/* TAB 4: PREVIEW / PRINTABLE */}
      {activeTab === 'preview' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <h3 className="text-lg font-black text-slate-900">Plantilla de Currículum ATS Estándar</h3>
              <p className="text-slate-500 text-xs">Este diseño está formateado en una sola columna con fuentes seguras, ideal para pasar robots de filtrado.</p>
            </div>
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-black px-5 py-3 rounded-2xl shadow text-sm hover:scale-105 active:scale-95 transition-all"
            >
              <Printer size={16} /> Imprimir / Guardar PDF
            </button>
          </div>

          {/* Printable Layout Sheet */}
          <div className="bg-white border-2 border-slate-200 rounded-3xl p-8 sm:p-12 shadow-inner max-w-3xl mx-auto text-slate-800 font-serif leading-relaxed text-sm select-all">
            
            {/* ATS Header (Strict clean format, centered name) */}
            <div className="text-center space-y-1 border-b-2 border-slate-800 pb-4 mb-6">
              <h2 className="text-2xl font-bold tracking-wide uppercase text-slate-900">{profile.name || 'TU NOMBRE COMPLETO'}</h2>
              <p className="text-xs font-sans text-slate-600">
                {email} &bull; Teléfono: {phone} &bull; {profile.university}
              </p>
              <p className="text-xs font-sans text-slate-500 italic">
                {linkedIn} &bull; {profile.career} &bull; Ciclo: {profile.cycle}
              </p>
            </div>

            {/* Profile Section */}
            <div className="space-y-2 mb-6">
              <h3 className="text-xs uppercase font-sans font-bold tracking-widest text-slate-900 border-b border-slate-350 pb-1">Perfil Profesional</h3>
              <p className="text-xs text-justify">
                {sections[0].content || 'Estudiante proactivo en búsqueda de su primera práctica preprofesional. Capacidades orientadas al cumplimiento de objetivos del área correspondiente, con fuerte interés en el sector y aprendizaje de nuevas herramientas metodológicas.'}
              </p>
            </div>

            {/* Experience / Projects */}
            <div className="space-y-2 mb-6">
              <h3 className="text-xs uppercase font-sans font-bold tracking-widest text-slate-900 border-b border-slate-350 pb-1">Proyectos Académicos y Experiencia</h3>
              
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs font-sans font-bold text-slate-900">
                    <span>{profile.targetPosition || 'Practicante en Proyecto Aplicado'}</span>
                    <span>2026</span>
                  </div>
                  <div className="flex justify-between text-xs font-sans text-slate-500 italic">
                    <span>{profile.university} &bull; Curso Integrador</span>
                    <span>Lima, Perú</span>
                  </div>
                  <p className="text-xs text-justify mt-1.5">
                    {sections[1].content || 'Planificación y desarrollo de actividades técnicas basadas en problemas reales de empresas aliadas. Colaboración en equipo multidisciplinario liderando entregas parciales y finales.'}
                  </p>
                </div>
              </div>
            </div>

            {/* Technical Skills & Tools */}
            <div className="space-y-2 mb-6">
              <h3 className="text-xs uppercase font-sans font-bold tracking-widest text-slate-900 border-b border-slate-350 pb-1">Herramientas y Habilidades Técnicas</h3>
              <div className="grid grid-cols-2 gap-4 text-xs font-sans">
                <div>
                  <p className="font-bold text-slate-700">Herramientas / Habilidades:</p>
                  <p className="text-slate-600 mt-0.5">
                    {sections[2].content || profile.skills.join(', ') || 'Excel, PowerPoint, Gestión de proyectos, Resolución de problemas'}
                  </p>
                </div>
                <div>
                  <p className="font-bold text-slate-700">Idiomas / Otros:</p>
                  <p className="text-slate-600 mt-0.5">
                    {profile.languages.join(', ') || 'Español (Nativo), Inglés'}
                  </p>
                </div>
              </div>
            </div>

            {/* Education section */}
            <div className="space-y-2">
              <h3 className="text-xs uppercase font-sans font-bold tracking-widest text-slate-900 border-b border-slate-350 pb-1">Educación Superior</h3>
              <div className="flex justify-between text-xs font-sans font-bold text-slate-900">
                <span>Bachillerato en {profile.career} (En curso)</span>
                <span>2022 - Presente</span>
              </div>
              <p className="text-xs font-sans text-slate-500">{profile.university} &bull; Ciclo actual: {profile.cycle}</p>
            </div>

          </div>

          <div className="flex justify-center pt-4">
            <button
              onClick={() => setActiveTab('builder')}
              className="px-6 py-3 border border-slate-200 hover:bg-slate-50 text-slate-600 font-bold rounded-2xl text-sm"
            >
              Volver al Editor
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
