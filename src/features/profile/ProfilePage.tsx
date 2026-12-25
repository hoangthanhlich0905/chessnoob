import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Activity,
  AlertCircle,
  Cpu,
  Download,
  SlidersHorizontal,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { getTopWeeklyWeaknesses } from '@engine/radar.engine';
import type { BoardTheme } from '@models/chess.types';
import type { MistakeCause } from '@models/progress.types';
import { useInstallPwa } from '@shared/hooks/useInstallPwa';
import { useProgress } from '@shared/hooks/progress-context';
import { RadarChart } from '@shared/components/RadarChart';
import { Badge, Button, Card, Divider } from '@shared/components/ui/UiKit';
import { BackupTransferSection } from './BackupTransferSection';
import styles from './ProfilePage.module.css';

const MISTAKE_CAUSES: Array<{ id: MistakeCause; label: string }> = [
  { id: 'blunder', label: 'Biếu quân' },
  { id: 'tactics', label: 'Dính tactic' },
  { id: 'opening-white', label: 'Thua khai cuộc Trắng' },
  { id: 'opening-black', label: 'Thua khai cuộc Đen' },
  { id: 'strategy', label: 'Bí kế hoạch' },
  { id: 'endgame', label: 'Sảy chân tàn cuộc' },
  { id: 'time-tilt', label: 'Cháy giờ / Tilt' },
];

const BOARD_THEMES: Array<{ id: BoardTheme; label: string; light: string; dark: string }> = [
  { id: 'sage', label: 'Rừng Cổ Điển', light: '#EFE8D8', dark: '#77997B' },
  { id: 'wood', label: 'Gỗ Ấm', light: '#F0D9B5', dark: '#B58863' },
  { id: 'slate', label: 'Xám Đá', light: '#D9DDE2', dark: '#6D7D8D' },
];

export function ProfilePage() {
  const navigate = useNavigate();
  const { settings, mastery, mistakes, radarPoints, patchSettings, logQuickMistake } = useProgress();
  const { canInstallPrompt, isInstalled, triggerInstall } = useInstallPwa();

  const [selectedCause, setSelectedCause] = useState<MistakeCause>('blunder');
  const [note, setNote] = useState('');
  const [justLogged, setJustLogged] = useState(false);

  const weeklyWeaknesses = useMemo(() => getTopWeeklyWeaknesses(mistakes), [mistakes]);
  const completedCount = mastery.filter((m) => m.tier >= 1).length;
  const masteredCount = mastery.filter((m) => m.tier === 3).length;

  const handleLogMistake = async () => {
    await logQuickMistake(selectedCause, note);
    setNote('');
    setJustLogged(true);
    window.setTimeout(() => setJustLogged(false), 2000);
  };

  return (
    <div className={styles.page}>
      <div>
        <h1>Hồ Sơ Năng Lực & Cài Đặt</h1>
        <p className={styles.desc}>
          Theo dõi độ chín của 8 trụ cột kỹ năng thực chiến, ghi nhanh lỗi ván thua và sao lưu dữ liệu.
        </p>
      </div>

      <div className={styles.twoCol}>
        {/* 8-Skill Competency Radar */}
        <Card>
          <div className={styles.sectionTitle}>
            <div className={styles.titleLeft}>
              <Activity size={19} color="var(--accent-primary)" />
              <h2>Biểu đồ Radar 8 Kỹ Năng</h2>
            </div>
            <Badge tone="neutral">Không gắn nhãn Elo</Badge>
          </div>
          <RadarChart points={radarPoints} />
          <div className={styles.statsRow}>
            <div className={styles.statBox}>
              <div className={`${styles.statVal} mono`}>{settings.streakCount}</div>
              <div className={styles.statLbl}>Chuỗi ngày</div>
            </div>
            <div className={styles.statBox}>
              <div className={`${styles.statVal} mono`}>{completedCount}</div>
              <div className={styles.statLbl}>Bài đã xong</div>
            </div>
            <div className={styles.statBox}>
              <div className={`${styles.statVal} mono`}>{masteredCount}</div>
              <div className={styles.statLbl}>Tinh thông</div>
            </div>
          </div>
        </Card>

        {/* 5-Second Post-Game Mistake Logger */}
        <Card>
          <div className={styles.sectionTitle}>
            <div className={styles.titleLeft}>
              <AlertCircle size={19} color="var(--state-gold)" />
              <h2>Sổ Hậu Kiểm Nhanh (5 giây)</h2>
            </div>
            <Badge tone="neutral">{mistakes.length} ván đã ghi</Badge>
          </div>
          <p className={styles.desc}>
            Sau khi soi ván vừa thua trên Lichess/Chess.com, tick 1 chạm nguyên nhân chính để hệ thống tự gom điểm yếu & tăng trọng số Đề thi:
          </p>

          <div className={styles.chipGrid}>
            {MISTAKE_CAUSES.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`${styles.causeChip} ${selectedCause === c.id ? styles.causeChipActive : ''}`}
                onClick={() => setSelectedCause(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '8px' }}>
            <input
              type="text"
              className={styles.input}
              placeholder="Ghi chú ngắn (tùy chọn, VD: quên chiếu chéo h4...)"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
            <Button size="sm" onClick={() => void handleLogMistake()}>
              {justLogged ? 'Đã ghi!' : 'Ghi 1 chạm'}
            </Button>
          </div>

          {weeklyWeaknesses.length > 0 && (
            <>
              <Divider />
              <h3>Top lỗ hổng 7 ngày qua</h3>
              <div className={styles.weakList}>
                {weeklyWeaknesses.map((w) => (
                  <div key={w.cause} className={styles.weakItem}>
                    <span>
                      <strong>{w.label}</strong> (<span className="mono">{w.count}</span> lần)
                    </span>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() =>
                        navigate(w.suggestedTrackId === 'openings' ? '/openings' : `/track/${w.suggestedTrackId}`)
                      }
                    >
                      Ôn ngay
                    </Button>
                  </div>
                ))}
              </div>
            </>
          )}
        </Card>
      </div>

      {/* Backup & Cross-Phone Transfer Hub */}
      <BackupTransferSection />

      {/* App & Study Settings */}
      <Card>
        <div className={styles.sectionTitle}>
          <div className={styles.titleLeft}>
            <SlidersHorizontal size={19} color="var(--accent-primary)" />
            <h2>Cài đặt Giao diện & Học tập</h2>
          </div>
          {isInstalled && <Badge tone="accent">Đã cài WebAPK</Badge>}
        </div>

        <div className={styles.settingRow}>
          <div>
            <h3>Chủ đề màu giao diện</h3>
            <p className={styles.desc}>Sáng Giấy Ấm mặc định chống hoa mắt, hoặc Tối Xám Dịu ban đêm.</p>
          </div>
          <div style={{ display: 'flex', gap: '6px' }}>
            <Button
              size="sm"
              variant={settings.theme === 'light' ? 'primary' : 'secondary'}
              onClick={() => void patchSettings({ theme: 'light' })}
            >
              Sáng
            </Button>
            <Button
              size="sm"
              variant={settings.theme === 'dark' ? 'primary' : 'secondary'}
              onClick={() => void patchSettings({ theme: 'dark' })}
            >
              Tối
            </Button>
          </div>
        </div>

        <div className={styles.settingRow}>
          <div>
            <h3>Màu bàn cờ</h3>
            <p className={styles.desc}>3 tông màu êm mắt chọn sẵn.</p>
          </div>
          <div className={styles.boardSwatches}>
            {BOARD_THEMES.map((bt) => (
              <button
                key={bt.id}
                type="button"
                className={`${styles.swatchBtn} ${
                  settings.boardTheme === bt.id ? styles.swatchBtnActive : ''
                }`}
                onClick={() => void patchSettings({ boardTheme: bt.id })}
              >
                <span className={styles.swatchMini} aria-hidden="true">
                  <span style={{ background: bt.light }} />
                  <span style={{ background: bt.dark }} />
                  <span style={{ background: bt.dark }} />
                  <span style={{ background: bt.light }} />
                </span>
                <span>{bt.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className={styles.settingRow}>
          <div>
            <h3>Âm thanh đặt quân gỗ</h3>
            <p className={styles.desc}>Tắt/bật tiếng gỗ khi kéo quân hoặc trả lời bài tập.</p>
          </div>
          <Button
            size="sm"
            variant="secondary"
            onClick={() => void patchSettings({ soundEnabled: !settings.soundEnabled })}
          >
            {settings.soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
            {settings.soundEnabled ? 'Đang bật' : 'Đang tắt'}
          </Button>
        </div>

        <div className={styles.settingRow}>
          <div>
            <h3>Trần ôn tập FSRS mỗi ngày</h3>
            <p className={styles.desc}>Van chống lũ để không bao giờ bị ngợp thẻ khi quay lại học.</p>
          </div>
          <div style={{ display: 'flex', gap: '6px' }}>
            {([15, 25, 40] as const).map((cap) => (
              <Button
                key={cap}
                size="sm"
                variant={settings.fsrsDailyCap === cap ? 'primary' : 'secondary'}
                onClick={() => void patchSettings({ fsrsDailyCap: cap })}
              >
                {cap}
              </Button>
            ))}
          </div>
        </div>

        <div className={styles.settingRow}>
          <div>
            <h3>Tạm nghỉ (Vacation Freeze)</h3>
            <p className={styles.desc}>Đóng băng hàng đợi ôn tập khi bận nhiều ngày.</p>
          </div>
          <Button
            size="sm"
            variant={settings.vacationMode ? 'primary' : 'secondary'}
            onClick={() => void patchSettings({ vacationMode: !settings.vacationMode })}
          >
            {settings.vacationMode ? 'Đang tạm nghỉ' : 'Đang tắt'}
          </Button>
        </div>

        <div className={styles.settingRow}>
          <div>
            <h3>Khám phá tự do (Free Roam)</h3>
            <p className={styles.desc}>Mở khóa toàn bộ cây Học phần bỏ qua điều kiện tiên quyết.</p>
          </div>
          <Button
            size="sm"
            variant={settings.freeRoam ? 'primary' : 'secondary'}
            onClick={() => void patchSettings({ freeRoam: !settings.freeRoam })}
          >
            {settings.freeRoam ? 'Đang bật' : 'Theo lộ trình'}
          </Button>
        </div>

        <div className={styles.settingRow}>
          <div>
            <h3 style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <Cpu size={16} /> Máy cờ Stockfish Offline (7MB)
            </h3>
            <p className={styles.desc}>
              Dùng cho Tàn cuộc, Chuyển hóa +3 & Câu Boss Đề thi khi mất mạng (kích hoạt ở Phase 4).
            </p>
          </div>
          <Badge tone="neutral">{settings.stockfishCached ? 'Đã sẵn sàng' : 'Chưa tải (Phase 4)'}</Badge>
        </div>

        {canInstallPrompt && (
          <div className={styles.settingRow}>
            <div>
              <h3>Cài ChessNoob về màn hình chính</h3>
              <p className={styles.desc}>Mở toàn màn hình như app thật, chạy mượt cả khi mất mạng.</p>
            </div>
            <Button size="sm" onClick={() => void triggerInstall()}>
              <Download size={15} /> Cài đặt ngay
            </Button>
          </div>
        )}
      </Card>
    </div>
  );
}
