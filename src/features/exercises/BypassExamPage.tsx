import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { CheckCircle2, RotateCcw, X, Zap } from 'lucide-react';
import { getBypassExam } from '@content/unlock-rules';
import { useProgress } from '@shared/hooks/progress-context';
import { useSound } from '@shared/hooks/useSound';
import { Badge, Button, ProgressBar } from '@shared/components/ui/UiKit';
import { ExerciseHost } from './ExerciseHost';
import styles from './Exercises.module.css';

export function BypassExamPage() {
  const { examId = '' } = useParams();
  const navigate = useNavigate();
  const { settings, recordBypassPassed } = useProgress();
  const { play } = useSound(settings.soundEnabled);

  const exam = getBypassExam(examId);
  const [idx, setIdx] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [done, setDone] = useState(false);

  if (!exam) {
    return (
      <div className={styles.runner}>
        <div className={styles.stage}>
          <h1>Không tìm thấy bài thi vượt cấp</h1>
          <Button onClick={() => navigate('/')}>Về Lộ trình</Button>
        </div>
      </div>
    );
  }

  const total = exam.questions.length;
  const pct = done ? 100 : Math.round((idx / total) * 100);
  const finalScore = Math.round((correct / total) * 100);
  const passed = finalScore >= exam.passPercent;

  const handleAnswer = async (isCorrect: boolean) => {
    const nextCorrect = correct + (isCorrect ? 1 : 0);
    setCorrect(nextCorrect);
    if (idx + 1 < total) {
      setIdx((i) => i + 1);
      return;
    }
    const score = Math.round((nextCorrect / total) * 100);
    setDone(true);
    if (score >= exam.passPercent) {
      await recordBypassPassed(exam.targetId, score);
    }
  };

  return (
    <div className={styles.runner}>
      <header className={styles.topBar}>
        <div className={styles.topBarInner}>
          <button
            type="button"
            className={styles.closeBtn}
            aria-label="Thoát thi vượt cấp"
            onClick={() => navigate('/')}
          >
            <X size={20} />
          </button>
          <div className={styles.barProgress}>
            <ProgressBar value={pct} tone="gold" ariaLabel="Tiến độ thi vượt cấp" />
          </div>
          <span className={`${styles.barCounter} mono`}>
            {done ? `${total}/${total}` : `${idx + 1}/${total}`}
          </span>
        </div>
      </header>

      <main className={styles.stage}>
        {!done ? (
          <>
            <div style={{ maxWidth: '640px', margin: '0 auto', width: '100%' }}>
              <Badge tone="gold">
                <Zap size={12} /> {exam.title} (Đạt ≥{exam.passPercent}% mở khóa ngay)
              </Badge>
            </div>
            <ExerciseHost
              item={exam.questions[idx]}
              onResult={(ok) => void handleAnswer(ok)}
              onSound={play}
            />
          </>
        ) : (
          <section className={styles.summaryCard}>
            <CheckCircle2
              size={42}
              color={passed ? 'var(--state-ok)' : 'var(--state-gold)'}
            />
            <h1>{passed ? 'Vượt cấp thành công!' : 'Chưa đạt ngưỡng mở khóa'}</h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14.5px' }}>
              Bạn đạt <strong className="mono">{finalScore}%</strong> (yêu cầu ≥{exam.passPercent}%).
              {passed
                ? ' Học phần đã được mở khóa ngay lập tức!'
                : ' Hãy ôn lại nền tảng một chút hoặc thử thi lại nhé.'}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '100%' }}>
              {passed ? (
                <Button fullWidth onClick={() => navigate(`/track/${exam.targetId}`)}>
                  Vào học phần vừa mở khóa
                </Button>
              ) : (
                <Button
                  fullWidth
                  onClick={() => {
                    setIdx(0);
                    setCorrect(0);
                    setDone(false);
                  }}
                >
                  <RotateCcw size={16} /> Thi lại ngay
                </Button>
              )}
              <Button fullWidth variant="secondary" onClick={() => navigate('/')}>
                Quay lại Lộ trình
              </Button>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
