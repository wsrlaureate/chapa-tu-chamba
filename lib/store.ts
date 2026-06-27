'use client';

import { StudentProfile, AppView } from './types';
import { ALL_BADGES, LEVEL_POINTS } from './mockData';

const STORAGE_KEY = 'chapa-tu-chamba-profile';
const VIEW_KEY = 'chapa-tu-chamba-view';

export function getDefaultProfile(): StudentProfile {
  return {
    name: '',
    career: '',
    cycle: '',
    university: '',
    avatar: '👨‍🎓',
    routeType: null,
    targetPosition: '',
    targetArea: '',
    level: 1,
    chambaPoints: 0,
    badges: ALL_BADGES.map(b => ({ ...b, unlocked: false })),
    completedMissions: [],
    applications: [],
    cvScore: 35,
    interviewsDone: 0,
    projectsDone: 0,
    streak: 0,
    profileComplete: false,
    diagnosisComplete: false,
    onboardingComplete: false,
    currentStage: 1,
    skills: [],
    interests: [],
    tools: [],
    languages: [],
  };
}

export function loadProfile(): StudentProfile {
  if (typeof window === 'undefined') return getDefaultProfile();
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored) as StudentProfile;
    }
  } catch {
    // ignore
  }
  return getDefaultProfile();
}

export function saveProfile(profile: StudentProfile): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // ignore
  }
}

export function loadView(): AppView {
  if (typeof window === 'undefined') return 'landing';
  try {
    const stored = localStorage.getItem(VIEW_KEY);
    if (stored) return stored as AppView;
  } catch {
    // ignore
  }
  return 'landing';
}

export function saveView(view: AppView): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(VIEW_KEY, view);
  } catch {
    // ignore
  }
}

export function clearStorage(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem(VIEW_KEY);
}

export function calculateLevel(points: number): number {
  let level = 1;
  for (let i = 10; i >= 1; i--) {
    if (points >= LEVEL_POINTS[i]) {
      level = i;
      break;
    }
  }
  return level;
}

export function getProgressToNextLevel(points: number, level: number): number {
  const currentLevelPoints = LEVEL_POINTS[level] || 0;
  const nextLevelPoints = LEVEL_POINTS[Math.min(level + 1, 10)] || LEVEL_POINTS[10];
  if (nextLevelPoints === currentLevelPoints) return 100;
  return Math.round(((points - currentLevelPoints) / (nextLevelPoints - currentLevelPoints)) * 100);
}

export function addPoints(profile: StudentProfile, points: number): StudentProfile {
  const newPoints = profile.chambaPoints + points;
  const newLevel = calculateLevel(newPoints);
  return {
    ...profile,
    chambaPoints: newPoints,
    level: newLevel as StudentProfile['level'],
  };
}

export function unlockBadge(profile: StudentProfile, badgeId: string): StudentProfile {
  return {
    ...profile,
    badges: profile.badges.map(b =>
      b.id === badgeId ? { ...b, unlocked: true, unlockedAt: new Date().toISOString() } : b
    ),
  };
}
