import { env } from '@/config/env';

export function Footer({ centerData }) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span>
          {centerData?.name || 'Trung tâm Đào tạo Tin học TechNova Academy'} — Cổng tra cứu khóa học
        </span>
        {env.apiBaseUrl ? (
          <a
            href={`${env.apiBaseUrl}/health`}
            target="_blank"
            rel="noreferrer"
            className="footer-api-link"
          >
            API: {env.displayEndpoint}
          </a>
        ) : (
          <span className="footer-api-link">API: {env.displayEndpoint}</span>
        )}
      </div>
    </footer>
  );
}
