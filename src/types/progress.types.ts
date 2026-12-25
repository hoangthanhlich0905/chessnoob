import type { AppTheme, BoardTheme, Side } from './chess.types';
import type { RadarAxis } from './track.types';

/** 0 = Chưa học, 1 = Đã hoàn thành, 2 = Thành thạo, 3 = Mastered */
export type MasteryTier = 0 | 1 | 2 | 3;

export interface NodeMastery {
  nodeId: string;
  trackId: string;
  unitId: string;
  side?: Side;
  tier: MasteryTier;
  bestAccuracy: number;
  attempts: number;
  xpEarned: number;
  completedAt: string;
  updatedAt: string;
}

export interface FsrsRecord {
  cardId: string;
  nodeId: string;
  trackId: string;
  category: 'theory' | 'opening-white' | 'opening-black';
  title: string;
  frontHeading: string;
  frontBody: string;
  frontFen?: string;
  frontOrientation?: Side;
  backHeading: string;
  backBody: string;
  backBullets?: string[];
  backFen?: string;
  due: string;
  stability: number;
  difficulty: number;
  elapsedDays: number;
  scheduledDays: number;
  reps: number;
  lapses: number;
  state: number;
  lastReviewAt?: string;
  updatedAt: string;
}

export type MistakeCause =
  | 'blunder'
  | 'tactics'
  | 'opening-white'
  | 'opening-black'
  | 'strategy'
  | 'endgame'
  | 'time-tilt';

export interface MistakeLog {
  id: string;
  dateLocal: string;
  cause: MistakeCause;
  note?: string;
  createdAt: string;
}

export interface BypassRecord {
  targetId: string;
  passedAt: string;
  scorePercent: number;
}

export interface ExamConfig {
  dailyLimit: 1 | 2 | 3 | 0; // 0 = unlimited
  length: 8 | 15 | 25;
  gradingMode: 'exam' | 'casual';
  filter: 'adaptive' | 'opening-white' | 'opening-black' | 'core';
  earlyUnlock: boolean;
}

export interface ExamAttempt {
  id: string;
  dateLocal: string;
  scope: string;
  totalQuestions: number;
  correctCount: number;
  scorePercent: number;
  completedAt: string;
}

export interface UserSettings {
  id: 'singleton';
  theme: AppTheme;
  boardTheme: BoardTheme;
  soundEnabled: boolean;
  freeRoam: boolean;
  fsrsDailyCap: 15 | 25 | 40;
  vacationMode: boolean;
  openingDepth: 6 | 10 | 99;
  streakCount: number;
  bestStreak: number;
  lastStudyDateLocal: string | null;
  totalXp: number;
  lastBackupAt: string | null;
  stockfishCached: boolean;
  examConfig: ExamConfig;
  updatedAt: string;
}

export interface RadarPoint {
  axis: RadarAxis;
  label: string;
  score: number; // 0..100
}

export interface BackupPayload {
  app: 'chessnoob';
  schemaVersion: number;
  exportedAt: string;
  checksum: string;
  mode: 'full' | 'compact';
  data: {
    settings: UserSettings;
    mastery: NodeMastery[];
    fsrs: FsrsRecord[];
    mistakes: MistakeLog[];
    bypasses: BypassRecord[];
    exams: ExamAttempt[];
  };
}
