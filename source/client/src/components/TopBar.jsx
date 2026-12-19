import { RefreshCw } from 'lucide-react';
import { formatUptime } from '@/utils/format';

export function TopBar({ health, onReloadHealth }) {
  const isOnline = health.status === 'online';
  const isOffline = health.status === 'offline';
  const isLoading = health.status === 'loading';

  const statusText = isLoading ? 'Đang kiểm tra...' : isOnline ? 'Server hoạt động' : 'Mất kết nối';

  return (
    <header className="topbar">
      <div className="container topbar-inner">
        <a href="#top" className="brand">
          <svg className="brand-mark" viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <rect width="64" height="64" rx="16" fill="#0D5CE5" />
            <path d="M16 22H48V29H35.5V48H28.5V29H16V22Z" fill="#FFFFFF" />
            <circle cx="46" cy="43" r="6" fill="#FFB830" />
          </svg>
          <span className="brand-name">TechNova Academy</span>
        </a>

        <nav className="topbar-nav" aria-label="Điều hướng chính">
          <a href="#courses" className="nav-link">
            Danh sách khóa học
          </a>
          <a href="#center-info" className="nav-link">
            Thông tin trung tâm
          </a>
        </nav>

        <button
          type="button"
          className={`health-pill ${
            isOnline ? 'health-pill--online' : isOffline ? 'health-pill--offline' : ''
          }`}
          onClick={onReloadHealth}
          title="Gọi lại GET /health để kiểm tra trạng thái Backend"
          aria-live="polite"
        >
          <span className="health-dot" aria-hidden="true" />
          <span>{statusText}</span>
          {isOnline && health.data?.uptime !== undefined && (
            <span className="health-meta tabular-nums">{formatUptime(health.data.uptime)}</span>
          )}
          <RefreshCw
            size={14}
            strokeWidth={2}
            className={isLoading ? 'spin' : ''}
            aria-hidden="true"
          />
        </button>
      </div>
    </header>
  );
}
