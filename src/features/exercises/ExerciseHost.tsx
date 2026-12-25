import type { ExerciseItem } from '@models/exercise.types';
import { BoardQuizView } from './BoardQuizView';
import { FlashcardView } from './FlashcardView';
import { PrioritySortView } from './PrioritySortView';
import { Button } from '@shared/components/ui/UiKit';

interface ExerciseHostProps {
  item: ExerciseItem;
  onResult: (correct: boolean) => void;
  onSound?: (kind: 'correct' | 'wrong') => void;
}

export function ExerciseHost({ item, onResult, onSound }: ExerciseHostProps) {
  switch (item.type) {
    case 'board-quiz':
      return <BoardQuizView key={item.id} item={item} onResult={onResult} onSound={onSound} />;
    case 'flashcard':
      return <FlashcardView key={item.id} item={item} onResult={onResult} onSound={onSound} />;
    case 'priority-sort':
      return <PrioritySortView key={item.id} item={item} onResult={onResult} onSound={onSound} />;
    default:
      return (
        <div style={{ maxWidth: '520px', margin: '0 auto', textAlign: 'center' }}>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '12px' }}>
            Dạng bài <code>{item.type}</code> sẽ được kích hoạt ở Phase tiếp theo.
          </p>
          <Button onClick={() => onResult(true)}>Bỏ qua bước này</Button>
        </div>
      );
  }
}
