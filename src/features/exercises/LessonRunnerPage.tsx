import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Volume2, VolumeX, X } from 'lucide-react';
import { getTrackEntry } from '@content/tracks/registry';
import type { LessonNode, TrackDefinition } from '@models/track.types';
import { useProgress } from '@shared/hooks/progress-context';
import { useSound } from '@shared/hooks/useSound';
import { Button, ProgressBar } from '@shared/components/ui/UiKit';
import { ExerciseHost } from './ExerciseHost';
import styles from './Exercises.module.css';

export function LessonRunnerPage() {
  const { trackId = '', unitId = '', lessonId = '' } = useParams();
  const navigate = useNavigate();
  const { settings, patchSettings, recordLessonComplete, refreshAll } = useProgress();
  const { play } = useSound(settings.soundEnabled);

  const [lesson, setLesson] = useState<LessonNode | null>(null);
  const [nextLessonRoute, setNextLessonRoute] = useState<string | null>(null);
  const [stepIdx, setStepIdx] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    let active = true;
    const entry = getTrackEntry(trackId);
    if (!entry?.load) return;
    entry.load().then((mod: { default: TrackDefinition }) => {
      if (!active) return;
      const flat: Array<{ unitId: string; lesson: LessonNode }> = [];
      for (const u of mod.default.units) {
        for (const l of u.lessons) flat.push({ unitId: u.id, lesson: l });
      }
      const idx = flat.findIndex((x) => x.lesson.id === lessonId);
      if (idx >= 0) {
        setLesson(flat[idx].lesson);
        const nxt = flat[idx + 1];
        setNextLessonRoute(nxt ? `/lesson/${trackId}/${nxt.unitId}/${nxt.lesson.id}` : null);
      }
      setStepIdx(0);
      setCorrectCount(0);
      setFinished(false);
    });
    return () => {
      active = false;
    };
  }, [trackId, unitId, lessonId]);

  if (!lesson) {
    return (
      <div className={styles.runner}>
        <div className={styles.stage}>
          <p style={{ color: 'var(--text-secondary)' }}>Đang mở bài học...</p>
        </div>
      </div>
    );
  }

  const total = lesson.exercises.length;
  const pct = finished ? 100 : Math.round((stepIdx / Math.max(1, total)) * 100);

  const handleStepResult = async (correct: boolean) => {
    const nextCorrect = correctCount + (correct ? 1 : 0);
    setCorrectCount(nextCorrect);

    if (stepIdx + 1 < total) {
      setStepIdx((i) => i + 1);
      return;
    }

    const accuracy = Math.round((nextCorrect / Math.max(1, total)) * 100);
    const xpEarned = 20 + Math.round(accuracy / 5);
    setFinished(true);
    await recordLessonComplete({
      nodeId: lesson.id,
      trackId,
      unitId,
      accuracy,
      xpEarned,
    });
    await refreshAll();
  };

  const accuracyFinal = Math.round((correctCount / Math.max(1, total)) * 100);

  return (
    <div className={styles.runner}>
      <header className={styles.topBar}>
        <div className={styles.topBarInner}>
          <button
            type="button"
            className={styles.closeBtn}
            aria-label="Thoát bài học"
            onClick={() => navigate(`/track/${trackId}`)}
          >
            <X size={20} />
          </button>

          <div className={styles.barProgress}>
            <ProgressBar value={pct} ariaLabel="Tiến độ bài học" />
          </div>

          <span className={`${styles.barCounter} mono`}>
            {finished ? `${total}/${total}` : `${stepIdx + 1}/${total}`}
          </span>

          <button
            type="button"
            className={styles.closeBtn}
            aria-label={settings.soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
            onClick={() => void patchSettings({ soundEnabled: !settings.soundEnabled })}
          >
            {settings.soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>
        </div>
      </header>

      <main className={styles.stage}>
        {!finished ? (
          <ExerciseHost
            item={lesson.exercises[stepIdx]}
            onResult={(ok) => void handleStepResult(ok)}
            onSound={play}
          />
        ) : (
          <section className={styles.summaryCard}>
            <CheckCircle2 size={42} color="var(--state-ok)" />
            <h1>Hoàn thành bài học!</h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14.5px', lineHeight: 1.55 }}>
              <strong>Chốt cốt lõi:</strong> {lesson.summaryTakeaway}
            </p>
            <div className={styles.summaryStats}>
              <div className={styles.summaryBox}>
                <div className={`${styles.summaryVal} mono`}>{accuracyFinal}%</div>
                <div className={styles.summaryLbl}>Độ chính xác</div>
              </div>
              <div className={styles.summaryBox}>
                <div className={`${styles.summaryVal} mono`}>+{20 + Math.round(accuracyFinal / 5)} XP</div>
                <div className={styles.summaryLbl}>Điểm kinh nghiệm</div>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '100%' }}>
              {nextLessonRoute && (
                <Button fullWidth onClick={() => navigate(nextLessonRoute)}>
                  Học bài tiếp theo <ArrowRight size={16} />
                </Button>
              )}
              <Button fullWidth variant="secondary" onClick={() => navigate(`/track/${trackId}`)}>
                Quay lại bản đồ lộ trình
              </Button>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
