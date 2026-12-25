import { useEffect, useRef, useState } from 'react';
import { Chessground } from '@lichess-org/chessground';
import type { Api } from '@lichess-org/chessground/api';
import type { Config } from '@lichess-org/chessground/config';
import type { DrawShape } from '@lichess-org/chessground/draw';
import type { Key } from '@lichess-org/chessground/types';
import { Lock } from 'lucide-react';
import type { ArrowShape, PromotionPiece, Side, Square, SquareMark } from '@models/chess.types';
import { createChess, getLegalDests, getTurnSide, isPromotionMove, STARTING_FEN } from '@engine/chess-core';
import { PromotionPicker } from './PromotionPicker';
import styles from './ChessBoard.module.css';

export interface ChessBoardProps {
  fen?: string;
  orientation?: Side;
  interactive?: boolean;
  lockedLabel?: string;
  skeletonMode?: boolean;
  coordinates?: boolean;
  lastMove?: [Square, Square];
  arrows?: ArrowShape[];
  highlights?: SquareMark[];
  shakeSignal?: number;
  onMove?: (from: Square, to: Square, promotion?: PromotionPiece) => void;
  onSelectSquare?: (square: Square) => void;
}

const BRUSH_MAP = {
  green: 'green',
  red: 'red',
  gold: 'yellow',
  blue: 'blue',
} as const;

function buildAutoShapes(arrows?: ArrowShape[], highlights?: SquareMark[]): DrawShape[] {
  const shapes: DrawShape[] = [];
  if (arrows) {
    for (const a of arrows) {
      shapes.push({
        orig: a.from as Key,
        dest: a.to as Key,
        brush: BRUSH_MAP[a.brush ?? 'green'],
      });
    }
  }
  if (highlights) {
    for (const h of highlights) {
      shapes.push({
        orig: h.square as Key,
        brush: BRUSH_MAP[h.brush ?? 'gold'],
      });
    }
  }
  return shapes;
}

export function ChessBoard({
  fen = STARTING_FEN,
  orientation = 'white',
  interactive = false,
  lockedLabel,
  skeletonMode = false,
  coordinates = true,
  lastMove,
  arrows,
  highlights,
  shakeSignal = 0,
  onMove,
  onSelectSquare,
}: ChessBoardProps) {
  const shellRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const apiRef = useRef<Api | null>(null);
  const onMoveRef = useRef(onMove);
  const onSelectRef = useRef(onSelectSquare);
  const fenRef = useRef(fen);

  const [pendingPromo, setPendingPromo] = useState<{
    from: Square;
    to: Square;
    side: Side;
  } | null>(null);

  useEffect(() => {
    onMoveRef.current = onMove;
    onSelectRef.current = onSelectSquare;
    fenRef.current = fen;
  }, [onMove, onSelectSquare, fen]);

  useEffect(() => {
    const el = shellRef.current;
    if (!shakeSignal || !el) return;
    el.classList.remove(styles.shake);
    void el.offsetWidth;
    el.classList.add(styles.shake);
    const t = window.setTimeout(() => el.classList.remove(styles.shake), 220);
    return () => window.clearTimeout(t);
  }, [shakeSignal]);

  // Mount chessground once with static brushes/animations
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const api = Chessground(el, {
      animation: { enabled: true, duration: 180 },
      drawable: {
        enabled: true,
        visible: true,
        brushes: {
          green: { key: 'green', color: '#2C7A57', opacity: 0.78, lineWidth: 9 },
          red: { key: 'red', color: '#C94444', opacity: 0.8, lineWidth: 9 },
          yellow: { key: 'yellow', color: '#C6841D', opacity: 0.82, lineWidth: 9 },
          blue: { key: 'blue', color: '#3B72B2', opacity: 0.72, lineWidth: 9 },
        },
      },
      events: {
        select: (key) => {
          onSelectRef.current?.(key as Square);
        },
      },
    });
    apiRef.current = api;

    return () => {
      api.destroy();
      apiRef.current = null;
    };
  }, []);

  // Sync dynamic board props into chessground
  useEffect(() => {
    const api = apiRef.current;
    if (!api) return;

    const chess = createChess(fen);
    const turnSide = getTurnSide(chess);
    const dests = interactive ? getLegalDests(chess) : new Map<Key, Key[]>();

    const config: Config = {
      fen,
      orientation,
      coordinates,
      turnColor: turnSide,
      check: chess.isCheck(),
      lastMove: lastMove ? [lastMove[0] as Key, lastMove[1] as Key] : undefined,
      viewOnly: !interactive && !onSelectSquare,
      draggable: { enabled: interactive, showGhost: true },
      selectable: { enabled: interactive || Boolean(onSelectSquare) },
      movable: {
        free: false,
        color: interactive ? turnSide : undefined,
        dests,
        showDests: interactive,
        events: {
          after: (orig, dest) => {
            const fromSq = orig as Square;
            const toSq = dest as Square;
            const liveChess = createChess(fenRef.current);
            if (isPromotionMove(liveChess, fromSq, toSq)) {
              setPendingPromo({
                from: fromSq,
                to: toSq,
                side: getTurnSide(liveChess),
              });
              return;
            }
            onMoveRef.current?.(fromSq, toSq);
          },
        },
      },
      drawable: {
        autoShapes: buildAutoShapes(arrows, highlights),
      },
    };

    api.set(config);
  }, [fen, orientation, interactive, coordinates, lastMove, arrows, highlights, onSelectSquare]);

  const handlePromotionSelect = (piece: PromotionPiece) => {
    if (!pendingPromo) return;
    const { from, to } = pendingPromo;
    setPendingPromo(null);
    onMoveRef.current?.(from, to, piece);
  };

  const handlePromotionCancel = () => {
    setPendingPromo(null);
    apiRef.current?.set({ fen });
  };

  return (
    <div
      ref={shellRef}
      className={`${styles.boardShell} ${skeletonMode ? 'cn-skeleton-mode' : ''}`}
    >
      {lockedLabel && (
        <div className={styles.lockedBadge}>
          <Lock size={13} strokeWidth={2} />
          <span>{lockedLabel}</span>
        </div>
      )}

      <div ref={containerRef} className={styles.boardStage} />

      {pendingPromo && (
        <PromotionPicker
          side={pendingPromo.side}
          orientation={orientation}
          targetSquare={pendingPromo.to}
          onSelect={handlePromotionSelect}
          onCancel={handlePromotionCancel}
        />
      )}
    </div>
  );
}
