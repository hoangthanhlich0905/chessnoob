import type { ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import {
  BarChart3,
  BookOpen,
  ClipboardCheck,
  Compass,
  Flame,
  Moon,
  RefreshCw,
  Sun,
} from 'lucide-react';
import { useProgress } from '@shared/hooks/progress-context';
import { Button } from './ui/UiKit';
import styles from './AppShell.module.css';

interface AppShellProps {
  children: ReactNode;
  needRefresh?: boolean;
  onReloadPwa?: () => void;
}

const NAV_ITEMS = [
  { to: '/', label: 'Lộ trình', icon: Compass, end: true },
  { to: '/openings', label: 'Khai cuộc', icon: BookOpen, end: false },
  { to: '/exam', label: 'Giải Đề', icon: ClipboardCheck, end: false },
  { to: '/review', label: 'Ôn tập', icon: RefreshCw, end: false },
  { to: '/profile', label: 'Hồ sơ', icon: BarChart3, end: false },
];

function BrandEmblem() {
  return (
    <span className={styles.brandMark} aria-hidden="true">
      <svg viewBox="0 0 32 32" width="28" height="28" fill="none">
        <rect width="32" height="32" rx="7" fill="#2C7A57" />
        <path d="M13 8.5L14.5 6.5L16 8L17.5 6.5L19 8.5H13Z" fill="#E5A93C" />
        <path
          d="M11 24.5H21.5C21.5 22.8 20.6 22 19.6 21.8C20.2 19.3 20.4 15.8 18.6 13.3C17.4 11.7 15.4 10.8 13.3 10.8L12.6 12.1L10.3 15.1C9.9 15.7 10.1 16.5 10.7 16.9L12.1 17.5C12.7 17.8 13.4 17.6 13.8 17.1L14.7 15.8C15.1 17.2 14.3 18.7 13.2 19.8C12 21 11 22.4 11 24.5Z"
          fill="#F7F5F0"
        />
        <rect x="10" y="25.2" width="12.5" height="2" rx="1" fill="#F7F5F0" />
      </svg>
    </span>
  );
}

export function AppShell({ children, needRefresh = false, onReloadPwa }: AppShellProps) {
  const { settings, dueReviewCount, patchSettings } = useProgress();

  const toggleTheme = () => {
    void patchSettings({ theme: settings.theme === 'light' ? 'dark' : 'light' });
  };

  return (
    <div className={styles.shell}>
      {/* Desktop 224px Fixed Sidebar */}
      <aside className={styles.sidebar} aria-label="Điều hướng chính">
        <div className={styles.sidebarBrand}>
          <NavLink to="/" className={styles.brand}>
            <BrandEmblem />
            <span>ChessNoob</span>
          </NavLink>
        </div>

        <nav className={styles.sidebarNav}>
          {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `${styles.sidebarLink} ${isActive ? styles.sidebarLinkActive : ''}`
              }
            >
              <span className={styles.sidebarLinkLeft}>
                <Icon size={19} strokeWidth={1.8} />
                <span>{label}</span>
              </span>
              {to === '/review' && dueReviewCount > 0 && (
                <span className={`${styles.sidebarCount} mono`}>{dueReviewCount}</span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className={styles.sidebarFooter}>
          <div className={styles.sidebarFooterRow}>
            <span className={styles.streakPill} title="Chuỗi ngày học liên tiếp">
              <Flame size={15} strokeWidth={2.1} />
              <span className="mono">{settings.streakCount}</span>
              <span>ngày</span>
            </span>
            <button
              type="button"
              className={styles.iconBtn}
              onClick={toggleTheme}
              aria-label={settings.theme === 'light' ? 'Chuyển sang giao diện tối' : 'Chuyển sang giao diện sáng'}
              title={settings.theme === 'light' ? 'Giao diện Tối dịu mắt' : 'Giao diện Sáng giấy ấm'}
            >
              {settings.theme === 'light' ? (
                <Moon size={18} strokeWidth={1.8} />
              ) : (
                <Sun size={18} strokeWidth={1.8} />
              )}
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Slim Top Header */}
      <header className={styles.mobileHeader}>
        <NavLink to="/" className={styles.brand}>
          <BrandEmblem />
          <span>ChessNoob</span>
        </NavLink>

        <div className={styles.headerActions}>
          <span className={styles.streakPill} title="Chuỗi ngày học liên tiếp">
            <Flame size={14} strokeWidth={2.2} />
            <span className="mono">{settings.streakCount}</span>
          </span>
          <button
            type="button"
            className={styles.iconBtn}
            onClick={toggleTheme}
            aria-label={settings.theme === 'light' ? 'Chuyển sang giao diện tối' : 'Chuyển sang giao diện sáng'}
          >
            {settings.theme === 'light' ? (
              <Moon size={18} strokeWidth={1.8} />
            ) : (
              <Sun size={18} strokeWidth={1.8} />
            )}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className={styles.main}>
        {needRefresh && onReloadPwa && (
          <div className={styles.updateToast} role="status">
            <span>Đã có bản cập nhật mới của ChessNoob (giữ nguyên 100% tiến độ).</span>
            <Button size="sm" onClick={onReloadPwa}>
              Tải lại ngay
            </Button>
          </div>
        )}
        {children}
      </main>

      {/* Mobile Bottom Navigation Bar */}
      <nav className={styles.bottomNav} aria-label="Điều hướng đáy">
        {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `${styles.navItem} ${isActive ? styles.navItemActive : ''}`
            }
          >
            <Icon size={20} strokeWidth={1.8} />
            <span>{label}</span>
            {to === '/review' && dueReviewCount > 0 && (
              <span className={`${styles.navBadge} mono`}>{dueReviewCount}</span>
            )}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
