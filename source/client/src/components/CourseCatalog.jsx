import { useState } from 'react';
import { AlertCircle, ArrowRight, Clock, RefreshCw, RotateCcw, SearchX } from 'lucide-react';
import { formatCourseCode, formatDuration, formatTuition } from '@/utils/format';

const FILTER_OPTIONS = [
  { key: 'all', label: 'Tất cả khóa học' },
  { key: 'open', label: 'Đang mở lớp' },
  { key: 'closed', label: 'Tạm đóng' },
];

export function CourseCatalog({
  coursesState,
  statusFilter,
  onStatusFilterChange,
  activeQuery,
  onResetFilters,
  onReloadCourses,
  selectedCourseId,
  onOpenCourseDetail,
}) {
  const [lookupId, setLookupId] = useState('');

  const handleLookupSubmit = (event) => {
    event.preventDefault();
    if (!lookupId.trim()) return;
    onOpenCourseDetail(lookupId.trim());
  };

  return (
    <section id="courses" className="catalog-section" aria-labelledby="catalog-heading">
      <div className="container">
        <div className="catalog-header">
          <div>
            <h2 id="catalog-heading" className="catalog-title">
              Danh mục khóa học
            </h2>
            <p className="catalog-subtitle">
              Chọn bộ lọc trạng thái mở lớp, tìm theo tên hoặc bấm vào từng khóa học để xem chi tiết
              từ Backend.
            </p>
          </div>
        </div>

        <div className="catalog-controls">
          <div className="segmented" role="group" aria-label="Lọc theo trạng thái mở lớp">
            {FILTER_OPTIONS.map((option) => {
              const isActive = statusFilter === option.key;
              return (
                <button
                  key={option.key}
                  type="button"
                  className={`segment-btn ${isActive ? 'segment-btn--active' : ''}`}
                  aria-pressed={isActive}
                  onClick={() => onStatusFilterChange(option.key)}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          <div className="controls-right">
            <form
              className="id-lookup-form"
              onSubmit={handleLookupSubmit}
              aria-label="Tra cứu nhanh khóa học theo mã ID"
            >
              <label htmlFor="quick-id-lookup" className="id-lookup-label">
                Tra mã ID:
              </label>
              <input
                id="quick-id-lookup"
                type="text"
                inputMode="numeric"
                className="id-lookup-input"
                placeholder="VD: 1, 999"
                value={lookupId}
                onChange={(e) => setLookupId(e.target.value)}
              />
              <button type="submit" className="id-lookup-btn">
                Xem
              </button>
            </form>
          </div>
        </div>

        <div className="meta-strip">
          <span className="meta-count tabular-nums">
            {coursesState.status === 'loading' ? (
              'Đang tải dữ liệu khóa học...'
            ) : (
              <>
                Hiển thị <strong>{coursesState.total}</strong> khóa học
                {activeQuery ? (
                  <>
                    {' '}
                    cho từ khóa <strong>&ldquo;{activeQuery}&rdquo;</strong>
                  </>
                ) : null}
              </>
            )}
          </span>
          <span className="endpoint-tag">{coursesState.activeEndpoint}</span>
        </div>

        <div className="course-ledger">
          <div className="ledger-head" aria-hidden="true">
            <span>Mã</span>
            <span>Khóa học</span>
            <span>Thời lượng</span>
            <span>Học phí</span>
            <span>Trạng thái</span>
            <span>Chi tiết</span>
          </div>

          {coursesState.status === 'loading' && (
            <div className="skeleton-list" aria-busy="true" aria-label="Đang tải khóa học">
              <div className="skeleton-row" />
              <div className="skeleton-row" />
              <div className="skeleton-row" />
              <div className="skeleton-row" />
            </div>
          )}

          {coursesState.status === 'error' && (
            <div className="state-panel" role="alert">
              <span className="state-icon state-icon--error" aria-hidden="true">
                <AlertCircle size={24} strokeWidth={1.75} />
              </span>
              <h3 className="state-title">Không thể tải danh sách khóa học</h3>
              <p className="state-desc">
                {coursesState.error?.message ||
                  'Kết nối tới máy chủ gặp sự cố. Vui lòng thử lại sau giây lát.'}
              </p>
              <button type="button" className="action-btn" onClick={() => onReloadCourses()}>
                <RefreshCw size={16} strokeWidth={2} />
                Thử kết nối lại
              </button>
            </div>
          )}

          {coursesState.status === 'success' && coursesState.items.length === 0 && (
            <div className="state-panel">
              <span className="state-icon" aria-hidden="true">
                <SearchX size={24} strokeWidth={1.75} />
              </span>
              <h3 className="state-title">Không tìm thấy khóa học phù hợp</h3>
              <p className="state-desc">
                {activeQuery
                  ? `Chưa có khóa học nào chứa từ khóa "${activeQuery}" trong bộ lọc hiện tại.`
                  : 'Hiện không có khóa học nào thuộc trạng thái này.'}
              </p>
              <button type="button" className="action-btn" onClick={onResetFilters}>
                <RotateCcw size={16} strokeWidth={2} />
                Hiển thị tất cả khóa học
              </button>
            </div>
          )}

          {coursesState.status === 'success' && coursesState.items.length > 0 && (
            <ul className="ledger-list">
              {coursesState.items.map((course) => {
                const isSelected = String(selectedCourseId) === String(course.id);
                return (
                  <li
                    key={course.id}
                    className={`ledger-row ${isSelected ? 'ledger-row--selected' : ''}`}
                  >
                    <span className="course-code tabular-nums">{formatCourseCode(course.id)}</span>

                    <div className="course-main">
                      <h3 className="course-name">{course.courseName}</h3>
                      <p className="course-desc">{course.description}</p>
                    </div>

                    <span className="course-metric tabular-nums">
                      <Clock
                        size={15}
                        strokeWidth={1.75}
                        className="course-metric-icon"
                        aria-hidden="true"
                      />
                      {formatDuration(course.duration)}
                    </span>

                    <span className="course-tuition tabular-nums">
                      {formatTuition(course.tuition)}
                    </span>

                    <span
                      className={`status-badge ${
                        course.status ? 'status-badge--open' : 'status-badge--closed'
                      }`}
                    >
                      <span className="status-dot" aria-hidden="true" />
                      {course.status ? 'Đang mở lớp' : 'Tạm đóng'}
                    </span>

                    <button
                      type="button"
                      className="detail-btn"
                      onClick={() => onOpenCourseDetail(course.id)}
                    >
                      Xem chi tiết
                      <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
