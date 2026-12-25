import { useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUp, Check, X } from 'lucide-react';
import type { ExerciseItem } from '@models/exercise.types';
import { Badge, Button } from '@shared/components/ui/UiKit';
import styles from './Exercises.module.css';

type PrioritySortItem = Extract<ExerciseItem, { type: 'priority-sort' }>;

interface PrioritySortViewProps {
  item: PrioritySortItem;
  onResult: (correct: boolean) => void;
  onSound?: (kind: 'correct' | 'wrong') => void;
}

export function PrioritySortView({ item, onResult, onSound }: PrioritySortViewProps) {
  // Mode A: Myth-Buster True/False sequence
  const [mythIdx, setMythIdx] = useState(0);
  const [mythPicked, setMythPicked] = useState<boolean | null>(null);
  const [mythCorrectCount, setMythCorrectCount] = useState(0);

  // Mode B: Priority Ordering
  const [order, setOrder] = useState<number[]>(() => item.items.map((_, i) => i));
  const [sortSubmitted, setSortSubmitted] = useState(false);
  const [sortCorrect, setSortCorrect] = useState(false);

  if (item.mode === 'myth-buster' && item.mythStatements && item.mythStatements.length > 0) {
    const current = item.mythStatements[mythIdx];
    const isCorrectPick = mythPicked !== null && mythPicked === current.isMyth;

    const handleMythPick = (userSaysMyth: boolean) => {
      if (mythPicked !== null) return;
      setMythPicked(userSaysMyth);
      const ok = userSaysMyth === current.isMyth;
      if (ok) setMythCorrectCount((c) => c + 1);
      onSound?.(ok ? 'correct' : 'wrong');
    };

    const handleNextMyth = () => {
      if (mythIdx + 1 < item.mythStatements!.length) {
        setMythIdx((i) => i + 1);
        setMythPicked(null);
      } else {
        const finalRatio = mythCorrectCount / item.mythStatements!.length;
        onResult(finalRatio >= 0.75);
      }
    };

    return (
      <div className={styles.singleCol}>
        <div className={styles.panelCard}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Badge tone="gold">Phá Tan Ngộ Nhận</Badge>
            <span className="mono" style={{ fontSize: '12.5px', color: 'var(--text-muted)' }}>
              Nhận định {mythIdx + 1}/{item.mythStatements.length}
            </span>
          </div>

          <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)' }}>{item.prompt}</p>
          <p className={styles.promptText}>“{current.statement}”</p>

          <div className={styles.mythButtons}>
            <Button
              variant={mythPicked === true ? (isCorrectPick ? 'primary' : 'danger') : 'secondary'}
              disabled={mythPicked !== null}
              onClick={() => handleMythPick(true)}
            >
              <X size={16} /> Ngộ nhận (Sai)
            </Button>
            <Button
              variant={mythPicked === false ? (isCorrectPick ? 'primary' : 'danger') : 'secondary'}
              disabled={mythPicked !== null}
              onClick={() => handleMythPick(false)}
            >
              <Check size={16} /> Chuẩn xác (Đúng)
            </Button>
          </div>

          {mythPicked !== null && (
            <>
              <div
                className={`${styles.feedbackCard} ${
                  isCorrectPick ? styles.feedbackOk : styles.feedbackErr
                }`}
              >
                <strong>
                  {isCorrectPick
                    ? 'Chuẩn xác!'
                    : current.isMyth
                      ? 'Cẩn thận — đây là NGỘ NHẬN phổ biến!'
                      : 'Thực ra câu này là nguyên tắc ĐÚNG!'}
                </strong>
                <span>{current.truth}</span>
              </div>
              <Button fullWidth onClick={handleNextMyth}>
                {mythIdx + 1 < item.mythStatements.length ? 'Nhận định tiếp theo' : 'Hoàn thành phần này'}{' '}
                <ArrowRight size={16} />
              </Button>
            </>
          )}
        </div>
      </div>
    );
  }

  // Priority Sort mode
  const move = (idx: number, dir: -1 | 1) => {
    if (sortSubmitted) return;
    const target = idx + dir;
    if (target < 0 || target >= order.length) return;
    const next = [...order];
    [next[idx], next[target]] = [next[target], next[idx]];
    setOrder(next);
  };

  const handleCheckSort = () => {
    const expected = item.correctOrder ?? item.items.map((_, i) => i);
    const ok = order.every((val, i) => val === expected[i]);
    setSortCorrect(ok);
    setSortSubmitted(true);
    onSound?.(ok ? 'correct' : 'wrong');
  };

  const expected = item.correctOrder ?? item.items.map((_, i) => i);

  return (
    <div className={styles.singleCol}>
      <div className={styles.panelCard}>
        <div>
          <Badge tone="accent">Sắp Xếp Thứ Tự Ưu Tiên</Badge>
        </div>
        <p className={styles.promptText}>{item.prompt}</p>
        {item.subtitle && (
          <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)' }}>{item.subtitle}</p>
        )}

        <div className={styles.sortList}>
          {order.map((itemIdx, pos) => (
            <div key={itemIdx} className={styles.sortRow}>
              <span className={`${styles.sortRank} mono`}>{pos + 1}</span>
              <span className={styles.sortText}>{item.items[itemIdx]}</span>
              {!sortSubmitted && (
                <span className={styles.sortArrows}>
                  <button
                    type="button"
                    className={styles.miniIconBtn}
                    disabled={pos === 0}
                    aria-label="Đưa lên trên"
                    onClick={() => move(pos, -1)}
                  >
                    <ArrowUp size={15} />
                  </button>
                  <button
                    type="button"
                    className={styles.miniIconBtn}
                    disabled={pos === order.length - 1}
                    aria-label="Đưa xuống dưới"
                    onClick={() => move(pos, 1)}
                  >
                    <ArrowDown size={15} />
                  </button>
                </span>
              )}
            </div>
          ))}
        </div>

        {!sortSubmitted ? (
          <Button fullWidth onClick={handleCheckSort}>
            Chốt thứ tự
          </Button>
        ) : (
          <>
            <div
              className={`${styles.feedbackCard} ${
                sortCorrect ? styles.feedbackOk : styles.feedbackErr
              }`}
            >
              <strong>{sortCorrect ? 'Thứ tự chuẩn xác 100%!' : 'Thứ tự chuẩn nên là:'}</strong>
              {!sortCorrect && (
                <ol style={{ paddingLeft: '18px', margin: '4px 0' }}>
                  {expected.map((origIdx) => (
                    <li key={origIdx}>{item.items[origIdx]}</li>
                  ))}
                </ol>
              )}
              <span>{item.explanation}</span>
            </div>
            <Button fullWidth onClick={() => onResult(sortCorrect)}>
              Tiếp tục <ArrowRight size={16} />
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
