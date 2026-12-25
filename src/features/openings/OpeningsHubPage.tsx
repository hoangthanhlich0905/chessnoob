import { useMemo, useState } from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';
import { BLACK_OPENINGS, WHITE_OPENINGS } from '@content/openings/registry';
import { createChess, STARTING_FEN, tryMoveCoords } from '@engine/chess-core';
import { filterDueCards } from '@engine/fsrs.engine';
import type { ArrowShape, PromotionPiece, Side, Square } from '@models/chess.types';
import { useProgress } from '@shared/hooks/progress-context';
import { useSound } from '@shared/hooks/useSound';
import { ChessBoard } from '@shared/components/ChessBoard';
import { Badge, Button, Divider, ProgressBar } from '@shared/components/ui/UiKit';
import styles from './OpeningsHubPage.module.css';

const ITALIAN_PREVIEW_FEN = 'r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3';
const PROMO_TEST_FEN = '4k3/1P6/8/8/8/8/8/4K3 w - - 0 1';

export function OpeningsHubPage() {
  const { settings, mastery, fsrs } = useProgress();
  const { play } = useSound(settings.soundEnabled);
  const [side, setSide] = useState<Side>('white');

  // Interactive sandbox board so users can test Chessground touch/drag/promotion smoothly right in Phase 1
  const [sandboxFen, setSandboxFen] = useState(ITALIAN_PREVIEW_FEN);
  const [lastMove, setLastMove] = useState<[Square, Square] | undefined>(['f1', 'c4']);
  const [skeletonMode, setSkeletonMode] = useState(false);

  const openings = side === 'white' ? WHITE_OPENINGS : BLACK_OPENINGS;

  const wingStats = useMemo(() => {
    const wingMastery = mastery.filter((m) => m.side === side);
    const totalNodes = openings.reduce((s, o) => s + o.nodeCount, 0);
    const completed = wingMastery.filter((m) => m.tier >= 1).length;
    const pct = totalNodes > 0 ? Math.round((completed / totalNodes) * 100) : 0;
    const fsrsCategory = side === 'white' ? 'opening-white' : 'opening-black';
    const dueFsrs = filterDueCards(
      fsrs,
      fsrsCategory,
      settings.fsrsDailyCap,
      settings.vacationMode,
    ).dueCards.length;
    return { completed, totalNodes, pct, dueFsrs };
  }, [mastery, fsrs, openings, side, settings.fsrsDailyCap, settings.vacationMode]);

  const previewArrows: ArrowShape[] =
    sandboxFen === ITALIAN_PREVIEW_FEN
      ? [
          { from: 'c4', to: 'f7', brush: side === 'white' ? 'green' : 'red' },
          { from: 'f8', to: 'c5', brush: 'blue' },
          { from: 'g8', to: 'f6', brush: 'gold' },
        ]
      : [];

  const handleSandboxMove = (from: Square, to: Square, promotion?: PromotionPiece) => {
    const chess = createChess(sandboxFen);
    const result = tryMoveCoords(chess, from, to, promotion);
    if (!result) return;
    setSandboxFen(chess.fen());
    setLastMove([from, to]);
    if (chess.isCheck()) play('check');
    else if (result.captured) play('capture');
    else play('move');
  };

  return (
    <div className={styles.page}>
      <div>
        <h1>Kho Khai Cuộc</h1>
        <p className={styles.desc}>
          Tách đôi hoàn toàn tiến độ, bộ thẻ FSRS và bàn cờ định hướng riêng cho <strong>Bên Trắng</strong> và{' '}
          <strong>Bên Đen</strong>.
        </p>
      </div>

      {/* 2 Independent Wings Switcher */}
      <div className={styles.segmented} role="tablist" aria-label="Chọn cánh khai cuộc">
        <button
          type="button"
          role="tab"
          aria-selected={side === 'white'}
          className={`${styles.segBtn} ${side === 'white' ? styles.segBtnActive : ''}`}
          onClick={() => setSide('white')}
        >
          <span>♔</span>
          <span>Bên Trắng</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={side === 'black'}
          className={`${styles.segBtn} ${side === 'black' ? styles.segBtnActive : ''}`}
          onClick={() => setSide('black')}
        >
          <span>♚</span>
          <span>Bên Đen</span>
        </button>
      </div>

      <div className={styles.wingSummary}>
        {/* Left column: Wing progress & Opening Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <section className={styles.summaryCard}>
            <div className={styles.metaRow}>
              <h2>{side === 'white' ? 'Tiến độ cánh Quân Trắng' : 'Tiến độ cánh Quân Đen'}</h2>
              <Badge tone="accent">{wingStats.pct}%</Badge>
            </div>
            <ProgressBar value={wingStats.pct} />
            <p className={styles.desc}>
              Đã xong <strong className="mono">{wingStats.completed}/{wingStats.totalNodes}</strong> nút khai cuộc •{' '}
              <strong className="mono">{wingStats.dueFsrs}</strong> thẻ FSRS riêng bên{' '}
              {side === 'white' ? 'Trắng' : 'Đen'} đến hạn ôn.
            </p>
          </section>

          {openings.map((op) => (
            <article key={op.id} className={styles.summaryCard}>
              <div className={styles.metaRow}>
                <h3>{op.name}</h3>
                <span className="san-pill">{op.eco}</span>
                <Badge tone="gold">Lên sóng ở Phase 2</Badge>
              </div>
              <p className={styles.desc}>{op.tagline}</p>
              <Divider />
              <div className={styles.metaRow} style={{ justifyContent: 'space-between' }}>
                <span className={styles.desc}>
                  <strong>{op.unitCount} chương</strong> • <strong>{op.nodeCount} nút học & Strict Drill</strong>
                </span>
                <Badge tone="neutral">Learn + Drill 3 tầng + PGN</Badge>
              </div>
            </article>
          ))}
        </div>

        {/* Right column: Live Interactive Board Verification Sandbox */}
        <section className={styles.boardDemoCard}>
          <div className={styles.demoHeader}>
            <div>
              <h3>Thử bàn cờ tương tác ({side === 'white' ? 'Góc nhìn Trắng' : 'Góc nhìn Đen'})</h3>
              <p className={styles.desc}>Kéo-thả hoặc chạm 2 bước mượt trên cả điện thoại & PC.</p>
            </div>
          </div>

          <ChessBoard
            fen={sandboxFen}
            orientation={side}
            interactive
            skeletonMode={skeletonMode}
            lastMove={lastMove}
            arrows={previewArrows}
            onMove={handleSandboxMove}
          />

          <div className={styles.demoControls}>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => {
                setSandboxFen(ITALIAN_PREVIEW_FEN);
                setLastMove(['f1', 'c4']);
              }}
            >
              <RotateCcw size={14} /> Thế cờ Ý (3.Bc4)
            </Button>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => {
                setSandboxFen(STARTING_FEN);
                setLastMove(undefined);
              }}
            >
              Bàn cờ đầu ván
            </Button>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => {
                setSandboxFen(PROMO_TEST_FEN);
                setLastMove(undefined);
              }}
            >
              <Sparkles size={14} /> Thử phong cấp
            </Button>
            <Button
              size="sm"
              variant={skeletonMode ? 'primary' : 'ghost'}
              onClick={() => setSkeletonMode((v) => !v)}
            >
              {skeletonMode ? 'Đang bật Xương Tốt' : 'Chỉ hiện Xương Tốt'}
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}
