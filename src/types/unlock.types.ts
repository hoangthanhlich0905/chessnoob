import type { ExerciseItem } from './exercise.types';

export interface PrerequisiteClause {
  trackId: string;
  minPercent?: number;
  requiredUnitIds?: string[];
  label: string;
}

export interface UnlockRule {
  targetId: string;
  allOf: PrerequisiteClause[];
  bypassExamId?: string;
  reason: string;
}

export interface ClauseEvaluation {
  clause: PrerequisiteClause;
  currentPercent: number;
  satisfied: boolean;
}

export interface UnlockStatus {
  unlocked: boolean;
  via: 'open' | 'prerequisites' | 'bypass' | 'free-roam' | 'locked';
  missingClauses: ClauseEvaluation[];
  allClauses: ClauseEvaluation[];
  bypassExamId?: string;
  reason?: string;
}

export interface BypassExamDefinition {
  id: string;
  targetId: string;
  title: string;
  passPercent: number;
  questions: ExerciseItem[];
}
