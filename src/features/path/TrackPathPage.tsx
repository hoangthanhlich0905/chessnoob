import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Clock, Crown, Lock, Play, Zap } from 'lucide-react';
import { getTrackEntry } from '@content/tracks/registry';
import { UNLOCK_RULES } from '@content/unlock-rules';
import { computeTrackCompletionPercent, evaluateUnlockStatus } from '@engine/unlock.engine';
import type { TrackDefinition } from '@models/track.types';
import { useProgress } from '@shared/hooks/progress-context';
import { Badge, Button, ProgressBar } from '@shared/components/ui/UiKit';
import styles from './TrackPathPage.module.css';

export function TrackPathPage() {
  const { trackId = '' } = useParams();
  const navigate = useNavigate();
  const { settings, mastery, bypasses, trackTotals } = useProgress();
  const entry = getTrackEntry(trackId);
  const [loaded, setLoaded] = useState<{ id: string; data: TrackDefinition } | null>(null);
  const [loadFailedId, setLoadFailedId] = useState<string | null>(null);
  const [retrySeed, setRetrySeed] = useState(0);

  useEffect(() => {
    let active = true;
    if (!entry?.load) return;
    entry
      .load()
      .then((mod) => {
        if (active) {
          setLoadFailedId(null);
          setLoaded({ id: entry.id, data: mod.default });
        }
      })
      .catch(() => {
        if (active) setLoadFailedId(entry.id);
      });
    return () => {
      active = false;
    };
  }, [entry, retrySeed]);

  const trackData = entry && loaded?.id === entry.id ? loaded.data : null;
  const loadFailed = Boolean(entry && loadFailedId === entry.id && !trackData);
  const loading = Boolean(entry?.load && !trackData && !loadFailed);

  const masteryByNode = useMemo(() => {
    const map = new Map(mastery.map((m) => [m.nodeId, m]));
    return map;
  }, [mastery]);

  if (!entry) {
    return (
      <div className={styles.page}>
        <Button variant="ghost" size="sm" onClick={() => navigate('/')}>
          <ArrowLeft size={16} /> Quay lại Lộ trình
        </Button>
        <h1>Không tìm thấy học phần</h1>
      </div>
    );
  }

  const unlock = evaluateUnlockStatus(
    entry.id,
    UNLOCK_RULES,
    mastery,
    bypasses,
    trackTotals,
    settings.freeRoam,
  );
  const pct = computeTrackCompletionPercent(entry.id, mastery, trackTotals);

  const flatLessons = trackData ? trackData.units.flatMap((u) => u.lessons) : [];
  const firstIncompleteId = flatLessons.find((l) => (masteryByNode.get(l.id)?.tier ?? 0) === 0)?.id;

  return (
    <div className={styles.page}>
      <div className={styles.backRow}>
        <Button variant="ghost" size="sm" onClick={() => navigate('/')}>
          <ArrowLeft size={16} /> Lộ trình
        </Button>
        <Badge tone={pct === 100 ? 'gold' : 'accent'}>{pct}% hoàn thành</Badge>
      </div>

      <section className={styles.headerCard}>
        <h1>{entry.title}</h1>
        <p className={styles.headerDesc}>{trackData?.description ?? entry.subtitle}</p>
        <ProgressBar value={pct} tone={pct === 100 ? 'gold' : 'accent'} />
      </section>

      {!unlock.unlocked && (
        <section className={styles.upcomingBox}>
          <h2>Học phần đang khóa theo lộ trình</h2>
          <p className={styles.headerDesc}>{unlock.reason}</p>
          {unlock.allClauses.map((c) => (
            <div key={c.clause.trackId} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
              <span>{c.clause.label}</span>
              <span className="mono">
                {c.currentPercent}% / {c.clause.minPercent ?? 100}%
              </span>
            </div>
          ))}
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '6px' }}>
            {unlock.bypassExamId && (
              <Button onClick={() => navigate(`/bypass/${unlock.bypassExamId}`)}>
                <Zap size={16} /> Thi Vượt Cấp mở khóa ngay
              </Button>
            )}
            <Button variant="secondary" onClick={() => navigate('/')}>
              Về lộ trình nền tảng
            </Button>
          </div>
        </section>
      )}

      {unlock.unlocked && entry.status !== 'ready' && (
        <section className={styles.upcomingBox}>
          <h2>Khung học phần đã sẵn sàng ({entry.unitCount} chương)</h2>
          <p className={styles.headerDesc}>
            Học phần này thuộc kế hoạch nạp nội dung Đợt tiếp theo (Phase 3–4) với dữ liệu kiểm định 100% qua{' '}
            <code>chess.js</code>. Hiện tại bạn đã có thể học trọn bộ <strong>Lời Khuyên & Tâm Thế Kỳ Thủ</strong>, luyện thẻ FSRS và dùng Sổ Hậu Kiểm ngay!
          </p>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <Button onClick={() => navigate('/track/mindset')}>Học Lời Khuyên & Tâm Thế</Button>
            <Button variant="secondary" onClick={() => navigate('/openings')}>
              Xem Kho Khai Cuộc
            </Button>
          </div>
        </section>
      )}

      {unlock.unlocked && loading && <p className={styles.headerDesc}>Đang tải bài học...</p>}

      {unlock.unlocked && loadFailed && (
        <section className={styles.upcomingBox}>
          <h3>Không tải được dữ liệu học phần</h3>
          <p className={styles.headerDesc}>
            Có thể kết nối vừa bị gián đoạn. Bấm thử lại để tải tiếp bài học nhé.
          </p>
          <div>
            <Button size="sm" onClick={() => setRetrySeed((s) => s + 1)}>
              Tải lại bài học
            </Button>
          </div>
        </section>
      )}

      {unlock.unlocked &&
        trackData &&
        trackData.units.map((unit, uIdx) => (
          <section key={unit.id} className={styles.unitBlock}>
            <div className={styles.unitBanner}>
              <h2>
                Chương {uIdx + 1}: {unit.title}
              </h2>
              <p className={styles.unitSubtitle}>{unit.subtitle}</p>
            </div>

            <div className={styles.pathRail}>
              {unit.lessons.map((lesson, lIdx) => {
                const record = masteryByNode.get(lesson.id);
                const tier = record?.tier ?? 0;
                const isCurrent = lesson.id === firstIncompleteId;
                const offsetClass =
                  lIdx % 3 === 1
                    ? styles.nodeOffsetLeft
                    : lIdx % 3 === 2
                      ? styles.nodeOffsetRight
                      : '';

                const circleClass =
                  tier === 3
                    ? styles.circleMastered
                    : tier >= 1
                      ? styles.circleDone
                      : isCurrent
                        ? styles.circleCurrent
                        : '';

                return (
                  <div key={lesson.id} className={styles.nodeRow}>
                    <button
                      type="button"
                      className={`${styles.nodeCard} ${offsetClass} ${
                        isCurrent ? styles.nodeCardCurrent : ''
                      }`}
                      onClick={() => navigate(`/lesson/${entry.id}/${unit.id}/${lesson.id}`)}
                    >
                      <span className={`${styles.nodeCircle} ${circleClass}`}>
                        {tier === 3 ? (
                          <Crown size={20} strokeWidth={2} />
                        ) : tier >= 1 ? (
                          <Check size={20} strokeWidth={2.4} />
                        ) : isCurrent ? (
                          <Play size={19} strokeWidth={2.2} />
                        ) : (
                          <span className="mono">{uIdx + 1}.{lIdx + 1}</span>
                        )}
                      </span>

                      <span className={styles.nodeMeta}>
                        <h3>{lesson.title}</h3>
                        <p className={styles.nodeSub}>{lesson.subtitle}</p>
                        <span className={styles.nodeChips}>
                          <Clock size={12} />
                          <span>{lesson.estimatedMin} phút</span>
                          <span>•</span>
                          <span>{lesson.exercises.length} tương tác</span>
                          {record && (
                            <>
                              <span>•</span>
                              <span className="mono">Đạt {record.bestAccuracy}%</span>
                            </>
                          )}
                        </span>
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        ))}

      {!unlock.unlocked && entry.status === 'ready' && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)' }}>
          <Lock size={15} /> Hoàn thành điều kiện hoặc bật Khám phá tự do trong Cài đặt để vào bài.
        </div>
      )}
    </div>
  );
}
