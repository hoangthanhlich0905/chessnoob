import { createEmptyCard, fsrs, Rating, type Card } from 'ts-fsrs';
import type { FsrsRecord } from '@models/progress.types';
import { db } from './storage.db';

export type FsrsGrade = 'again' | 'hard' | 'good' | 'easy';
export type FsrsFilter = 'all' | 'opening-white' | 'opening-black' | 'theory' | 'leech';

const scheduler = fsrs({
  enable_fuzz: true,
  maximum_interval: 365,
});

function recordToCard(rec: FsrsRecord): Card {
  return {
    due: new Date(rec.due),
    stability: rec.stability,
    difficulty: rec.difficulty,
    elapsed_days: rec.elapsedDays,
    scheduled_days: rec.scheduledDays,
    learning_steps: 0,
    reps: rec.reps,
    lapses: rec.lapses,
    state: rec.state,
    last_review: rec.lastReviewAt ? new Date(rec.lastReviewAt) : undefined,
  };
}

function gradeToRating(grade: FsrsGrade): Rating.Again | Rating.Hard | Rating.Good | Rating.Easy {
  switch (grade) {
    case 'again':
      return Rating.Again;
    case 'hard':
      return Rating.Hard;
    case 'good':
      return Rating.Good;
    case 'easy':
      return Rating.Easy;
  }
}

export function formatIntervalVi(dueDate: Date, now: Date = new Date()): string {
  const diffMs = Math.max(60_000, dueDate.getTime() - now.getTime());
  const diffMin = Math.round(diffMs / 60_000);
  if (diffMin < 60) return `${diffMin} phút`;
  const diffHours = Math.round(diffMin / 60);
  if (diffHours < 24) return `${diffHours} giờ`;
  const diffDays = Math.round(diffMs / 86_400_000);
  if (diffDays < 30) return `${diffDays} ngày`;
  const diffMonths = Math.round(diffDays / 30);
  return `${diffMonths} tháng`;
}

export function previewFsrsGrades(
  rec: FsrsRecord,
  now: Date = new Date(),
): Record<FsrsGrade, string> {
  const card = recordToCard(rec);
  const outcomes = scheduler.repeat(card, now);
  return {
    again: formatIntervalVi(outcomes[Rating.Again].card.due, now),
    hard: formatIntervalVi(outcomes[Rating.Hard].card.due, now),
    good: formatIntervalVi(outcomes[Rating.Good].card.due, now),
    easy: formatIntervalVi(outcomes[Rating.Easy].card.due, now),
  };
}

export async function reviewFsrsCard(
  rec: FsrsRecord,
  grade: FsrsGrade,
  now: Date = new Date(),
): Promise<FsrsRecord> {
  const card = recordToCard(rec);
  const outcomes = scheduler.repeat(card, now);
  const nextCard = outcomes[gradeToRating(grade)].card;
  const updated: FsrsRecord = {
    ...rec,
    due: nextCard.due.toISOString(),
    stability: nextCard.stability,
    difficulty: nextCard.difficulty,
    elapsedDays: nextCard.elapsed_days,
    scheduledDays: nextCard.scheduled_days,
    reps: nextCard.reps,
    lapses: nextCard.lapses,
    state: nextCard.state,
    lastReviewAt: now.toISOString(),
    updatedAt: now.toISOString(),
  };
  await db.fsrs.put(updated);
  return updated;
}

export async function upsertFsrsCardFromFlashcard(input: {
  cardId: string;
  nodeId: string;
  trackId: string;
  category: 'theory' | 'opening-white' | 'opening-black';
  title: string;
  frontHeading: string;
  frontBody: string;
  frontFen?: string;
  frontOrientation?: 'white' | 'black';
  backHeading: string;
  backBody: string;
  backBullets?: string[];
  backFen?: string;
  initialGrade?: FsrsGrade;
}): Promise<FsrsRecord> {
  const now = new Date();
  const existing = await db.fsrs.get(input.cardId);

  if (existing) {
    if (input.initialGrade) {
      return reviewFsrsCard(
        {
          ...existing,
          title: input.title,
          frontHeading: input.frontHeading,
          frontBody: input.frontBody,
          backHeading: input.backHeading,
          backBody: input.backBody,
          backBullets: input.backBullets,
        },
        input.initialGrade,
        now,
      );
    }
    return existing;
  }

  const empty = createEmptyCard(now);
  const baseRecord: FsrsRecord = {
    cardId: input.cardId,
    nodeId: input.nodeId,
    trackId: input.trackId,
    category: input.category,
    title: input.title,
    frontHeading: input.frontHeading,
    frontBody: input.frontBody,
    frontFen: input.frontFen,
    frontOrientation: input.frontOrientation,
    backHeading: input.backHeading,
    backBody: input.backBody,
    backBullets: input.backBullets,
    backFen: input.backFen,
    due: empty.due.toISOString(),
    stability: empty.stability,
    difficulty: empty.difficulty,
    elapsedDays: empty.elapsed_days,
    scheduledDays: empty.scheduled_days,
    reps: empty.reps,
    lapses: empty.lapses,
    state: empty.state,
    updatedAt: now.toISOString(),
  };

  if (input.initialGrade) {
    return reviewFsrsCard(baseRecord, input.initialGrade, now);
  }
  await db.fsrs.put(baseRecord);
  return baseRecord;
}

export function filterDueCards(
  cards: FsrsRecord[],
  filter: FsrsFilter,
  dailyCap: number,
  vacationMode: boolean,
  now: Date = new Date(),
): { dueCards: FsrsRecord[]; totalDueBeforeCap: number; leechCount: number } {
  const leechCount = cards.filter((c) => c.lapses >= 3).length;
  if (vacationMode) {
    return { dueCards: [], totalDueBeforeCap: 0, leechCount };
  }

  const nowMs = now.getTime();
  const matching = cards.filter((card) => {
    const isDue = new Date(card.due).getTime() <= nowMs;
    if (!isDue) return false;
    if (filter === 'all') return true;
    if (filter === 'leech') return card.lapses >= 3;
    return card.category === filter;
  });

  matching.sort((a, b) => new Date(a.due).getTime() - new Date(b.due).getTime());

  return {
    dueCards: matching.slice(0, dailyCap),
    totalDueBeforeCap: matching.length,
    leechCount,
  };
}
