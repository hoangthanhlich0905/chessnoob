import { Chess } from 'chess.js';
import { TRACK_REGISTRY, TRACK_TOTAL_NODE_COUNTS } from '../src/content/tracks/registry.ts';
import { BLACK_OPENINGS, WHITE_OPENINGS } from '../src/content/openings/registry.ts';
import { BYPASS_EXAMS, UNLOCK_RULES } from '../src/content/unlock-rules.ts';
import type { ExerciseItem } from '../src/types/exercise.types.ts';
import type { OpeningPack } from '../src/types/opening.types.ts';

const errors: string[] = [];
const seenIds = new Set<string>();

function checkUniqueId(id: string, context: string) {
  if (!id || id.trim().length === 0) {
    errors.push(`[ID TRỐNG] ${context}`);
    return;
  }
  if (seenIds.has(id)) {
    errors.push(`[TRÙNG ID] "${id}" tại ${context}`);
  } else {
    seenIds.add(id);
  }
}

function assertValidFen(fen: string, context: string): Chess | null {
  try {
    return new Chess(fen);
  } catch (err) {
    errors.push(
      `[FEN LỖI] ${context}: "${fen}" — ${err instanceof Error ? err.message : String(err)}`,
    );
    return null;
  }
}

function verifyExercise(ex: ExerciseItem, context: string) {
  checkUniqueId(ex.id, context);

  if (ex.type === 'board-quiz') {
    if (ex.fen) assertValidFen(ex.fen, `${context} (${ex.id})`);
    if (!ex.options.some((o) => o.isCorrect)) {
      errors.push(`[QUIZ THIẾU ĐÁP ÁN ĐÚNG] ${context} (${ex.id})`);
    }
  } else if (ex.type === 'flashcard') {
    if (ex.front.fen) assertValidFen(ex.front.fen, `${context} (${ex.id} front)`);
    if (ex.back.fen) assertValidFen(ex.back.fen, `${context} (${ex.id} back)`);
  } else if (ex.type === 'board-spotter') {
    assertValidFen(ex.fen, `${context} (${ex.id})`);
  } else if (ex.type === 'blunder-timer') {
    const c = assertValidFen(ex.fen, `${context} (${ex.id})`);
    if (c) {
      try {
        c.move(ex.candidateSan);
        if (ex.refutationSan) c.move(ex.refutationSan);
      } catch {
        errors.push(`[BLUNDER SAN LỖI] ${context} (${ex.id}): ${ex.candidateSan}`);
      }
    }
  } else if (ex.type === 'capture-math' || ex.type === 'live-stockfish') {
    assertValidFen(ex.fen, `${context} (${ex.id})`);
  } else if (ex.type === 'tactical-puzzle') {
    const c = assertValidFen(ex.fen, `${context} (${ex.id})`);
    if (c) {
      for (const san of ex.solutionLine) {
        try {
          c.move(san);
        } catch {
          errors.push(`[PUZZLE SAN LỖI] ${context} (${ex.id}): "${san}"`);
          break;
        }
      }
    }
  } else if (ex.type === 'blind-calc') {
    const c = assertValidFen(ex.fen, `${context} (${ex.id})`);
    if (c) {
      for (const san of ex.replayLine) {
        try {
          c.move(san);
        } catch {
          errors.push(`[BLIND-CALC SAN LỖI] ${context} (${ex.id}): "${san}"`);
          break;
        }
      }
    }
  } else if (ex.type === 'guess-move') {
    const c = new Chess();
    try {
      c.loadPgn(ex.pgn);
    } catch {
      errors.push(`[GUESS-MOVE PGN LỖI] ${context} (${ex.id})`);
    }
  }
}

function verifyOpeningPack(pack: OpeningPack) {
  checkUniqueId(`opening-pack:${pack.id}`, `OpeningPack ${pack.id}`);
  for (const unit of pack.units) {
    checkUniqueId(unit.id, `OpeningUnit ${pack.id}`);
    for (const v of unit.variations) {
      checkUniqueId(v.id, `OpeningVariation ${pack.id}/${unit.id}`);
      const c = v.startFen ? assertValidFen(v.startFen, v.id) : new Chess();
      if (!c) continue;

      for (let i = 0; i < v.moves.length; i++) {
        const step = v.moves[i];
        const fenBefore = c.fen();

        // Check acceptableAlternatives at this exact position
        for (const alt of step.acceptableAlternatives ?? []) {
          const altChess = new Chess(fenBefore);
          try {
            altChess.move(alt.san);
          } catch {
            errors.push(`[ALT SAN LỖI] ${v.id} bước ${i + 1}: "${alt.san}"`);
          }
        }

        // Check commonMistakes & refutationLine at this exact position
        for (const m of step.commonMistakes ?? []) {
          const mChess = new Chess(fenBefore);
          try {
            mChess.move(m.wrongSan);
            for (const refSan of m.refutationLine) {
              mChess.move(refSan);
            }
          } catch {
            errors.push(
              `[MISTAKE/REFUTATION LỖI] ${v.id} bước ${i + 1}: wrongSan="${m.wrongSan}", refutation=${JSON.stringify(m.refutationLine)}`,
            );
          }
        }

        // Advance main line
        try {
          c.move(step.san);
        } catch {
          errors.push(`[MAIN LINE SAN LỖI] ${v.id} bước ${i + 1}: "${step.san}"`);
          break;
        }
      }
    }
  }
}

async function main() {
  const knownTrackIds = new Set(TRACK_REGISTRY.map((t) => t.id));
  let verifiedExercises = 0;
  let verifiedTracks = 0;
  let verifiedOpenings = 0;

  // 1. Verify all ready Tracks
  for (const entry of TRACK_REGISTRY) {
    checkUniqueId(`track:${entry.id}`, 'TRACK_REGISTRY');
    if (entry.status === 'ready' && entry.load) {
      const mod = await entry.load();
      const track = mod.default;
      verifiedTracks++;
      let lessonCount = 0;
      for (const unit of track.units) {
        checkUniqueId(unit.id, `Track ${track.id}`);
        for (const lesson of unit.lessons) {
          lessonCount++;
          checkUniqueId(lesson.id, `Track ${track.id}/${unit.id}`);
          for (const ex of lesson.exercises) {
            verifiedExercises++;
            verifyExercise(ex, `${track.id}/${unit.id}/${lesson.id}`);
          }
        }
      }
      if (TRACK_TOTAL_NODE_COUNTS[entry.id] !== lessonCount) {
        errors.push(
          `[LỆCH SỐ BÀI] TRACK_TOTAL_NODE_COUNTS["${entry.id}"]=${TRACK_TOTAL_NODE_COUNTS[entry.id]} nhưng thực tế có ${lessonCount} bài.`,
        );
      }
    }
  }

  // 2. Verify all ready Opening Packs (White & Black)
  for (const op of [...WHITE_OPENINGS, ...BLACK_OPENINGS]) {
    checkUniqueId(`opening-entry:${op.id}`, 'OPENING_REGISTRY');
    if (op.status === 'ready' && op.load) {
      const mod = await op.load();
      verifiedOpenings++;
      verifyOpeningPack(mod.default);
    }
  }

  // 3. Verify Unlock Rules integrity
  for (const [targetId, rule] of Object.entries(UNLOCK_RULES)) {
    if (!knownTrackIds.has(targetId)) {
      errors.push(`[UNLOCK RULE LỖI] targetId "${targetId}" không tồn tại trong TRACK_REGISTRY`);
    }
    for (const clause of rule.allOf) {
      if (!knownTrackIds.has(clause.trackId)) {
        errors.push(
          `[UNLOCK CLAUSE LỖI] "${targetId}" trỏ tới trackId không tồn tại: "${clause.trackId}"`,
        );
      }
    }
  }

  // 4. Verify Bypass Exams
  for (const exam of Object.values(BYPASS_EXAMS)) {
    checkUniqueId(`bypass:${exam.id}`, 'BYPASS_EXAMS');
    for (const q of exam.questions) {
      verifiedExercises++;
      verifyExercise(q, `BypassExam ${exam.id}`);
    }
  }

  if (errors.length > 0) {
    console.error(`\n❌ VERIFY THẤT BẠI (${errors.length} lỗi):\n`);
    for (const e of errors) console.error('  -', e);
    process.exit(1);
  }

  console.log(
    `✅ ChessNoob Verify XANH 100% — Đã kiểm định ${verifiedTracks} học phần, ${verifiedOpenings} gói khai cuộc, ${verifiedExercises} bài tập/thế cờ & toàn bộ cây mở khóa (0 lỗi).`,
  );
}

void main();
