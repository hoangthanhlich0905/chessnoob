/**
 * Calendar date utilities locked strictly to the user's LOCAL timezone (e.g. UTC+7 in Vietnam).
 * NEVER uses toISOString().slice(0, 10) for day boundaries so 00:00-06:59 local time
 * never gets counted as yesterday.
 */

export function getLocalDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getYesterdayLocalKey(reference: Date = new Date()): string {
  const copy = new Date(reference.getFullYear(), reference.getMonth(), reference.getDate() - 1);
  return getLocalDateKey(copy);
}

export function daysBetweenLocalKeys(olderKey: string, newerKey: string): number {
  const [oy, om, od] = olderKey.split('-').map(Number);
  const [ny, nm, nd] = newerKey.split('-').map(Number);
  if (!oy || !om || !od || !ny || !nm || !nd) return 0;
  const olderUtc = Date.UTC(oy, om - 1, od);
  const newerUtc = Date.UTC(ny, nm - 1, nd);
  return Math.round((newerUtc - olderUtc) / 86_400_000);
}

export function computeNextStreak(
  currentStreak: number,
  bestStreak: number,
  lastStudyDateLocal: string | null,
  todayKey: string = getLocalDateKey(),
): { streakCount: number; bestStreak: number; lastStudyDateLocal: string } {
  if (lastStudyDateLocal === todayKey) {
    return {
      streakCount: Math.max(1, currentStreak),
      bestStreak: Math.max(bestStreak, Math.max(1, currentStreak)),
      lastStudyDateLocal: todayKey,
    };
  }
  const yesterdayKey = getYesterdayLocalKey();
  const nextStreak = lastStudyDateLocal === yesterdayKey ? currentStreak + 1 : 1;
  return {
    streakCount: nextStreak,
    bestStreak: Math.max(bestStreak, nextStreak),
    lastStudyDateLocal: todayKey,
  };
}

export function formatShortVietnameseDate(isoString: string): string {
  const d = new Date(isoString);
  if (Number.isNaN(d.getTime())) return isoString;
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();
  const hours = String(d.getHours()).padStart(2, '0');
  const mins = String(d.getMinutes()).padStart(2, '0');
  return `${day}/${month}/${year} lúc ${hours}:${mins}`;
}

export function daysSinceIso(isoString: string | null): number | null {
  if (!isoString) return null;
  const then = new Date(isoString);
  if (Number.isNaN(then.getTime())) return null;
  return Math.max(0, Math.floor((Date.now() - then.getTime()) / 86_400_000));
}
