export type RouteType = 'ruta1' | 'ruta2' | 'ruta3' | null;

export type StudentLevel = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
  color: string;
}

export interface Mission {
  id: string;
  title: string;
  description: string;
  skill: string;
  status: 'locked' | 'available' | 'in_progress' | 'completed';
  points: number;
  category: string;
}

export interface Vacancy {
  id: string;
  company: string;
  position: string;
  location: string;
  modality: string;
  requirements: string[];
  matchPercent: number;
  strengths: string[];
  gaps: string[];
  status: 'can_apply' | 'almost_ready' | 'train_first';
  pointsReward: number;
  applied?: boolean;
}

export interface Application {
  vacancyId: string;
  company: string;
  position: string;
  appliedAt: string;
  status: 'sent' | 'reviewed' | 'interview' | 'evaluating' | 'rejected' | 'selected';
}

export interface StudentProfile {
  name: string;
  career: string;
  cycle: string;
  university: string;
  avatar: string;
  routeType: RouteType;
  targetPosition: string;
  targetArea: string;
  level: StudentLevel;
  chambaPoints: number;
  badges: Badge[];
  completedMissions: string[];
  applications: Application[];
  cvScore: number;
  interviewsDone: number;
  projectsDone: number;
  streak: number;
  profileComplete: boolean;
  diagnosisComplete: boolean;
  onboardingComplete: boolean;
  currentStage: number;
  skills: string[];
  interests: string[];
  tools: string[];
  languages: string[];
}

export interface DiagnosisResult {
  overallScore: number;
  strengths: string[];
  gaps: string[];
  affinityAreas: string[];
  recommendedPositions: string[];
  readinessLevel: number;
}

export type AppView = 
  | 'landing'
  | 'onboarding'
  | 'dashboard'
  | 'route-map'
  | 'profile'
  | 'diagnosis'
  | 'target-position'
  | 'missions'
  | 'cv'
  | 'interview'
  | 'vacancies'
  | 'applications'
  | 'rewards'
  | 'skills'
  | 'mentors'
  | 'celebration'
  | 'university-dashboard';
