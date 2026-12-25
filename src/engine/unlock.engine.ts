import type { BypassRecord, NodeMastery } from '@models/progress.types';
import type { ClauseEvaluation, UnlockRule, UnlockStatus } from '@models/unlock.types';

export interface TrackTotalCounts {
  [trackId: string]: number;
}

export function computeTrackCompletionPercent(
  trackId: string,
  mastery: NodeMastery[],
  totals: TrackTotalCounts,
): number {
  const total = totals[trackId] ?? 0;
  if (total <= 0) return 0;
  const completedCount = mastery.filter((m) => m.trackId === trackId && m.tier >= 1).length;
  return Math.min(100, Math.round((completedCount / total) * 100));
}

export function evaluateUnlockStatus(
  targetId: string,
  rules: Record<string, UnlockRule>,
  mastery: NodeMastery[],
  bypasses: BypassRecord[],
  totals: TrackTotalCounts,
  freeRoam: boolean,
): UnlockStatus {
  const rule = rules[targetId];
  if (!rule || rule.allOf.length === 0) {
    return {
      unlocked: true,
      via: 'open',
      missingClauses: [],
      allClauses: [],
    };
  }

  const allClauses: ClauseEvaluation[] = rule.allOf.map((clause) => {
    const currentPercent = computeTrackCompletionPercent(clause.trackId, mastery, totals);
    const percentOk = clause.minPercent !== undefined ? currentPercent >= clause.minPercent : true;
    const unitsOk = clause.requiredUnitIds
      ? clause.requiredUnitIds.every((uid) =>
          mastery.some((m) => m.unitId === uid && m.tier >= 1),
        )
      : true;
    return {
      clause,
      currentPercent,
      satisfied: percentOk && unitsOk,
    };
  });

  const missingClauses = allClauses.filter((c) => !c.satisfied);

  if (freeRoam) {
    return {
      unlocked: true,
      via: 'free-roam',
      missingClauses,
      allClauses,
      bypassExamId: rule.bypassExamId,
      reason: rule.reason,
    };
  }

  if (bypasses.some((b) => b.targetId === targetId)) {
    return {
      unlocked: true,
      via: 'bypass',
      missingClauses: [],
      allClauses,
      bypassExamId: rule.bypassExamId,
      reason: rule.reason,
    };
  }

  if (missingClauses.length === 0) {
    return {
      unlocked: true,
      via: 'prerequisites',
      missingClauses: [],
      allClauses,
      bypassExamId: rule.bypassExamId,
      reason: rule.reason,
    };
  }

  return {
    unlocked: false,
    via: 'locked',
    missingClauses,
    allClauses,
    bypassExamId: rule.bypassExamId,
    reason: rule.reason,
  };
}
