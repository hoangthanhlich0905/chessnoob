import { createContext, useContext } from 'react';
import type {
  BypassRecord,
  ExamAttempt,
  FsrsRecord,
  MistakeCause,
  MistakeLog,
  NodeMastery,
  RadarPoint,
  UserSettings,
} from '@models/progress.types';
import type { Side } from '@models/chess.types';
import type { TrackTotalCounts } from '@engine/unlock.engine';

export interface ProgressContextValue {
  ready: boolean;
  settings: UserSettings;
  mastery: NodeMastery[];
  fsrs: FsrsRecord[];
  mistakes: MistakeLog[];
  bypasses: BypassRecord[];
  exams: ExamAttempt[];
  dueReviewCount: number;
  radarPoints: RadarPoint[];
  trackTotals: TrackTotalCounts;
  refreshAll: () => Promise<void>;
  patchSettings: (patch: Partial<UserSettings>) => Promise<void>;
  recordLessonComplete: (input: {
    nodeId: string;
    trackId: string;
    unitId: string;
    side?: Side;
    accuracy: number;
    xpEarned: number;
  }) => Promise<void>;
  recordBypassPassed: (targetId: string, scorePercent: number) => Promise<void>;
  logQuickMistake: (cause: MistakeCause, note?: string) => Promise<void>;
}

export const ProgressContext = createContext<ProgressContextValue | null>(null);

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used inside ProgressProvider');
  return ctx;
}
