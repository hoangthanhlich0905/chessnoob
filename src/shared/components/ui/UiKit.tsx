import type { ButtonHTMLAttributes, ReactNode } from 'react';
import styles from './UiKit.module.css';

export function Card({
  children,
  compact = false,
  className = '',
}: {
  children: ReactNode;
  compact?: boolean;
  className?: string;
}) {
  return (
    <div className={`${styles.card} ${compact ? styles.cardCompact : ''} ${className}`}>
      {children}
    </div>
  );
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'md' | 'sm';
  fullWidth?: boolean;
}

export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  type = 'button',
  ...rest
}: ButtonProps) {
  const variantClass =
    variant === 'primary'
      ? styles.btnPrimary
      : variant === 'secondary'
        ? styles.btnSecondary
        : variant === 'danger'
          ? styles.btnDanger
          : styles.btnGhost;

  return (
    <button
      type={type}
      className={`${styles.btn} ${variantClass} ${size === 'sm' ? styles.btnSm : ''} ${
        fullWidth ? styles.btnFull : ''
      } ${className}`}
      {...rest}
    />
  );
}

export function ProgressBar({
  value,
  tone = 'accent',
  ariaLabel,
}: {
  value: number;
  tone?: 'accent' | 'gold';
  ariaLabel?: string;
}) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div
      className={styles.progressTrack}
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={ariaLabel}
    >
      <div
        className={`${styles.progressFill} ${tone === 'gold' ? styles.progressGold : ''}`}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}

export function Badge({
  children,
  tone = 'neutral',
}: {
  children: ReactNode;
  tone?: 'neutral' | 'accent' | 'gold' | 'err';
}) {
  const toneClass =
    tone === 'accent'
      ? styles.badgeAccent
      : tone === 'gold'
        ? styles.badgeGold
        : tone === 'err'
          ? styles.badgeErr
          : styles.badgeNeutral;
  return <span className={`${styles.badge} ${toneClass}`}>{children}</span>;
}

export function ModalSheet({
  open,
  onClose,
  ariaLabel,
  children,
}: {
  open: boolean;
  onClose: () => void;
  ariaLabel: string;
  children: ReactNode;
}) {
  if (!open) return null;
  return (
    <div
      className={styles.modalBackdrop}
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
      onClick={onClose}
    >
      <div className={styles.modalSheet} onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>
  );
}

export function Divider() {
  return <div className={styles.divider} />;
}
