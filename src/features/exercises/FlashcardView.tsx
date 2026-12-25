import { useState } from 'react';
import { RotateCw } from 'lucide-react';
import type { ExerciseItem } from '@models/exercise.types';
import { upsertFsrsCardFromFlashcard, type FsrsGrade } from '@engine/fsrs.engine';
import { ChessBoard } from '@shared/components/ChessBoard';
import { Badge, Button, Divider } from '@shared/components/ui/UiKit';
import styles from './Exercises.module.css';

type FlashcardItem = Extract<ExerciseItem, { type: 'flashcard' }>;

interface FlashcardViewProps {
  item: FlashcardItem;
  onResult: (correct: boolean) => void;
  onSound?: (kind: 'correct' | 'wrong') => void;
}

export function FlashcardView({ item, onResult, onSound }: FlashcardViewProps) {
  const [flipped, setFlipped] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleRate = async (grade: FsrsGrade) => {
    if (saving) return;
    setSaving(true);
    try {
      await upsertFsrsCardFromFlashcard({
        cardId: item.id,
        nodeId: item.origin.lessonId,
        trackId: item.origin.trackId,
        category: item.category,
        title: item.origin.conceptLabel,
        frontHeading: item.front.heading,
        frontBody: item.front.body,
        frontFen: item.front.fen,
        frontOrientation: item.front.orientation,
        backHeading: item.back.heading,
        backBody: item.back.body,
        backBullets: item.back.bullets,
        backFen: item.back.fen,
        initialGrade: grade,
      });
      onSound?.(grade === 'again' ? 'wrong' : 'correct');
      onResult(grade !== 'again');
    } finally {
      setSaving(false);
    }
  };

  const activeFace = flipped ? item.back : item.front;
  const boardFen = activeFace.fen ?? item.front.fen;

  const cardPanel = (
    <div className={styles.panelCard}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Badge tone="accent">Thẻ Ghi Nhớ FSRS</Badge>
        <span style={{ fontSize: '12.5px', color: 'var(--text-muted)' }}>
          {flipped ? 'Mặt sau • Tự lưu vào Ôn tập' : 'Mặt trước • Thử tự nhẩm trước khi lật'}
        </span>
      </div>

      <h2>{activeFace.heading}</h2>
      <p className={styles.flashBody}>{activeFace.body}</p>

      {flipped && activeFace.bullets && activeFace.bullets.length > 0 && (
        <ul className={styles.bulletList}>
          {activeFace.bullets.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>
      )}

      {!flipped ? (
        <Button fullWidth onClick={() => setFlipped(true)}>
          <RotateCw size={16} /> Lật thẻ xem chốt kiến thức
        </Button>
      ) : (
        <>
          <Divider />
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', textAlign: 'center' }}>
            Bạn nhớ ý này ở mức nào? (App tự lên lịch FSRS nhắc lại đúng lúc)
          </p>
          <div className={styles.fsrsGrid}>
            <button
              type="button"
              disabled={saving}
              className={styles.fsrsBtn}
              style={{ color: 'var(--state-err)' }}
              onClick={() => void handleRate('again')}
            >
              Quên
            </button>
            <button
              type="button"
              disabled={saving}
              className={styles.fsrsBtn}
              style={{ color: 'var(--state-gold)' }}
              onClick={() => void handleRate('hard')}
            >
              Khó
            </button>
            <button
              type="button"
              disabled={saving}
              className={`${styles.fsrsBtn} ${styles.fsrsBtnGood}`}
              onClick={() => void handleRate('good')}
            >
              Tốt
            </button>
            <button
              type="button"
              disabled={saving}
              className={styles.fsrsBtn}
              onClick={() => void handleRate('easy')}
            >
              Dễ
            </button>
          </div>
        </>
      )}
    </div>
  );

  if (boardFen) {
    return (
      <div className={styles.twoColBoard}>
        <ChessBoard
          fen={boardFen}
          orientation={activeFace.orientation ?? item.front.orientation ?? 'white'}
          arrows={activeFace.arrows}
          highlights={activeFace.highlights}
        />
        {cardPanel}
      </div>
    );
  }

  return <div className={styles.singleCol}>{cardPanel}</div>;
}
