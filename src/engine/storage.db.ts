import Dexie, { type EntityTable } from 'dexie';
import type {
  BypassRecord,
  ExamAttempt,
  FsrsRecord,
  MistakeLog,
  NodeMastery,
  UserSettings,
} from '@models/progress.types';

export const CURRENT_SCHEMA_VERSION = 1;
const SETTINGS_MIRROR_KEY = 'chessnoob_settings_mirror_v1';

export function createDefaultSettings(): UserSettings {
  const now = new Date().toISOString();
  return {
    id: 'singleton',
    theme: 'light',
    boardTheme: 'sage',
    soundEnabled: true,
    freeRoam: false,
    fsrsDailyCap: 25,
    vacationMode: false,
    openingDepth: 10,
    streakCount: 0,
    bestStreak: 0,
    lastStudyDateLocal: null,
    totalXp: 0,
    lastBackupAt: null,
    stockfishCached: false,
    examConfig: {
      dailyLimit: 1,
      length: 15,
      gradingMode: 'exam',
      filter: 'adaptive',
      earlyUnlock: false,
    },
    updatedAt: now,
  };
}

class ChessNoobDB extends Dexie {
  settings!: EntityTable<UserSettings, 'id'>;
  mastery!: EntityTable<NodeMastery, 'nodeId'>;
  fsrs!: EntityTable<FsrsRecord, 'cardId'>;
  mistakes!: EntityTable<MistakeLog, 'id'>;
  bypasses!: EntityTable<BypassRecord, 'targetId'>;
  exams!: EntityTable<ExamAttempt, 'id'>;

  constructor() {
    super('chessnoob_db');

    this.version(1).stores({
      settings: 'id',
      mastery: 'nodeId, trackId, unitId, side, tier',
      fsrs: 'cardId, nodeId, trackId, category, due, lapses',
      mistakes: 'id, dateLocal, cause, createdAt',
      bypasses: 'targetId',
      exams: 'id, dateLocal, scope, completedAt',
    });
  }
}

export const db = new ChessNoobDB();

export async function requestPersistentStorage(): Promise<boolean> {
  try {
    if (typeof navigator !== 'undefined' && navigator.storage?.persist) {
      return await navigator.storage.persist();
    }
  } catch {
    // Ignore unsupported environments
  }
  return false;
}

export function mirrorSettingsToLocalStorage(settings: UserSettings): void {
  try {
    localStorage.setItem(SETTINGS_MIRROR_KEY, JSON.stringify(settings));
  } catch {
    // Ignore private browsing quota errors
  }
}

export function readMirroredSettings(): Partial<UserSettings> | null {
  try {
    const raw = localStorage.getItem(SETTINGS_MIRROR_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as Partial<UserSettings>;
  } catch {
    return null;
  }
}

export async function ensureSettings(): Promise<UserSettings> {
  const existing = await db.settings.get('singleton');
  if (existing) {
    const merged: UserSettings = {
      ...createDefaultSettings(),
      ...existing,
      examConfig: {
        ...createDefaultSettings().examConfig,
        ...(existing.examConfig ?? {}),
      },
    };
    mirrorSettingsToLocalStorage(merged);
    return merged;
  }

  const mirror = readMirroredSettings();
  const initial: UserSettings = {
    ...createDefaultSettings(),
    ...(mirror ?? {}),
    id: 'singleton',
    examConfig: {
      ...createDefaultSettings().examConfig,
      ...(mirror?.examConfig ?? {}),
    },
  };
  await db.settings.put(initial);
  mirrorSettingsToLocalStorage(initial);
  return initial;
}

export async function updateSettings(patch: Partial<UserSettings>): Promise<UserSettings> {
  const current = await ensureSettings();
  const next: UserSettings = {
    ...current,
    ...patch,
    id: 'singleton',
    examConfig: patch.examConfig
      ? { ...current.examConfig, ...patch.examConfig }
      : current.examConfig,
    updatedAt: new Date().toISOString(),
  };
  await db.settings.put(next);
  mirrorSettingsToLocalStorage(next);
  return next;
}
