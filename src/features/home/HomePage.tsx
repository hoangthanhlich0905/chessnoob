import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  Compass,
  Crown,
  Download,
  Eye,
  Flame,
  Layers,
  Lock,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Target,
  Zap,
} from 'lucide-react';
import { TRACK_REGISTRY } from '@content/tracks/registry';
import { UNLOCK_RULES } from '@content/unlock-rules';
import { computeTrackCompletionPercent, evaluateUnlockStatus } from '@engine/unlock.engine';
import type { TrackRegistryEntry, TrackStage } from '@models/track.types';
import { useInstallPwa } from '@shared/hooks/useInstallPwa';
import { useProgress } from '@shared/hooks/progress-context';
import { Badge, Button, ProgressBar } from '@shared/components/ui/UiKit';
import styles from './HomePage.module.css';

const ICON_MAP = {
  Compass,
  ShieldCheck,
  BookOpen,
  Zap,
  Layers,
  Target,
  Eye,
  Crown,
  Award,
} as const;

const STAGES: Array<{ key: TrackStage; title: string; desc: string }> = [
  {
    key: 'start-now',
    title: 'Mở ngay từ ngày đầu',
    desc: 'Không cần điều kiện — xây nền tảng tâm thế, an toàn quân và nguyên lý chuẩn.',
  },
  {
    key: 'intermediate',
    title: 'Chuyên sâu',
    desc: 'Mở khi vững nền tảng hoặc vượt qua bài Thi Vượt Cấp.',
  },
  {
    key: 'advanced',
    title: 'Nâng cao & Thực chiến',
    desc: 'Ghép toàn bộ chiến lược, tàn cuộc chuẩn mực và ván đấu Đại Kiện Tướng.',
  },
];

export function HomePage() {
  const navigate = useNavigate();
  const { settings, mastery, bypasses, dueReviewCount, trackTotals } = useProgress();
  const { canInstallPrompt, triggerInstall } = useInstallPwa();

  const mindsetPct = computeTrackCompletionPercent('mindset', mastery, trackTotals);
  const completedTotal = mastery.filter((m) => m.tier >= 1).length;
  const masteredTotal = mastery.filter((m) => m.tier === 3).length;

  const renderTrackCard = (track: TrackRegistryEntry) => {
    const Icon = ICON_MAP[track.iconName];
    const pct = computeTrackCompletionPercent(track.id, mastery, trackTotals);
    const unlock = evaluateUnlockStatus(
      track.id,
      UNLOCK_RULES,
      mastery,
      bypasses,
      trackTotals,
      settings.freeRoam,
    );

    const isReady = track.status === 'ready';
    const canEnter = unlock.unlocked && isReady;

    return (
      <article
        key={track.id}
        className={`${styles.trackCard} ${
          !unlock.unlocked ? styles.trackCardLocked : canEnter ? styles.trackCardClickable : ''
        }`}
      >
        <div className={styles.trackHeader}>
          <div
            className={`${styles.trackIcon} ${!unlock.unlocked ? styles.trackIconLocked : ''}`}
            aria-hidden="true"
          >
            {unlock.unlocked ? <Icon size={20} strokeWidth={1.8} /> : <Lock size={18} strokeWidth={1.8} />}
          </div>
          <div className={styles.trackInfo}>
            <div className={styles.trackTitleRow}>
              <h3>{track.title}</h3>
              {track.isMiniTrack && <Badge tone="accent">Tiểu học phần</Badge>}
              {!track.isMiniTrack && !isReady && unlock.unlocked && (
                <Badge tone="neutral">Đợt tiếp theo</Badge>
              )}
              {unlock.via === 'bypass' && <Badge tone="gold">Đã vượt cấp</Badge>}
              {unlock.via === 'free-roam' && unlock.missingClauses.length > 0 && (
                <Badge tone="neutral">Khám phá tự do</Badge>
              )}
            </div>
            <p className={styles.trackSubtitle}>{track.subtitle}</p>
          </div>
        </div>

        {unlock.unlocked ? (
          <>
            <div className={styles.progressRow}>
              <ProgressBar value={pct} ariaLabel={`Tiến độ ${track.title}`} />
              <span className={`${styles.progressPct} mono`}>{pct}%</span>
            </div>
            <div className={styles.trackFooter}>
              <span className={styles.sectionDesc}>{track.unitCount} chương</span>
              {isReady ? (
                <Button size="sm" onClick={() => navigate(`/track/${track.id}`)}>
                  {pct > 0 ? 'Học tiếp' : 'Bắt đầu học'}
                  <ArrowRight size={15} />
                </Button>
              ) : (
                <Button size="sm" variant="secondary" onClick={() => navigate(`/track/${track.id}`)}>
                  Xem khung lộ trình
                </Button>
              )}
            </div>
          </>
        ) : (
          <div className={styles.lockBox}>
            {unlock.allClauses.map((c) => (
              <div key={c.clause.trackId} className={styles.clauseLine}>
                <span>{c.clause.label}</span>
                <span className="mono">
                  {c.currentPercent}% / {c.clause.minPercent ?? 100}%
                </span>
              </div>
            ))}
            <div className={styles.trackFooter}>
              {unlock.missingClauses[0] && (
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => navigate(`/track/${unlock.missingClauses[0].clause.trackId}`)}
                >
                  Học phần nền
                </Button>
              )}
              {unlock.bypassExamId && (
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => navigate(`/bypass/${unlock.bypassExamId}`)}
                >
                  <Zap size={14} />
                  Thi vượt cấp
                </Button>
              )}
            </div>
          </div>
        )}
      </article>
    );
  };

  return (
    <div className={styles.page}>
      {/* Hero — Daily Focus */}
      <section className={styles.heroCard} aria-label="Nhiệm vụ hôm nay">
        <div className={styles.heroTop}>
          <div>
            <p className={styles.heroKicker}>Lộ trình tự học thực chiến</p>
            <h1>Học chắc từng bước, chơi cờ tỉnh táo</h1>
            <p className={styles.heroSub}>
              {mindsetPct < 100
                ? 'Khởi đầu bằng Lời Khuyên & Tâm Thế Kỳ Thủ để nắm cách soi ván thua trên Lichess/Chess.com và giữ cái đầu lạnh trước khi nạp sâu chiến thuật.'
                : 'Tuyệt vời! Bạn đã hoàn thành nền tảng Tâm Thế. Duy trì ôn thẻ FSRS mỗi ngày để kiến thức đi thẳng vào phản xạ thực chiến.'}
            </p>
          </div>
        </div>

        <div className={styles.heroStats}>
          <span className={styles.statChip}>
            <Flame size={15} color="var(--state-gold)" />
            <span className="mono">{settings.streakCount}</span> ngày liên tiếp
          </span>
          <span className={styles.statChip}>
            <Sparkles size={15} color="var(--accent-primary)" />
            <span className="mono">{completedTotal}</span> bài đã học
          </span>
          <span className={styles.statChip}>
            <Crown size={15} color="var(--state-gold)" />
            <span className="mono">{masteredTotal}</span> tinh thông
          </span>
        </div>

        <div className={styles.heroActions}>
          <Button onClick={() => navigate('/track/mindset')}>
            {mindsetPct > 0 ? 'Tiếp tục Tâm Thế Kỳ Thủ' : 'Bắt đầu: Lời Khuyên & Tâm Thế'}
            <ArrowRight size={16} />
          </Button>
          {dueReviewCount > 0 && (
            <Button variant="secondary" onClick={() => navigate('/review')}>
              <RefreshCw size={15} />
              Ôn {dueReviewCount} thẻ đến hạn
            </Button>
          )}
          {canInstallPrompt && (
            <Button variant="secondary" onClick={() => void triggerInstall()}>
              <Download size={15} />
              Cài về điện thoại
            </Button>
          )}
        </div>
      </section>

      {/* Track Sections by Semantic Stage */}
      {STAGES.map((stage) => {
        const items = TRACK_REGISTRY.filter((t) => t.stage === stage.key);
        return (
          <section key={stage.key} className={styles.section}>
            <div className={styles.sectionHeader}>
              <div>
                <h2>{stage.title}</h2>
                <p className={styles.sectionDesc}>{stage.desc}</p>
              </div>
            </div>
            <div className={styles.trackGrid}>{items.map(renderTrackCard)}</div>
          </section>
        );
      })}
    </div>
  );
}
