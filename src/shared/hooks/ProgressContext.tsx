import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import type {
  BypassRecord,
  ExamAttempt,
  FsrsRecord,
  MasteryTier,
  MistakeCause,
  MistakeLog,
  NodeMastery,
  UserSettings,
} from '@models/progress.types';
import type { Side } from '@models/chess.types';
import { computeNextStreak, getLocalDateKey } from '@engine/date.utils';
import { filterDueCards } from '@engine/fsrs.engine';
import { computeCompetencyRadar } from '@engine/radar.engine';
import {
  createDefaultSettings,
  db,
  ensureSettings,
  requestPersistentStorage,
  updateSettings,
} from '@engine/storage.db';
import { runStartupMigrations } from '@engine/storage.migrations';
import { TRACK_TOTAL_NODE_COUNTS } from '@content/tracks/registry';
import { ProgressContext, type ProgressContextValue } from './progress-context';

function tierFromAccuracy(accuracy: number, prevTier: MasteryTier): MasteryTier {
  const earned: MasteryTier = accuracy >= 95 ? 3 : accuracy >= 80 ? 2 : 1;
  return Math.max(prevTier, earned) as MasteryTier;
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [settings, setSettings] = useState<UserSettings>(createDefaultSettings);
  const [mastery, setMastery] = useState<NodeMastery[]>([]);
  const [fsrs, setFsrs] = useState<FsrsRecord[]>([]);
  const [mistakes, setMistakes] = useState<MistakeLog[]>([]);
  const [bypasses, setBypasses] = useState<BypassRecord[]>([]);
  const [exams, setExams] = useState<ExamAttempt[]>([]);

  const refreshAll = useCallback(async () => {
    const [s, m, f, mi, b, e] = await Promise.all([
      ensureSettings(),
      db.mastery.toArray(),
      db.fsrs.toArray(),
      db.mistakes.orderBy('createdAt').reverse().toArray(),
      db.bypasses.toArray(),
      db.exams.orderBy('completedAt').reverse().toArray(),
    ]);
    setSettings(s);
    setMastery(m);
    setFsrs(f);
    setMistakes(mi);
    setBypasses(b);
    setExams(e);
  }, []);

  useEffect(() => {
    let active = true;
    (async () => {
      await runStartupMigrations();
      void requestPersistentStorage();
      await refreshAll();
      if (active) setReady(true);
    })();
    return () => {
      active = false;
    };
  }, [refreshAll]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', settings.theme);
    document.documentElement.setAttribute('data-board', settings.boardTheme);
  }, [settings.theme, settings.boardTheme]);

  const patchSettings = useCallback(async (patch: Partial<UserSettings>) => {
    const next = await updateSettings(patch);
    setSettings(next);
  }, []);

  const recordLessonComplete = useCallback(
    async (input: {
      nodeId: string;
      trackId: string;
      unitId: string;
      side?: Side;
      accuracy: number;
      xpEarned: number;
    }) => {
      const now = new Date().toISOString();
      const existing = await db.mastery.get(input.nodeId);
      const nextTier = tierFromAccuracy(input.accuracy, existing?.tier ?? 0);
      const nextRecord: NodeMastery = {
        nodeId: input.nodeId,
        trackId: input.trackId,
        unitId: input.unitId,
        side: input.side,
        tier: nextTier,
        bestAccuracy: Math.max(existing?.bestAccuracy ?? 0, Math.round(input.accuracy)),
        attempts: (existing?.attempts ?? 0) + 1,
        xpEarned: (existing?.xpEarned ?? 0) + input.xpEarned,
        completedAt: existing?.completedAt ?? now,
        updatedAt: now,
      };
      await db.mastery.put(nextRecord);

      const cur = await ensureSettings();
      const streak = computeNextStreak(cur.streakCount, cur.bestStreak, cur.lastStudyDateLocal);
      await updateSettings({
        ...streak,
        totalXp: cur.totalXp + input.xpEarned,
      });

      await refreshAll();
    },
    [refreshAll],
  );

  const recordBypassPassed = useCallback(
    async (targetId: string, scorePercent: number) => {
      await db.bypasses.put({
        targetId,
        passedAt: new Date().toISOString(),
        scorePercent: Math.round(scorePercent),
      });
      await refreshAll();
    },
    [refreshAll],
  );

  const logQuickMistake = useCallback(
    async (cause: MistakeCause, note?: string) => {
      const entry: MistakeLog = {
        id:
          typeof crypto !== 'undefined' && 'randomUUID' in crypto
            ? crypto.randomUUID()
            : `m-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        dateLocal: getLocalDateKey(),
        cause,
        note: note?.trim() || undefined,
        createdAt: new Date().toISOString(),
      };
      await db.mistakes.put(entry);
      await refreshAll();
    },
    [refreshAll],
  );

  const dueReviewCount = useMemo(() => {
    return filterDueCards(fsrs, 'all', settings.fsrsDailyCap, settings.vacationMode).dueCards
      .length;
  }, [fsrs, settings.fsrsDailyCap, settings.vacationMode]);

  const radarPoints = useMemo(() => {
    return computeCompetencyRadar(mastery, fsrs, mistakes, TRACK_TOTAL_NODE_COUNTS);
  }, [mastery, fsrs, mistakes]);

  const value = useMemo<ProgressContextValue>(
    () => ({
      ready,
      settings,
      mastery,
      fsrs,
      mistakes,
      bypasses,
      exams,
      dueReviewCount,
      radarPoints,
      trackTotals: TRACK_TOTAL_NODE_COUNTS,
      refreshAll,
      patchSettings,
      recordLessonComplete,
      recordBypassPassed,
      logQuickMistake,
    }),
    [
      ready,
      settings,
      mastery,
      fsrs,
      mistakes,
      bypasses,
      exams,
      dueReviewCount,
      radarPoints,
      refreshAll,
      patchSettings,
      recordLessonComplete,
      recordBypassPassed,
      logQuickMistake,
    ],
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}
