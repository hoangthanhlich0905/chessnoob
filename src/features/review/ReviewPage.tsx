import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, PauseCircle, RotateCw } from 'lucide-react';
import {
  filterDueCards,
  previewFsrsGrades,
  reviewFsrsCard,
  type FsrsFilter,
  type FsrsGrade,
} from '@engine/fsrs.engine';
import { useProgress } from '@shared/hooks/progress-context';
import { useSound } from '@shared/hooks/useSound';
import { ChessBoard } from '@shared/components/ChessBoard';
import { Badge, Button, Divider } from '@shared/components/ui/UiKit';
import styles from './ReviewPage.module.css';

const FILTERS: Array<{ id: FsrsFilter; label: string }> = [
  { id: 'all', label: 'Tất cả' },
  { id: 'theory', label: 'Lý thuyết' },
  { id: 'opening-white', label: 'Khai cuộc Trắng' },
  { id: 'opening-black', label: 'Khai cuộc Đen' },
  { id: 'leech', label: 'Điểm mù (Sai ≥3)' },
];

export function ReviewPage() {
  const navigate = useNavigate();
  const { settings, fsrs, refreshAll, patchSettings } = useProgress();
  const { play } = useSound(settings.soundEnabled);
  const [filter, setFilter] = useState<FsrsFilter>('all');
  const [flipped, setFlipped] = useState(false);

  const { dueCards, totalDueBeforeCap, leechCount } = useMemo(
    () => filterDueCards(fsrs, filter, settings.fsrsDailyCap, settings.vacationMode),
    [fsrs, filter, settings.fsrsDailyCap, settings.vacationMode],
  );

  const activeCard = dueCards[0];
  const previews = useMemo(
    () => (activeCard ? previewFsrsGrades(activeCard) : null),
    [activeCard],
  );

  const handleGrade = async (grade: FsrsGrade) => {
    if (!activeCard) return;
    play(grade === 'again' ? 'wrong' : 'correct');
    await reviewFsrsCard(activeCard, grade);
    setFlipped(false);
    await refreshAll();
  };

  return (
    <div className={styles.page}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
        <div>
          <h1>Ôn Tập Thông Minh (FSRS)</h1>
          <p className={styles.desc}>
            Trần ôn mỗi ngày: <strong className="mono">{settings.fsrsDailyCap}</strong> thẻ • Tổng kho:{' '}
            <strong className="mono">{fsrs.length}</strong> thẻ
          </p>
        </div>
        {leechCount > 0 && <Badge tone="err">{leechCount} điểm mù</Badge>}
      </div>

      {/* Category Filter Pills */}
      <div className={styles.filterRow} role="tablist" aria-label="Lọc hàng đợi ôn tập">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            role="tab"
            aria-selected={filter === f.id}
            className={`${styles.filterPill} ${filter === f.id ? styles.filterPillActive : ''}`}
            onClick={() => {
              setFilter(f.id);
              setFlipped(false);
            }}
          >
            {f.label}
          </button>
        ))}
      </div>

      {settings.vacationMode ? (
        <div className={styles.emptyCard}>
          <PauseCircle size={32} color="var(--state-gold)" />
          <h2>Đang bật chế độ Tạm Nghỉ (Vacation Freeze)</h2>
          <p className={styles.desc}>
            Lịch ôn tập đang được đóng băng để không dồn nợ khi bạn bận. Tắt chế độ này khi sẵn sàng ôn lại.
          </p>
          <Button size="sm" onClick={() => void patchSettings({ vacationMode: false })}>
            Mở lại lịch ôn ngay
          </Button>
        </div>
      ) : activeCard && previews ? (
        <div className={styles.flipStage}>
          <article className={styles.flashCard}>
            <div className={styles.cardKicker}>
              <span>{activeCard.title}</span>
              <span className="mono">
                Còn {dueCards.length}
                {totalDueBeforeCap > dueCards.length ? ` / ${totalDueBeforeCap}` : ''} thẻ
              </span>
            </div>

            {!flipped ? (
              <>
                {activeCard.frontFen && (
                  <ChessBoard
                    fen={activeCard.frontFen}
                    orientation={activeCard.frontOrientation ?? 'white'}
                  />
                )}
                <h2>{activeCard.frontHeading}</h2>
                <p className={styles.cardBody}>{activeCard.frontBody}</p>
                <div style={{ marginTop: 'auto', paddingTop: '10px' }}>
                  <Button fullWidth onClick={() => setFlipped(true)}>
                    <RotateCw size={16} /> Lật xem đáp án & ghi nhớ
                  </Button>
                </div>
              </>
            ) : (
              <>
                {(activeCard.backFen || activeCard.frontFen) && (
                  <ChessBoard
                    fen={activeCard.backFen ?? activeCard.frontFen}
                    orientation={activeCard.frontOrientation ?? 'white'}
                  />
                )}
                <h2>{activeCard.backHeading}</h2>
                <p className={styles.cardBody}>{activeCard.backBody}</p>
                {activeCard.backBullets && activeCard.backBullets.length > 0 && (
                  <ul className={styles.bulletList}>
                    {activeCard.backBullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                )}
                <Divider />
                <div className={styles.gradeGrid}>
                  <button
                    type="button"
                    className={`${styles.gradeBtn} ${styles.gradeAgain}`}
                    onClick={() => void handleGrade('again')}
                  >
                    <span className={styles.gradeTitle}>Quên</span>
                    <span className={`${styles.gradeTime} mono`}>{previews.again}</span>
                  </button>
                  <button
                    type="button"
                    className={`${styles.gradeBtn} ${styles.gradeHard}`}
                    onClick={() => void handleGrade('hard')}
                  >
                    <span className={styles.gradeTitle}>Khó</span>
                    <span className={`${styles.gradeTime} mono`}>{previews.hard}</span>
                  </button>
                  <button
                    type="button"
                    className={`${styles.gradeBtn} ${styles.gradeGood}`}
                    onClick={() => void handleGrade('good')}
                  >
                    <span className={styles.gradeTitle}>Tốt</span>
                    <span className={`${styles.gradeTime} mono`}>{previews.good}</span>
                  </button>
                  <button
                    type="button"
                    className={`${styles.gradeBtn} ${styles.gradeEasy}`}
                    onClick={() => void handleGrade('easy')}
                  >
                    <span className={styles.gradeTitle}>Dễ</span>
                    <span className={`${styles.gradeTime} mono`}>{previews.easy}</span>
                  </button>
                </div>
              </>
            )}
          </article>
        </div>
      ) : (
        <div className={styles.emptyCard}>
          <CheckCircle2 size={32} color="var(--state-ok)" />
          <h2>{fsrs.length === 0 ? 'Chưa có thẻ nào trong hàng đợi' : 'Hôm nay đã ôn sạch thẻ đến hạn!'}</h2>
          <p className={styles.desc}>
            {fsrs.length === 0
              ? 'Hãy hoàn thành bài đầu tiên trong Lời Khuyên & Tâm Thế — các thẻ Flashcard sẽ tự động nạp vào lịch ôn FSRS tại đây.'
              : 'Tuyệt vời! Não bộ đã chốt gọn các mục cần nhắc hôm nay. Bạn có thể học tiếp bài mới.'}
          </p>
          <Button size="sm" onClick={() => navigate('/track/mindset')}>
            Đi học bài mới
          </Button>
        </div>
      )}
    </div>
  );
}
