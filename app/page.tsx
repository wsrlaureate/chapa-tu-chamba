'use client';

import { useState, useEffect } from 'react';
import { AppView, StudentProfile } from '@/lib/types';
import { loadProfile, saveProfile, loadView, saveView, clearStorage } from '@/lib/store';

// Views
import LandingPage from '@/components/views/LandingPage';
import Onboarding from '@/components/views/Onboarding';
import Dashboard from '@/components/views/Dashboard';
import RouteMap from '@/components/views/RouteMap';
import AcademicProfile from '@/components/views/AcademicProfile';
import Diagnosis from '@/components/views/Diagnosis';
import TargetPosition from '@/components/views/TargetPosition';
import Missions from '@/components/views/Missions';
import CVOptimizer from '@/components/views/CVOptimizer';
import Interview from '@/components/views/Interview';
import Vacancies from '@/components/views/Vacancies';
import Applications from '@/components/views/Applications';
import Celebration from '@/components/views/Celebration';
import ProfileView from '@/components/views/ProfileView';
import UniversityDashboard from '@/components/views/UniversityDashboard';
import SkillsDemo from '@/components/views/SkillsDemo';
import Mentors from '@/components/views/Mentors';
import Sidebar from '@/components/Sidebar';

export default function Home() {
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [currentView, setCurrentView] = useState<AppView>('landing');
  const [isUniversityView, setIsUniversityView] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const savedProfile = loadProfile();
    const savedView = loadView();
    setProfile(savedProfile);

    // If onboarding complete, go to dashboard; otherwise respect saved view
    if (savedProfile.onboardingComplete && savedView === 'landing') {
      setCurrentView('dashboard');
    } else {
      setCurrentView(savedView);
    }
    setMounted(true);
  }, []);

  const handleNavigate = (view: AppView) => {
    if (view === 'university-dashboard') {
      setIsUniversityView(true);
    } else if (view === 'dashboard' || view === 'landing') {
      setIsUniversityView(false);
    }
    setCurrentView(view);
    saveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateProfile = (updated: StudentProfile) => {
    setProfile(updated);
    saveProfile(updated);
  };

  const handleOnboardingComplete = (updated: StudentProfile) => {
    handleUpdateProfile(updated);
    handleNavigate('dashboard');
  };

  const handleToggleView = () => {
    if (isUniversityView) {
      setIsUniversityView(false);
      handleNavigate('dashboard');
    } else {
      setIsUniversityView(true);
      handleNavigate('university-dashboard');
    }
  };

  if (!mounted || !profile) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-950 to-purple-950 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4 animate-bounce">🏆</div>
          <p className="text-white font-black text-2xl">Chapa tu Chamba</p>
          <p className="text-indigo-300 mt-2">Cargando tu aventura...</p>
        </div>
      </div>
    );
  }

  // Full-screen views (no sidebar)
  if (currentView === 'landing') {
    return <LandingPage onNavigate={handleNavigate} />;
  }

  if (currentView === 'onboarding') {
    return <Onboarding profile={profile} onComplete={handleOnboardingComplete} />;
  }

  if (currentView === 'celebration') {
    return (
      <Celebration
        profile={profile}
        onNavigate={handleNavigate}
        onUpdateProfile={handleUpdateProfile}
      />
    );
  }

  // Layout with sidebar
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar
        currentView={currentView}
        onNavigate={handleNavigate}
        profile={profile}
        isUniversityView={isUniversityView}
        onToggleView={handleToggleView}
      />

      <main className="flex-1 overflow-y-auto min-h-screen">
        {/* Demo student switcher */}
        {!isUniversityView && (
          <div className="bg-indigo-900 text-white px-4 py-2 flex items-center gap-3 text-xs flex-wrap">
            <span className="text-indigo-300 font-medium">Demo:</span>
            <button
              onClick={() => {
                clearStorage();
                window.location.reload();
              }}
              className="bg-white/10 hover:bg-white/20 px-3 py-1 rounded-full transition-colors"
            >
              🔄 Reiniciar
            </button>
            <span className="text-indigo-400">|</span>
            <span className="text-indigo-300">
              {profile.name || 'Sin nombre'} · Nv.{profile.level} · {profile.chambaPoints} pts
            </span>
          </div>
        )}

        {currentView === 'dashboard' && (
          <Dashboard profile={profile} onNavigate={handleNavigate} />
        )}
        {currentView === 'route-map' && (
          <RouteMap profile={profile} onNavigate={handleNavigate} onUpdateProfile={handleUpdateProfile} />
        )}
        {currentView === 'profile' && (
          <AcademicProfile profile={profile} onNavigate={handleNavigate} onUpdateProfile={handleUpdateProfile} />
        )}
        {currentView === 'diagnosis' && (
          <Diagnosis profile={profile} onNavigate={handleNavigate} onUpdateProfile={handleUpdateProfile} />
        )}
        {currentView === 'target-position' && (
          <TargetPosition profile={profile} onNavigate={handleNavigate} onUpdateProfile={handleUpdateProfile} />
        )}
        {currentView === 'missions' && (
          <Missions profile={profile} onNavigate={handleNavigate} onUpdateProfile={handleUpdateProfile} />
        )}
        {currentView === 'cv' && (
          <CVOptimizer profile={profile} onNavigate={handleNavigate} onUpdateProfile={handleUpdateProfile} />
        )}
        {currentView === 'interview' && (
          <Interview profile={profile} onNavigate={handleNavigate} onUpdateProfile={handleUpdateProfile} />
        )}
        {currentView === 'vacancies' && (
          <Vacancies profile={profile} onNavigate={handleNavigate} onUpdateProfile={handleUpdateProfile} />
        )}
        {currentView === 'applications' && (
          <Applications profile={profile} onNavigate={handleNavigate} onUpdateProfile={handleUpdateProfile} />
        )}
        {currentView === 'rewards' && (
          <ProfileView profile={profile} onNavigate={handleNavigate} />
        )}
        {currentView === 'skills' && (
          <SkillsDemo profile={profile} onNavigate={handleNavigate} onUpdateProfile={handleUpdateProfile} />
        )}
        {currentView === 'mentors' && (
          <Mentors profile={profile} onNavigate={handleNavigate} onUpdateProfile={handleUpdateProfile} />
        )}
        {currentView === 'university-dashboard' && (
          <UniversityDashboard onNavigate={handleNavigate} />
        )}
      </main>
    </div>
  );
}
