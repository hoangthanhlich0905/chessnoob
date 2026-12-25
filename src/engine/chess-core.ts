import { Chess } from 'chess.js';
import type { Key } from '@lichess-org/chessground/types';
import type { PromotionPiece, Side, Square } from '@models/chess.types';

export const STARTING_FEN =
  'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

export function createChess(fen?: string): Chess {
  return fen ? new Chess(fen) : new Chess();
}

export function validateFenString(fen: string): { valid: boolean; error?: string } {
  try {
    new Chess(fen);
    return { valid: true };
  } catch (err) {
    return {
      valid: false,
      error: err instanceof Error ? err.message : 'FEN không hợp lệ',
    };
  }
}

export function getLegalDests(chess: Chess): Map<Key, Key[]> {
  const dests = new Map<Key, Key[]>();
  const moves = chess.moves({ verbose: true });
  for (const move of moves) {
    const from = move.from as Key;
    const to = move.to as Key;
    const list = dests.get(from) ?? [];
    if (!list.includes(to)) {
      list.push(to);
      dests.set(from, list);
    }
  }
  return dests;
}

export function getTurnSide(chess: Chess): Side {
  return chess.turn() === 'w' ? 'white' : 'black';
}

export function isPromotionMove(chess: Chess, from: Square, to: Square): boolean {
  const piece = chess.get(from);
  if (!piece || piece.type !== 'p') return false;
  const targetRank = to[1];
  if (piece.color === 'w' && targetRank === '8') {
    return chess
      .moves({ square: from, verbose: true })
      .some((m) => m.to === to && Boolean(m.promotion));
  }
  if (piece.color === 'b' && targetRank === '1') {
    return chess
      .moves({ square: from, verbose: true })
      .some((m) => m.to === to && Boolean(m.promotion));
  }
  return false;
}

export function tryMoveCoords(
  chess: Chess,
  from: Square,
  to: Square,
  promotion?: PromotionPiece,
) {
  try {
    return chess.move({ from, to, promotion });
  } catch {
    return null;
  }
}

export function tryMoveSan(chess: Chess, san: string) {
  try {
    return chess.move(san);
  } catch {
    return null;
  }
}
