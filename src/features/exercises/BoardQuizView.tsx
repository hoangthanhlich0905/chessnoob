import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { ExerciseItem } from '@models/exercise.types';
import { ChessBoard } from '@shared/components/ChessBoard';
import { Badge, Button } from '@shared/components/ui/UiKit';
import styles from './Exercises.module.css';

type BoardQuizItem = Extract<ExerciseItem, { type: 'board-quiz' }>;

interface BoardQuizViewProps {
  item: BoardQuizItem;
  onResult: (correct: boolean) => void;
  onSound?: (kind: 'correct' | 'wrong') => void;
}

export function BoardQuizView({ item, onResult, onSound }: BoardQuizViewProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selectedOption = item.options.find((o) => o.id === selectedId);
  const answered = Boolean(selectedOption);

  const handleChoose = (optId: string) => {
    if (answered) return;
    setSelectedId(optId);
    const opt = item.options.find((o) => o.id === optId);
    onSound?.(opt?.isCorrect ? 'correct' : 'wrong');
  };

  const panel = (
    <div className={styles.panelCard}>
      {item.tag && (
        <div>
          <Badge tone="accent">{item.tag}</Badge>
        </div>
      )}

      {item.scenario && <div className={styles.scenarioBox}>{item.scenario}</div>}

      <p className={styles.promptText}>{item.prompt}</p>

      <div className={styles.optionsList}>
        {item.options.map((opt) => {
          const isPicked = opt.id === selectedId;
          let stateClass = '';
          if (answered) {
            if (opt.isCorrect) stateClass = styles.optionCorrect;
            else if (isPicked) stateClass = styles.optionWrong;
          }

          return (
            <button
              key={opt.id}
              type="button"
              disabled={answered}
              className={`${styles.optionBtn} ${stateClass}`}
              onClick={() => handleChoose(opt.id)}
            >
              <span className={styles.optionLabel}>{opt.label}</span>
              {opt.detail && <span className={styles.optionDetail}>{opt.detail}</span>}
            </button>
          );
        })}
      </div>

      {answered && selectedOption && (
        <>
          <div
            className={`${styles.feedbackCard} ${
              selectedOption.isCorrect ? styles.feedbackOk : styles.feedbackErr
            }`}
          >
            <strong>{selectedOption.isCorrect ? 'Chính xác!' : 'Chưa tối ưu — xem lại nguyên lý:'}</strong>
            <span>{selectedOption.feedback}</span>
            <span style={{ color: 'var(--text-secondary)' }}>{item.explanation}</span>
          </div>

          <Button fullWidth onClick={() => onResult(selectedOption.isCorrect)}>
            Tiếp tục <ArrowRight size={16} />
          </Button>
        </>
      )}
    </div>
  );

  if (item.fen) {
    return (
      <div className={styles.twoColBoard}>
        <ChessBoard
          fen={item.fen}
          orientation={item.orientation ?? 'white'}
          arrows={item.arrows}
          highlights={item.highlights}
        />
        {panel}
      </div>
    );
  }

  return <div className={styles.singleCol}>{panel}</div>;
}
