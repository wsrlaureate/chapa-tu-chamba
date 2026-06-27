'use client';

import { UNIVERSITY_STATS } from '@/lib/mockData';
import { AppView } from '@/lib/types';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, Legend
} from 'recharts';
import { Users, Trophy, TrendingUp, Target, FileText, Mic, Send, Briefcase, ArrowLeft } from 'lucide-react';

interface UniversityDashboardProps {
  onNavigate: (view: AppView) => void;
}

const COLORS = ['#f59e0b', '#8b5cf6', '#10b981', '#3b82f6', '#f97316'];
const ROUTE_COLORS = ['#f59e0b', '#8b5cf6', '#10b981'];

export default function UniversityDashboard({ onNavigate }: UniversityDashboardProps) {
  const stats = UNIVERSITY_STATS;

  const kpis = [
    { label: 'Estudiantes registrados', value: stats.totalStudents.toLocaleString(), icon: Users, color: 'from-indigo-500 to-purple-600', change: '+12%' },
    { label: 'Prácticas conseguidas', value: stats.gotInternship, icon: Briefcase, color: 'from-emerald-500 to-teal-600', change: '+28%' },
    { label: 'Empleos conseguidos', value: stats.gotJob, icon: Trophy, color: 'from-amber-400 to-orange-500', change: '+15%' },
    { label: 'Postulaciones realizadas', value: stats.applications, icon: Send, color: 'from-blue-500 to-cyan-600', change: '+45%' },
    { label: 'CVs completados', value: stats.cvCompleted, icon: FileText, color: 'from-pink-500 to-rose-600', change: '+33%' },
    { label: 'Entrevistas practicadas', value: stats.interviewsDone.toLocaleString(), icon: Mic, color: 'from-violet-500 to-purple-600', change: '+67%' },
    { label: 'Proyectos completados', value: stats.projectsDone.toLocaleString(), icon: Target, color: 'from-teal-500 to-emerald-600', change: '+89%' },
    { label: 'Listos para postular', value: stats.readyToApply, icon: TrendingUp, color: 'from-orange-500 to-red-500', change: '+22%' },
  ];

  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={() => onNavigate('landing')}
          className="flex items-center gap-2 text-gray-500 hover:text-gray-700 transition-colors"
        >
          <ArrowLeft size={18} />
          <span className="text-sm">Volver</span>
        </button>
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900">📊 Dashboard Institucional</h1>
          <p className="text-gray-500">Monitoreo de empleabilidad estudiantil · Chapa tu Chamba</p>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {kpis.map(kpi => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className={`bg-gradient-to-br ${kpi.color} rounded-2xl p-4 text-white shadow-lg`}>
              <div className="flex items-center justify-between mb-2">
                <Icon size={20} className="opacity-80" />
                <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full font-medium">{kpi.change}</span>
              </div>
              <p className="text-3xl font-black">{kpi.value}</p>
              <p className="text-white/80 text-xs mt-1 leading-tight">{kpi.label}</p>
            </div>
          );
        })}
      </div>

      {/* Charts row 1 */}
      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        {/* By career */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h3 className="font-bold text-gray-900 mb-4">Estudiantes por carrera</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={stats.byCareer} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="career" tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
              />
              <Bar dataKey="count" fill="#f59e0b" radius={[6, 6, 0, 0]} name="Estudiantes" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* By route */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h3 className="font-bold text-gray-900 mb-4">Distribución por ruta</h3>
          <div className="flex items-center gap-4">
            <ResponsiveContainer width="50%" height={200}>
              <PieChart>
                <Pie
                  data={stats.byRoute}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  dataKey="count"
                >
                  {stats.byRoute.map((_, index) => (
                    <Cell key={index} fill={ROUTE_COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex-1 space-y-3">
              {stats.byRoute.map((route, i) => (
                <div key={i}>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: ROUTE_COLORS[i] }} />
                      <span className="text-xs text-gray-600 leading-tight">{route.route.split(':')[0]}</span>
                    </div>
                    <span className="text-xs font-bold text-gray-700">{route.percent}%</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-1.5">
                    <div
                      className="h-1.5 rounded-full"
                      style={{ width: `${route.percent}%`, backgroundColor: ROUTE_COLORS[i] }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Charts row 2 */}
      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        {/* Monthly progress */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h3 className="font-bold text-gray-900 mb-4">Progreso mensual 2026</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={stats.monthlyProgress} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }} />
              <Legend />
              <Line type="monotone" dataKey="registros" stroke="#8b5cf6" strokeWidth={2} dot={{ r: 4 }} name="Registros" />
              <Line type="monotone" dataKey="practicas" stroke="#10b981" strokeWidth={2} dot={{ r: 4 }} name="Prácticas" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Main gaps */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h3 className="font-bold text-gray-900 mb-4">Brechas principales por carrera</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={stats.mainGaps} layout="vertical" margin={{ top: 5, right: 30, left: 60, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis type="number" tick={{ fontSize: 10 }} />
              <YAxis dataKey="skill" type="category" tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }} />
              <Bar dataKey="count" fill="#f97316" radius={[0, 6, 6, 0]} name="Estudiantes con brecha" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Employability funnel */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-6">
        <h3 className="font-bold text-gray-900 mb-4">Embudo de empleabilidad</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {[
            { label: 'Registrados', value: stats.totalStudents, color: 'bg-indigo-500', percent: 100 },
            { label: 'Con objetivo', value: stats.withObjective, color: 'bg-purple-500', percent: Math.round(stats.withObjective / stats.totalStudents * 100) },
            { label: 'CV completo', value: stats.cvCompleted, color: 'bg-blue-500', percent: Math.round(stats.cvCompleted / stats.totalStudents * 100) },
            { label: 'Listos', value: stats.readyToApply, color: 'bg-amber-500', percent: Math.round(stats.readyToApply / stats.totalStudents * 100) },
            { label: 'Postularon', value: stats.applications, color: 'bg-orange-500', percent: Math.round(stats.applications / stats.totalStudents * 100) },
            { label: 'Prácticas', value: stats.gotInternship, color: 'bg-emerald-500', percent: Math.round(stats.gotInternship / stats.totalStudents * 100) },
            { label: 'Empleos', value: stats.gotJob, color: 'bg-teal-500', percent: Math.round(stats.gotJob / stats.totalStudents * 100) },
          ].map((step, i) => (
            <div key={i} className="text-center">
              <div className={`${step.color} rounded-2xl p-3 text-white mb-2`}>
                <p className="text-2xl font-black">{step.value.toLocaleString()}</p>
                <p className="text-white/80 text-xs">{step.percent}%</p>
              </div>
              <p className="text-gray-600 text-xs font-medium">{step.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* By cycle */}
      <div className="grid sm:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h3 className="font-bold text-gray-900 mb-4">Distribución por ciclo</h3>
          <div className="space-y-4">
            {stats.byCycle.map(item => (
              <div key={item.cycle}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium text-gray-700">{item.cycle}</span>
                  <span className="font-bold text-gray-900">{item.count} estudiantes</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-3">
                  <div
                    className="h-3 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full"
                    style={{ width: `${(item.count / stats.totalStudents) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-indigo-900 to-purple-900 rounded-2xl p-5 text-white">
          <h3 className="font-bold mb-4">Impacto del programa</h3>
          <div className="space-y-3">
            {[
              { label: 'Tasa de inserción laboral', value: `${Math.round((stats.gotInternship + stats.gotJob) / stats.totalStudents * 100)}%` },
              { label: 'Estudiantes con CV optimizado', value: `${Math.round(stats.cvCompleted / stats.totalStudents * 100)}%` },
              { label: 'Promedio de misiones por alumno', value: (stats.projectsDone / stats.totalStudents).toFixed(1) },
              { label: 'Entrevistas por alumno', value: (stats.interviewsDone / stats.totalStudents).toFixed(1) },
            ].map(item => (
              <div key={item.label} className="flex items-center justify-between bg-white/10 rounded-xl px-4 py-2">
                <span className="text-indigo-300 text-sm">{item.label}</span>
                <span className="font-black text-amber-400">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer note */}
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-center">
        <p className="text-amber-700 text-sm">
          📊 Datos simulados para demostración · Chapa tu Chamba · Dashboard Institucional
        </p>
      </div>
    </div>
  );
}
