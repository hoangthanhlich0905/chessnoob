import { strFromU8, strToU8, unzlibSync, zlibSync } from 'fflate';
import type { BackupPayload, FsrsRecord, NodeMastery } from '@models/progress.types';
import { getLocalDateKey } from './date.utils';
import {
  CURRENT_SCHEMA_VERSION,
  createDefaultSettings,
  db,
  ensureSettings,
  mirrorSettingsToLocalStorage,
  updateSettings,
} from './storage.db';

const ROLLBACK_SNAPSHOT_KEY = 'chessnoob_import_rollback_v1';
export const SYNC_CODE_MAX_CHARS = 3500;
const SYNC_CODE_PREFIX = 'CN1:';

function computeFnv1aChecksum(input: string): string {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, '0');
}

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlToBytes(str: string): Uint8Array {
  const padded = str.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((str.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

export async function createBackupPayload(mode: 'full' | 'compact' = 'full'): Promise<BackupPayload> {
  const [settings, mastery, fsrs, mistakes, bypasses, exams] = await Promise.all([
    ensureSettings(),
    db.mastery.toArray(),
    db.fsrs.toArray(),
    db.mistakes.toArray(),
    db.bypasses.toArray(),
    db.exams.toArray(),
  ]);

  const data: BackupPayload['data'] = {
    settings,
    mastery,
    fsrs,
    mistakes: mode === 'compact' ? mistakes.slice(-60) : mistakes,
    bypasses,
    exams: mode === 'compact' ? exams.slice(-15) : exams,
  };

  const dataStr = JSON.stringify(data);
  return {
    app: 'chessnoob',
    schemaVersion: CURRENT_SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
    checksum: computeFnv1aChecksum(dataStr),
    mode,
    data,
  };
}

export async function exportBackupJsonFile(): Promise<{
  filename: string;
  sharedViaNative: boolean;
}> {
  const payload = await createBackupPayload('full');
  const jsonText = JSON.stringify(payload, null, 2);
  const filename = `chessnoob-backup-${getLocalDateKey()}.json`;
  const blob = new Blob([jsonText], { type: 'application/json' });
  const file = new File([blob], filename, { type: 'application/json' });

  let sharedViaNative = false;
  try {
    if (
      typeof navigator !== 'undefined' &&
      typeof navigator.share === 'function' &&
      typeof navigator.canShare === 'function' &&
      navigator.canShare({ files: [file] })
    ) {
      await navigator.share({
        title: 'ChessNoob — File Sao Lưu Tiến Độ',
        text: 'File sao lưu tiến độ học cờ vua ChessNoob. Nhập vào tab Hồ sơ -> Sao lưu & Chuyển máy.',
        files: [file],
      });
      sharedViaNative = true;
    }
  } catch (err) {
    // If the user cancelled share sheet, don't force a duplicate download
    if (err instanceof Error && err.name === 'AbortError') {
      return { filename, sharedViaNative: false };
    }
  }

  if (!sharedViaNative) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  await updateSettings({ lastBackupAt: payload.exportedAt });
  return { filename, sharedViaNative };
}

export async function generateCompactSyncCode(): Promise<{
  code: string;
  charLength: number;
  exceedsSafeLimit: boolean;
}> {
  const payload = await createBackupPayload('compact');
  const compressed = zlibSync(strToU8(JSON.stringify(payload)), { level: 9 });
  const code = SYNC_CODE_PREFIX + bytesToBase64Url(compressed);
  await updateSettings({ lastBackupAt: payload.exportedAt });
  return {
    code,
    charLength: code.length,
    exceedsSafeLimit: code.length > SYNC_CODE_MAX_CHARS,
  };
}

export interface ParsedBackupPreview {
  payload: BackupPayload;
  exportedAt: string;
  schemaVersion: number;
  streakCount: number;
  totalXp: number;
  masteryCount: number;
  fsrsCount: number;
  mistakeCount: number;
  examCount: number;
}

export function parseAndValidateBackup(rawInput: string): ParsedBackupPreview {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    throw new Error('Nội dung sao lưu đang trống.');
  }

  let jsonText = trimmed;
  if (trimmed.startsWith(SYNC_CODE_PREFIX)) {
    try {
      const encoded = trimmed.slice(SYNC_CODE_PREFIX.length).replace(/\s+/g, '');
      const bytes = base64UrlToBytes(encoded);
      jsonText = strFromU8(unzlibSync(bytes));
    } catch {
      throw new Error(
        'Mã sao lưu bị lỗi hoặc đã bị Zalo/tin nhắn cắt mất một phần. Hãy dùng cách Xuất/Nhập file .json nhé!',
      );
    }
  }

  let parsed: BackupPayload;
  try {
    parsed = JSON.parse(jsonText) as BackupPayload;
  } catch {
    throw new Error('File không đúng định dạng JSON của ChessNoob.');
  }

  if (parsed.app !== 'chessnoob' || !parsed.data || typeof parsed.schemaVersion !== 'number') {
    throw new Error('Đây không phải là file sao lưu hợp lệ của ChessNoob.');
  }

  const expectedChecksum = computeFnv1aChecksum(JSON.stringify(parsed.data));
  if (parsed.checksum && parsed.checksum !== expectedChecksum) {
    throw new Error('Dữ liệu sao lưu không khớp mã kiểm tra toàn vẹn (checksum).');
  }

  // Normalize settings with current defaults so older schema versions upgrade cleanly
  const normalizedSettings = {
    ...createDefaultSettings(),
    ...(parsed.data.settings ?? {}),
    id: 'singleton' as const,
    examConfig: {
      ...createDefaultSettings().examConfig,
      ...(parsed.data.settings?.examConfig ?? {}),
    },
  };

  const normalized: BackupPayload = {
    ...parsed,
    data: {
      settings: normalizedSettings,
      mastery: Array.isArray(parsed.data.mastery) ? parsed.data.mastery : [],
      fsrs: Array.isArray(parsed.data.fsrs) ? parsed.data.fsrs : [],
      mistakes: Array.isArray(parsed.data.mistakes) ? parsed.data.mistakes : [],
      bypasses: Array.isArray(parsed.data.bypasses) ? parsed.data.bypasses : [],
      exams: Array.isArray(parsed.data.exams) ? parsed.data.exams : [],
    },
  };

  return {
    payload: normalized,
    exportedAt: normalized.exportedAt,
    schemaVersion: normalized.schemaVersion,
    streakCount: normalizedSettings.streakCount,
    totalXp: normalizedSettings.totalXp,
    masteryCount: normalized.data.mastery.length,
    fsrsCount: normalized.data.fsrs.length,
    mistakeCount: normalized.data.mistakes.length,
    examCount: normalized.data.exams.length,
  };
}

export function hasRollbackSnapshot(): boolean {
  try {
    return Boolean(localStorage.getItem(ROLLBACK_SNAPSHOT_KEY));
  } catch {
    return false;
  }
}

async function saveRollbackSnapshot(): Promise<void> {
  try {
    const current = await createBackupPayload('full');
    localStorage.setItem(ROLLBACK_SNAPSHOT_KEY, JSON.stringify(current));
  } catch {
    // Non-fatal if storage is full
  }
}

export async function applyBackupImport(
  payload: BackupPayload,
  strategy: 'overwrite' | 'smart-merge',
): Promise<void> {
  await saveRollbackSnapshot();

  if (strategy === 'overwrite') {
    await db.transaction(
      'rw',
      [db.settings, db.mastery, db.fsrs, db.mistakes, db.bypasses, db.exams],
      async () => {
        await Promise.all([
          db.mastery.clear(),
          db.fsrs.clear(),
          db.mistakes.clear(),
          db.bypasses.clear(),
          db.exams.clear(),
        ]);
        await db.settings.put(payload.data.settings);
        if (payload.data.mastery.length) await db.mastery.bulkPut(payload.data.mastery);
        if (payload.data.fsrs.length) await db.fsrs.bulkPut(payload.data.fsrs);
        if (payload.data.mistakes.length) await db.mistakes.bulkPut(payload.data.mistakes);
        if (payload.data.bypasses.length) await db.bypasses.bulkPut(payload.data.bypasses);
        if (payload.data.exams.length) await db.exams.bulkPut(payload.data.exams);
      },
    );
    mirrorSettingsToLocalStorage(payload.data.settings);
    return;
  }

  // Deterministic Smart Merge:
  // - Mastery: keep max(tier) and max(bestAccuracy)
  // - FSRS: keep whichever card has the newer lastReviewAt / updatedAt
  // - Mistakes / Exams / Bypasses: union deduplicated by primary key (id/targetId)
  // - Settings: keep max streak, max bestStreak, max XP, keep current device UI preferences
  const [localSettings, localMastery, localFsrs] = await Promise.all([
    ensureSettings(),
    db.mastery.toArray(),
    db.fsrs.toArray(),
  ]);

  const masteryMap = new Map<string, NodeMastery>();
  for (const m of localMastery) masteryMap.set(m.nodeId, m);
  for (const inc of payload.data.mastery) {
    const cur = masteryMap.get(inc.nodeId);
    if (!cur) {
      masteryMap.set(inc.nodeId, inc);
    } else {
      masteryMap.set(inc.nodeId, {
        ...cur,
        tier: Math.max(cur.tier, inc.tier) as NodeMastery['tier'],
        bestAccuracy: Math.max(cur.bestAccuracy, inc.bestAccuracy),
        attempts: Math.max(cur.attempts, inc.attempts),
        xpEarned: Math.max(cur.xpEarned, inc.xpEarned),
        updatedAt: cur.updatedAt >= inc.updatedAt ? cur.updatedAt : inc.updatedAt,
      });
    }
  }

  const fsrsMap = new Map<string, FsrsRecord>();
  for (const c of localFsrs) fsrsMap.set(c.cardId, c);
  for (const inc of payload.data.fsrs) {
    const cur = fsrsMap.get(inc.cardId);
    if (!cur) {
      fsrsMap.set(inc.cardId, inc);
    } else {
      const curTs = cur.lastReviewAt ?? cur.updatedAt;
      const incTs = inc.lastReviewAt ?? inc.updatedAt;
      if (incTs > curTs) {
        fsrsMap.set(inc.cardId, inc);
      }
    }
  }

  const mergedSettings = {
    ...localSettings,
    streakCount: Math.max(localSettings.streakCount, payload.data.settings.streakCount),
    bestStreak: Math.max(localSettings.bestStreak, payload.data.settings.bestStreak),
    totalXp: Math.max(localSettings.totalXp, payload.data.settings.totalXp),
    lastStudyDateLocal:
      (localSettings.lastStudyDateLocal ?? '') >= (payload.data.settings.lastStudyDateLocal ?? '')
        ? localSettings.lastStudyDateLocal
        : payload.data.settings.lastStudyDateLocal,
    updatedAt: new Date().toISOString(),
  };

  await db.transaction(
    'rw',
    [db.settings, db.mastery, db.fsrs, db.mistakes, db.bypasses, db.exams],
    async () => {
      await db.settings.put(mergedSettings);
      await db.mastery.bulkPut(Array.from(masteryMap.values()));
      await db.fsrs.bulkPut(Array.from(fsrsMap.values()));
      if (payload.data.mistakes.length) await db.mistakes.bulkPut(payload.data.mistakes);
      if (payload.data.bypasses.length) await db.bypasses.bulkPut(payload.data.bypasses);
      if (payload.data.exams.length) await db.exams.bulkPut(payload.data.exams);
    },
  );
  mirrorSettingsToLocalStorage(mergedSettings);
}

export async function restoreRollbackSnapshot(): Promise<boolean> {
  try {
    const raw = localStorage.getItem(ROLLBACK_SNAPSHOT_KEY);
    if (!raw) return false;
    const preview = parseAndValidateBackup(raw);
    await db.transaction(
      'rw',
      [db.settings, db.mastery, db.fsrs, db.mistakes, db.bypasses, db.exams],
      async () => {
        await Promise.all([
          db.mastery.clear(),
          db.fsrs.clear(),
          db.mistakes.clear(),
          db.bypasses.clear(),
          db.exams.clear(),
        ]);
        await db.settings.put(preview.payload.data.settings);
        if (preview.payload.data.mastery.length)
          await db.mastery.bulkPut(preview.payload.data.mastery);
        if (preview.payload.data.fsrs.length) await db.fsrs.bulkPut(preview.payload.data.fsrs);
        if (preview.payload.data.mistakes.length)
          await db.mistakes.bulkPut(preview.payload.data.mistakes);
        if (preview.payload.data.bypasses.length)
          await db.bypasses.bulkPut(preview.payload.data.bypasses);
        if (preview.payload.data.exams.length) await db.exams.bulkPut(preview.payload.data.exams);
      },
    );
    mirrorSettingsToLocalStorage(preview.payload.data.settings);
    localStorage.removeItem(ROLLBACK_SNAPSHOT_KEY);
    return true;
  } catch {
    return false;
  }
}
