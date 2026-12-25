import { ClipboardCheck, Lock, SlidersHorizontal, Sparkles } from 'lucide-react';
import { TRACK_REGISTRY } from '@content/tracks/registry';
import { computeTrackCompletionPercent } from '@engine/unlock.engine';
import type { ExamConfig } from '@models/progress.types';
import { useProgress } from '@shared/hooks/progress-context';
import { Badge, Card, Divider, ProgressBar } from '@shared/components/ui/UiKit';
import styles from './ExamHubPage.module.css';

export function ExamHubPage() {
  const { settings, mastery, trackTotals, patchSettings } = useProgress();
  const cfg = settings.examConfig;

  const updateExamConfig = (patch: Partial<ExamConfig>) => {
    void patchSettings({ examConfig: { ...cfg, ...patch } });
  };

  const completedCoreTracks = TRACK_REGISTRY.filter(
    (t) => !t.isMiniTrack && computeTrackCompletionPercent(t.id, mastery, trackTotals) === 100,
  ).length;
  const totalCoreTracks = TRACK_REGISTRY.filter((t) => !t.isMiniTrack).length;
  const overallCorePct = Math.round((completedCoreTracks / Math.max(1, totalCoreTracks)) * 100);

  return (
    <div className={styles.page}>
      <div>
        <h1>Đấu Trường Giải Đề</h1>
        <p className={styles.desc}>
          Đề thi tổng hợp đa dạng 11 định dạng (tự lưu sau từng câu), giải phẫu lỗi sai bằng mũi tên Đỏ/Xanh và{' '}
          <strong>Dịch chuyển học lại ngay</strong> về đúng bài gốc.
        </p>
      </div>

      <div className={styles.grid}>
        {/* Tier 1: Track Specialty Exams */}
        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <ClipboardCheck size={19} color="var(--accent-primary)" />
              <h2>Tầng 1: Đề Chuyên Đề</h2>
            </div>
            <Badge tone="accent">Mở ở 100% từng HP</Badge>
          </div>
          <p className={styles.desc} style={{ marginTop: '8px' }}>
            Mỗi khi hoàn thành 100% một Học phần hoặc 1 cánh Khai cuộc Trắng/Đen, Đề Chuyên Đề riêng sẽ tự mở khóa.
          </p>
          <Divider />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {TRACK_REGISTRY.slice(0, 4).map((t) => {
              const pct = computeTrackCompletionPercent(t.id, mastery, trackTotals);
              return (
                <div key={t.id} className={styles.lockRow}>
                  <span>{t.shortTitle}</span>
                  <span className="mono">{pct}% / 100%</span>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Tier 2: Grand Daily Exam */}
        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              {cfg.earlyUnlock ? (
                <Sparkles size={19} color="var(--state-gold)" />
              ) : (
                <Lock size={19} color="var(--text-muted)" />
              )}
              <h2>Tầng 2: Đại Đề Hàng Ngày</h2>
            </div>
            <Badge tone={cfg.earlyUnlock ? 'gold' : 'neutral'}>
              {cfg.earlyUnlock ? 'Mở sớm' : 'Hậu tốt nghiệp'}
            </Badge>
          </div>
          <p className={styles.desc} style={{ marginTop: '8px' }}>
            Mở khi xong 100% các Học phần cốt lõi + ít nhất 1 Khai cuộc Trắng & 1 Khai cuộc Đen (tự động pha 60% toàn diện + 40% điểm yếu từ Sổ Hậu Kiểm).
          </p>
          <div style={{ marginTop: '12px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <div className={styles.lockRow}>
              <span>Học phần cốt lõi đạt 100%</span>
              <span className="mono">
                {completedCoreTracks} / {totalCoreTracks}
              </span>
            </div>
            <ProgressBar value={overallCorePct} />
          </div>
        </Card>
      </div>

      {/* Persistent Exam Settings */}
      <Card>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
          <SlidersHorizontal size={18} color="var(--accent-primary)" />
          <h2>Cài đặt Đề Thi Hàng Ngày</h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className={styles.settingGroup}>
            <span className={styles.settingLabel}>Số đề mỗi ngày (tính theo giờ địa phương)</span>
            <div className={styles.pillRow}>
              {(
                [
                  [1, '1 đề / ngày'],
                  [2, '2 đề / ngày'],
                  [3, '3 đề / ngày'],
                  [0, 'Không giới hạn'],
                ] as const
              ).map(([val, label]) => (
                <button
                  key={val}
                  type="button"
                  className={`${styles.optionPill} ${cfg.dailyLimit === val ? styles.optionPillActive : ''}`}
                  onClick={() => updateExamConfig({ dailyLimit: val })}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.settingGroup}>
            <span className={styles.settingLabel}>Độ dài mỗi đề</span>
            <div className={styles.pillRow}>
              {(
                [
                  [8, 'Đề Nhanh (8 câu)'],
                  [15, 'Đề Chuẩn (15 câu)'],
                  [25, 'Sát Hạch (25 câu)'],
                ] as const
              ).map(([val, label]) => (
                <button
                  key={val}
                  type="button"
                  className={`${styles.optionPill} ${cfg.length === val ? styles.optionPillActive : ''}`}
                  onClick={() => updateExamConfig({ length: val })}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.settingGroup}>
            <span className={styles.settingLabel}>Chế độ chấm điểm</span>
            <div className={styles.pillRow}>
              <button
                type="button"
                className={`${styles.optionPill} ${cfg.gradingMode === 'exam' ? styles.optionPillActive : ''}`}
                onClick={() => updateExamConfig({ gradingMode: 'exam' })}
              >
                Thi thật (Làm hết mới giải phẫu)
              </button>
              <button
                type="button"
                className={`${styles.optionPill} ${cfg.gradingMode === 'casual' ? styles.optionPillActive : ''}`}
                onClick={() => updateExamConfig({ gradingMode: 'casual' })}
              >
                Casual (Chấm ngay từng câu)
              </button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
