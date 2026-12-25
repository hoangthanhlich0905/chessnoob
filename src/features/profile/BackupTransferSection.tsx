import { useRef, useState, type ChangeEvent } from 'react';
import {
  BookOpen,
  Check,
  Copy,
  HardDriveDownload,
  RotateCcw,
  Share2,
  Upload,
} from 'lucide-react';
import {
  applyBackupImport,
  exportBackupJsonFile,
  generateCompactSyncCode,
  hasRollbackSnapshot,
  parseAndValidateBackup,
  restoreRollbackSnapshot,
  SYNC_CODE_MAX_CHARS,
  type ParsedBackupPreview,
} from '@engine/backup.service';
import { daysSinceIso, formatShortVietnameseDate } from '@engine/date.utils';
import { useProgress } from '@shared/hooks/progress-context';
import { Badge, Button, Card, Divider } from '@shared/components/ui/UiKit';
import styles from './ProfilePage.module.css';

export function BackupTransferSection() {
  const { settings, refreshAll } = useProgress();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [statusMsg, setStatusMsg] = useState<{ tone: 'ok' | 'warn' | 'err'; text: string } | null>(
    null,
  );
  const [syncCodeOut, setSyncCodeOut] = useState<string>('');
  const [pasteInput, setPasteInput] = useState<string>('');
  const [preview, setPreview] = useState<ParsedBackupPreview | null>(null);
  const [copied, setCopied] = useState(false);
  const [canRollback, setCanRollback] = useState(() => hasRollbackSnapshot());

  const daysSinceBackup = daysSinceIso(settings.lastBackupAt);
  const needsBackupReminder = daysSinceBackup === null || daysSinceBackup >= 14;

  const handleExportJson = async () => {
    try {
      const { filename, sharedViaNative } = await exportBackupJsonFile();
      await refreshAll();
      setStatusMsg({
        tone: 'ok',
        text: sharedViaNative
          ? `Đã mở menu Chia sẻ với file ${filename}. Bạn có thể gửi thẳng vào Zalo (Cloud của tôi) hoặc Google Drive!`
          : `Đã tải xuống file sao lưu ${filename}. Hãy giữ file này để chuyển sang điện thoại mới bất cứ lúc nào.`,
      });
    } catch {
      setStatusMsg({ tone: 'err', text: 'Không thể xuất file sao lưu lúc này.' });
    }
  };

  const handleGenerateSyncCode = async () => {
    try {
      const result = await generateCompactSyncCode();
      setSyncCodeOut(result.code);
      await refreshAll();

      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(result.code);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2200);
      }

      if (result.exceedsSafeLimit) {
        setStatusMsg({
          tone: 'warn',
          text: `Mã sao lưu dài ${result.charLength} ký tự (vượt ngưỡng an toàn ${SYNC_CODE_MAX_CHARS} ký tự của Zalo). Hãy ưu tiên dùng nút "Xuất & Chia sẻ file .json" để tránh bị cắt tin nhắn!`,
        });
      } else {
        setStatusMsg({
          tone: 'ok',
          text: `Đã sao chép Mã Sao Lưu gọn (${result.charLength} ký tự). Dán vào Zalo "Cloud của tôi" rồi dán sang máy mới!`,
        });
      }
    } catch {
      setStatusMsg({ tone: 'err', text: 'Không thể tạo Mã Sao Lưu.' });
    }
  };

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = parseAndValidateBackup(text);
      setPreview(parsed);
      setStatusMsg(null);
    } catch (err) {
      setPreview(null);
      setStatusMsg({
        tone: 'err',
        text: err instanceof Error ? err.message : 'File sao lưu không hợp lệ.',
      });
    }
  };

  const handleParsePaste = () => {
    try {
      const parsed = parseAndValidateBackup(pasteInput);
      setPreview(parsed);
      setStatusMsg(null);
    } catch (err) {
      setPreview(null);
      setStatusMsg({
        tone: 'err',
        text: err instanceof Error ? err.message : 'Mã sao lưu không hợp lệ.',
      });
    }
  };

  const handleConfirmImport = async (strategy: 'overwrite' | 'smart-merge') => {
    if (!preview) return;
    await applyBackupImport(preview.payload, strategy);
    await refreshAll();
    setPreview(null);
    setPasteInput('');
    setCanRollback(hasRollbackSnapshot());
    setStatusMsg({
      tone: 'ok',
      text:
        strategy === 'overwrite'
          ? 'Đã khôi phục toàn bộ tiến độ thành công! (Nếu chọn nhầm file, bạn có thể bấm nút Hoàn tác bên dưới.)'
          : 'Đã gộp tiến độ thông minh thành công — giữ mức tinh thông cao nhất & thẻ FSRS mới nhất giữa 2 thiết bị!',
    });
  };

  const handleRollback = async () => {
    const ok = await restoreRollbackSnapshot();
    if (ok) {
      await refreshAll();
      setCanRollback(false);
      setStatusMsg({ tone: 'ok', text: 'Đã hoàn tác về đúng trạng thái trước lần khôi phục vừa rồi.' });
    }
  };

  return (
    <Card>
      <div className={styles.sectionTitle}>
        <div className={styles.titleLeft}>
          <HardDriveDownload size={19} color="var(--accent-primary)" />
          <h2>Sao lưu & Chuyển sang điện thoại khác</h2>
        </div>
        {needsBackupReminder ? (
          <Badge tone="gold">
            {daysSinceBackup === null ? 'Chưa từng sao lưu' : `${daysSinceBackup} ngày chưa sao lưu`}
          </Badge>
        ) : (
          <Badge tone="accent">Đã sao lưu gần đây</Badge>
        )}
      </div>

      <p className={styles.desc}>
        Tiến độ được giữ nguyên 100% qua mọi bản cập nhật lớn trên máy hiện tại. Khi muốn đổi điện thoại hoặc đồng bộ với máy tính, chỉ cần xuất 1 chạm bên dưới:
      </p>

      {/* Export Controls */}
      <div className={styles.actionRow}>
        <Button onClick={() => void handleExportJson()}>
          <Share2 size={16} />
          Xuất & Chia sẻ file .json
        </Button>
        <Button variant="secondary" onClick={() => void handleGenerateSyncCode()}>
          {copied ? <Check size={16} /> : <Copy size={16} />}
          {copied ? 'Đã sao chép Mã' : 'Sao chép Mã nhanh'}
        </Button>
      </div>

      {syncCodeOut && (
        <div style={{ marginTop: '10px' }}>
          <textarea
            className={styles.textarea}
            readOnly
            value={syncCodeOut}
            aria-label="Mã sao lưu đã tạo"
            onFocus={(e) => e.currentTarget.select()}
          />
        </div>
      )}

      <Divider />

      {/* Import Controls */}
      <h3 style={{ marginBottom: '8px' }}>Nhập tiến độ từ máy cũ</h3>
      <input
        ref={fileInputRef}
        type="file"
        accept=".json,application/json"
        style={{ display: 'none' }}
        onChange={(e) => void handleFileChange(e)}
      />

      <div className={styles.actionRow} style={{ marginTop: '6px' }}>
        <Button variant="secondary" size="sm" onClick={() => fileInputRef.current?.click()}>
          <Upload size={15} /> Chọn file .json từ máy
        </Button>
        {canRollback && (
          <Button variant="ghost" size="sm" onClick={() => void handleRollback()}>
            <RotateCcw size={15} /> Hoàn tác lần khôi phục vừa rồi
          </Button>
        )}
      </div>

      <div style={{ marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <textarea
          className={styles.textarea}
          placeholder="Hoặc dán Mã Sao Lưu (bắt đầu bằng CN1:...) hoặc nội dung file JSON vào đây..."
          value={pasteInput}
          onChange={(e) => setPasteInput(e.target.value)}
        />
        {pasteInput.trim().length > 0 && (
          <div>
            <Button size="sm" variant="secondary" onClick={handleParsePaste}>
              Kiểm tra & Xem trước dữ liệu
            </Button>
          </div>
        )}
      </div>

      {/* Preview Card before applying */}
      {preview && (
        <div className={styles.previewBox}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3>Xem trước bản sao lưu</h3>
            <Badge tone="accent">Schema v{preview.schemaVersion}</Badge>
          </div>
          <p className={styles.desc}>
            Tạo lúc: <strong>{formatShortVietnameseDate(preview.exportedAt)}</strong>
          </p>
          <p className={styles.desc}>
            Chuỗi ngày: <strong className="mono">{preview.streakCount}</strong> • Bài đã học:{' '}
            <strong className="mono">{preview.masteryCount}</strong> • Thẻ FSRS:{' '}
            <strong className="mono">{preview.fsrsCount}</strong> • Sổ hậu kiểm:{' '}
            <strong className="mono">{preview.mistakeCount}</strong>
          </p>
          <div className={styles.actionRow} style={{ marginTop: '4px' }}>
            <Button size="sm" onClick={() => void handleConfirmImport('smart-merge')}>
              Gộp thông minh (Khuyên dùng)
            </Button>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => void handleConfirmImport('overwrite')}
            >
              Khôi phục ghi đè toàn bộ
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setPreview(null)}>
              Hủy
            </Button>
          </div>
        </div>
      )}

      {statusMsg && (
        <div
          role="status"
          className={`${styles.feedbackBanner} ${
            statusMsg.tone === 'ok'
              ? styles.feedbackOk
              : statusMsg.tone === 'warn'
                ? styles.feedbackWarn
                : styles.feedbackErr
          }`}
        >
          {statusMsg.text}
        </div>
      )}

      {/* Built-in 3-Step Vietnamese Transfer Guide */}
      <details className={styles.guideDetails}>
        <summary className={styles.guideSummary}>
          <BookOpen size={16} color="var(--accent-primary)" />
          <span>Hướng dẫn chuyển tiến độ sang điện thoại khác (3 bước)</span>
        </summary>
        <ol className={styles.guideSteps}>
          <li>
            <strong>Trên điện thoại cũ:</strong> Bấm nút <strong>Xuất & Chia sẻ file .json</strong> ở trên
            (khuyên dùng vì giữ trọn 100% dữ liệu) hoặc bấm <strong>Sao chép Mã nhanh</strong>.
          </li>
          <li>
            <strong>Gửi sang máy mới:</strong> Chọn gửi file/mã đó vào <strong>Zalo (Cloud của tôi)</strong>,{' '}
            <strong>Google Drive</strong>, <strong>Telegram (Saved Messages)</strong> hoặc bắn qua{' '}
            <strong>Quick Share</strong>.
          </li>
          <li>
            <strong>Trên điện thoại mới:</strong> Mở link ChessNoob bằng Chrome ➔ bấm <strong>3 chấm ➔ Cài đặt ứng dụng</strong>,
            vào lại mục <strong>Hồ sơ ➔ Sao lưu & Chuyển máy</strong> ➔ bấm <strong>Chọn file .json</strong> (hoặc dán Mã) ➔ kiểm tra thẻ Xem trước rồi bấm{' '}
            <strong>Gộp thông minh</strong> hoặc <strong>Khôi phục ghi đè toàn bộ</strong> là xong!
          </li>
        </ol>
      </details>
    </Card>
  );
}
