import { ID_REDIRECT_MAP, resolveCurrentNodeId } from '@content/id-migrations';
import { CURRENT_SCHEMA_VERSION, db, ensureSettings } from './storage.db';

const SCHEMA_MARKER_KEY = 'chessnoob_last_schema_version';
const PRE_MIGRATION_SNAPSHOT_KEY = 'chessnoob_pre_migration_snapshot';

async function capturePreMigrationSnapshot(fromVersion: number): Promise<void> {
  try {
    const [settings, mastery, fsrs, mistakes, bypasses, exams] = await Promise.all([
      db.settings.get('singleton'),
      db.mastery.toArray(),
      db.fsrs.toArray(),
      db.mistakes.toArray(),
      db.bypasses.toArray(),
      db.exams.toArray(),
    ]);
    const snapshot = {
      capturedAt: new Date().toISOString(),
      fromVersion,
      toVersion: CURRENT_SCHEMA_VERSION,
      settings,
      mastery,
      fsrs,
      mistakes,
      bypasses,
      exams,
    };
    localStorage.setItem(PRE_MIGRATION_SNAPSHOT_KEY, JSON.stringify(snapshot));
  } catch {
    // Non-fatal if localStorage quota is tight
  }
}

/**
 * Runs on app boot:
 * 1. Captures a pre-migration "black box" snapshot whenever schemaVersion increments.
 * 2. Remaps any renamed/split node IDs via ID_REDIRECT_MAP without losing Mastery or FSRS cards.
 * 3. Cleans retired orphan FSRS cards safely.
 */
export async function runStartupMigrations(): Promise<void> {
  await ensureSettings();

  const recordedVersion = Number(localStorage.getItem(SCHEMA_MARKER_KEY) || '0');
  if (recordedVersion > 0 && recordedVersion < CURRENT_SCHEMA_VERSION) {
    await capturePreMigrationSnapshot(recordedVersion);
  }

  // Apply content ID redirects if any exist
  if (Object.keys(ID_REDIRECT_MAP).length > 0) {
    const allMastery = await db.mastery.toArray();
    for (const item of allMastery) {
      const targetId = resolveCurrentNodeId(item.nodeId);
      if (targetId && targetId !== item.nodeId) {
        const existingTarget = await db.mastery.get(targetId);
        if (!existingTarget || item.tier > existingTarget.tier) {
          await db.mastery.put({ ...item, nodeId: targetId });
        }
        await db.mastery.delete(item.nodeId);
      }
    }

    const allFsrs = await db.fsrs.toArray();
    for (const card of allFsrs) {
      const targetNodeId = resolveCurrentNodeId(card.nodeId);
      if (targetNodeId === null) {
        await db.fsrs.delete(card.cardId);
      } else if (targetNodeId !== card.nodeId) {
        await db.fsrs.put({ ...card, nodeId: targetNodeId });
      }
    }
  }

  try {
    localStorage.setItem(SCHEMA_MARKER_KEY, String(CURRENT_SCHEMA_VERSION));
  } catch {
    // Ignore storage quota errors
  }
}
