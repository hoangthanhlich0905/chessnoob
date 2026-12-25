import type { FsrsRecord, MistakeCause, MistakeLog, NodeMastery, RadarPoint } from '@models/progress.types';
import type { RadarAxis } from '@models/track.types';
import type { TrackTotalCounts } from './unlock.engine';

const AXIS_META: Array<{
  axis: RadarAxis;
  label: string;
  trackIds: string[];
  mistakeCauses: MistakeCause[];
}> = [
  {
    axis: 'opening-white',
    label: 'Khai cuộc Trắng',
    trackIds: ['opening:italian-white'],
    mistakeCauses: ['opening-white'],
  },
  {
    axis: 'opening-black',
    label: 'Khai cuộc Đen',
    trackIds: ['opening:anti-italian-black'],
    mistakeCauses: ['opening-black'],
  },
  {
    axis: 'safety',
    label: 'An toàn & Tâm thế',
    trackIds: ['mindset', 'mental-os'],
    mistakeCauses: ['blunder', 'time-tilt'],
  },
  {
    axis: 'tactics',
    label: 'Chiến thuật',
    trackIds: ['tactics'],
    mistakeCauses: ['tactics'],
  },
  {
    axis: 'pawns',
    label: 'Cấu trúc tốt',
    trackIds: ['pawn-structures'],
    mistakeCauses: ['strategy'],
  },
  {
    axis: 'strategy',
    label: 'Chiến lược',
    trackIds: ['positional', 'opening-principles', 'master-games'],
    mistakeCauses: ['strategy'],
  },
  {
    axis: 'calculation',
    label: 'Tính biến sâu',
    trackIds: ['calculation'],
    mistakeCauses: ['tactics', 'blunder'],
  },
  {
    axis: 'endgames',
    label: 'Tàn cuộc',
    trackIds: ['endgames'],
    mistakeCauses: ['endgame'],
  },
];

export function computeCompetencyRadar(
  mastery: NodeMastery[],
  fsrs: FsrsRecord[],
  mistakes: MistakeLog[],
  totals: TrackTotalCounts,
): RadarPoint[] {
  const recentCutoff = Date.now() - 14 * 86_400_000;
  const recentMistakes = mistakes.filter((m) => new Date(m.createdAt).getTime() >= recentCutoff);

  return AXIS_META.map(({ axis, label, trackIds, mistakeCauses }) => {
    const relevantMastery = mastery.filter((m) => trackIds.includes(m.trackId));
    const totalNodes = trackIds.reduce((sum, id) => sum + (totals[id] ?? 0), 0);

    let score = 0;
    if (totalNodes > 0 && relevantMastery.length > 0) {
      const completionScore = (relevantMastery.filter((m) => m.tier >= 1).length / totalNodes) * 65;
      const avgAccuracy =
        relevantMastery.reduce((sum, m) => sum + m.bestAccuracy, 0) / relevantMastery.length;
      const accuracyScore = (avgAccuracy / 100) * 25;
      const relevantFsrs = fsrs.filter((c) => trackIds.includes(c.trackId) && c.reps > 0);
      const retentionBonus = relevantFsrs.length > 0 ? Math.min(10, relevantFsrs.length * 2) : 0;
      score = Math.round(completionScore + accuracyScore + retentionBonus);
    }

    const penaltyCount = recentMistakes.filter((m) => mistakeCauses.includes(m.cause)).length;
    const adjusted = Math.max(0, Math.min(100, score - penaltyCount * 4));

    return { axis, label, score: adjusted };
  });
}

export function getTopWeeklyWeaknesses(
  mistakes: MistakeLog[],
): Array<{ cause: MistakeCause; count: number; label: string; suggestedTrackId: string }> {
  const cutoff = Date.now() - 7 * 86_400_000;
  const counts = new Map<MistakeCause, number>();
  for (const m of mistakes) {
    if (new Date(m.createdAt).getTime() >= cutoff) {
      counts.set(m.cause, (counts.get(m.cause) ?? 0) + 1);
    }
  }

  const meta: Record<MistakeCause, { label: string; suggestedTrackId: string }> = {
    blunder: { label: 'Biếu quân / Mất tập trung', suggestedTrackId: 'mental-os' },
    tactics: { label: 'Dính đòn chiến thuật', suggestedTrackId: 'tactics' },
    'opening-white': { label: 'Thua khai cuộc (Trắng)', suggestedTrackId: 'openings' },
    'opening-black': { label: 'Thua khai cuộc (Đen)', suggestedTrackId: 'openings' },
    strategy: { label: 'Bí kế hoạch trung cuộc', suggestedTrackId: 'pawn-structures' },
    endgame: { label: 'Sảy chân tàn cuộc', suggestedTrackId: 'endgames' },
    'time-tilt': { label: 'Cháy giờ / Tâm lý Tilt', suggestedTrackId: 'mindset' },
  };

  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 2)
    .map(([cause, count]) => ({
      cause,
      count,
      label: meta[cause].label,
      suggestedTrackId: meta[cause].suggestedTrackId,
    }));
}
