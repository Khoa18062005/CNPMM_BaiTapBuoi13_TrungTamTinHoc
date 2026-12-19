import { Building2, Clock, Mail, MapPin, Phone, RefreshCw, Search, X } from 'lucide-react';

const QUICK_KEYWORDS = ['React', 'Node.js', 'Python', 'SQL', 'DevOps'];

export function HeroWorkbench({
  searchInput,
  activeQuery,
  onSearchInputChange,
  onSubmitSearch,
  center,
  onReloadCenter,
}) {
  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmitSearch();
    const section = document.getElementById('courses');
    if (section && searchInput.trim()) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="top" className="hero-band">
      <div className="container hero-grid">
        <div>
          <h1 className="hero-title">Khám phá chương trình đào tạo tin học thực chiến</h1>
          <p className="hero-lead">
            Tra cứu nhanh lịch khai giảng, học phí minh bạch và thông tin chi tiết từng khóa học lập
            trình trực tiếp từ máy chủ của trung tâm.
          </p>

          <form
            className="search-shell"
            role="search"
            aria-label="Tìm kiếm khóa học theo tên"
            onSubmit={handleSubmit}
          >
            <Search size={20} strokeWidth={2} className="search-icon" aria-hidden="true" />
            <label htmlFor="course-search-input" className="sr-only">
              Nhập tên khóa học cần tìm
            </label>
            <input
              id="course-search-input"
              type="text"
              className="search-input"
              placeholder="Tìm khóa học theo tên (VD: React, Node.js, Python)..."
              value={searchInput}
              onChange={(e) => onSearchInputChange(e.target.value)}
            />
            {searchInput && (
              <button
                type="button"
                className="search-clear-btn"
                onClick={() => onSearchInputChange('')}
                aria-label="Xóa từ khóa tìm kiếm"
              >
                <X size={16} strokeWidth={2} />
              </button>
            )}
            <button type="submit" className="search-submit-btn">
              Tìm khóa học
            </button>
          </form>

          <div className="quick-tags" aria-label="Từ khóa tìm nhanh">
            <span className="quick-tags-label">Tìm nhanh:</span>
            {QUICK_KEYWORDS.map((keyword) => {
              const isSelected = activeQuery.toLowerCase() === keyword.toLowerCase();
              return (
                <button
                  key={keyword}
                  type="button"
                  className={`quick-tag ${isSelected ? 'quick-tag--active' : ''}`}
                  onClick={() => onSearchInputChange(isSelected ? '' : keyword)}
                >
                  {keyword}
                </button>
              );
            })}
          </div>
        </div>

        <aside id="center-info" className="center-sheet" aria-label="Thông tin trung tâm">
          <div className="center-sheet-head">
            <h2 className="center-sheet-title">
              {center.data?.name || 'Thông tin trung tâm đào tạo'}
            </h2>
            <span className="endpoint-tag">GET /api/center</span>
          </div>

          {center.status === 'loading' && (
            <div className="skeleton-list" style={{ padding: '16px 0 4px' }}>
              <div className="skeleton-row" style={{ height: '42px' }} />
              <div className="skeleton-row" style={{ height: '42px' }} />
              <div className="skeleton-row" style={{ height: '42px' }} />
            </div>
          )}

          {center.status === 'error' && (
            <div className="state-panel" style={{ padding: '20px 8px 4px' }}>
              <p className="state-desc">
                {center.error?.message || 'Không thể tải thông tin trung tâm.'}
              </p>
              <button type="button" className="action-btn" onClick={onReloadCenter}>
                <RefreshCw size={15} strokeWidth={2} />
                Tải lại thông tin
              </button>
            </div>
          )}

          {center.status === 'success' && center.data && (
            <ul className="center-list">
              <li className="center-item">
                <span className="center-item-icon" aria-hidden="true">
                  <Building2 size={16} strokeWidth={1.75} />
                </span>
                <div className="center-item-content">
                  <span className="center-item-label">Đơn vị đào tạo</span>
                  <span className="center-item-value">{center.data.name}</span>
                </div>
              </li>

              <li className="center-item">
                <span className="center-item-icon" aria-hidden="true">
                  <MapPin size={16} strokeWidth={1.75} />
                </span>
                <div className="center-item-content">
                  <span className="center-item-label">Địa chỉ</span>
                  <span className="center-item-value">{center.data.address}</span>
                </div>
              </li>

              <li className="center-item">
                <span className="center-item-icon" aria-hidden="true">
                  <Phone size={16} strokeWidth={1.75} />
                </span>
                <div className="center-item-content">
                  <span className="center-item-label">Số điện thoại liên hệ</span>
                  <a
                    className="center-item-link tabular-nums"
                    href={`tel:${center.data.phone.replace(/\s+/g, '')}`}
                  >
                    {center.data.phone}
                  </a>
                </div>
              </li>

              <li className="center-item">
                <span className="center-item-icon" aria-hidden="true">
                  <Mail size={16} strokeWidth={1.75} />
                </span>
                <div className="center-item-content">
                  <span className="center-item-label">Email tư vấn</span>
                  <a className="center-item-link" href={`mailto:${center.data.email}`}>
                    {center.data.email}
                  </a>
                </div>
              </li>

              {center.data.workingHours && (
                <li className="center-item">
                  <span className="center-item-icon" aria-hidden="true">
                    <Clock size={16} strokeWidth={1.75} />
                  </span>
                  <div className="center-item-content">
                    <span className="center-item-label">Giờ làm việc</span>
                    <span className="center-item-value">{center.data.workingHours}</span>
                  </div>
                </li>
              )}
            </ul>
          )}
        </aside>
      </div>
    </section>
  );
}
