import type { PromotionPiece, Side, Square } from '@models/chess.types';
import styles from './PromotionPicker.module.css';

interface PromotionPickerProps {
  side: Side;
  orientation: Side;
  targetSquare: Square;
  onSelect: (piece: PromotionPiece) => void;
  onCancel: () => void;
}

const PIECES: Array<{ code: PromotionPiece; whiteGlyph: string; blackGlyph: string; label: string }> = [
  { code: 'q', whiteGlyph: '♕', blackGlyph: '♛', label: 'Hậu' },
  { code: 'r', whiteGlyph: '♖', blackGlyph: '♜', label: 'Xe' },
  { code: 'b', whiteGlyph: '♗', blackGlyph: '♝', label: 'Tượng' },
  { code: 'n', whiteGlyph: '♘', blackGlyph: '♞', label: 'Mã' },
];

export function PromotionPicker({
  side,
  orientation,
  targetSquare,
  onSelect,
  onCancel,
}: PromotionPickerProps) {
  const fileIndex = targetSquare.charCodeAt(0) - 'a'.charCodeAt(0); // 0..7
  const visualCol = orientation === 'white' ? fileIndex : 7 - fileIndex;
  const leftPercent = Math.min(93.75, Math.max(6.25, (visualCol + 0.5) * 12.5));
  const alignBottom = (side === 'white' && orientation === 'black') || (side === 'black' && orientation === 'white');

  return (
    <div
      className={styles.overlay}
      role="dialog"
      aria-label="Chọn quân phong cấp"
      onClick={onCancel}
    >
      <div
        className={`${styles.column} ${alignBottom ? styles.columnBottom : ''}`}
        style={{ left: `${leftPercent}%` }}
        onClick={(e) => e.stopPropagation()}
      >
        {PIECES.map((p) => (
          <button
            key={p.code}
            type="button"
            className={styles.pieceBtn}
            aria-label={`Phong ${p.label}`}
            title={`Phong ${p.label}`}
            onClick={() => onSelect(p.code)}
          >
            <span className={styles.pieceGlyph}>
              {side === 'white' ? p.whiteGlyph : p.blackGlyph}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
