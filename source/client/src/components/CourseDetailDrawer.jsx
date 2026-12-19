import { useEffect, useRef } from 'react';
import { AlertCircle, Mail, Phone, X } from 'lucide-react';
import { formatCourseCode, formatDuration, formatTuition } from '@/utils/format';

export function CourseDetailDrawer({ detailState, centerData, onClose, onInspectId }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!detailState.open) return undefined;

    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [detailState.open, onClose]);

  if (!detailState.open) {
    return null;
  }

  const { status, requestedId, course, error } = detailState;

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-course-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="drawer-panel">
        <div className="drawer-header">
          <span className="endpoint-tag">GET /api/courses/{requestedId}</span>
          <button
            ref={closeButtonRef}
            type="button"
            className="drawer-close-btn"
            onClick={onClose}
            aria-label="Đóng chi tiết khóa học"
          >
            <X size={18} strokeWidth={2} />
          </button>
        </div>

        <div className="drawer-body">
          {status === 'loading' && (
            <div className="skeleton-list" style={{ padding: 0 }}>
              <div className="skeleton-row" style={{ height: '32px', width: '55%' }} />
              <div className="skeleton-row" style={{ height: '90px' }} />
              <div className="skeleton-row" style={{ height: '120px' }} />
            </div>
          )}

          {status === 'error' && (
            <div className="state-panel" style={{ padding: '24px 8px' }} role="alert">
              <span className="state-icon state-icon--error" aria-hidden="true">
                <AlertCircle size={24} strokeWidth={1.75} />
              </span>
              <h3 id="drawer-course-title" className="state-title">
                {error?.status === 404
                  ? 'Không tìm thấy khóa học'
                  : error?.status === 400
                    ? 'Mã khóa học không hợp lệ'
                    : 'Không thể tải chi tiết khóa học'}
              </h3>
              <p className="state-desc">
                {error?.message || 'Yêu cầu lấy thông tin khóa học thất bại.'}
              </p>
              {error?.status ? (
                <span className="endpoint-tag">
                  HTTP {error.status} · {error.code}
                </span>
              ) : null}
            </div>
          )}

          {status === 'success' && course && (
            <>
              <div className="drawer-course-head">
                <div className="drawer-badges">
                  <span className="course-code tabular-nums">{formatCourseCode(course.id)}</span>
                  <span
                    className={`status-badge ${
                      course.status ? 'status-badge--open' : 'status-badge--closed'
                    }`}
                  >
                    <span className="status-dot" aria-hidden="true" />
                    {course.status ? 'Đang mở lớp' : 'Tạm đóng'}
                  </span>
                </div>

                <h2 id="drawer-course-title" className="drawer-title">
                  {course.courseName}
                </h2>
              </div>

              <p className="drawer-description">{course.description}</p>

              <div className="detail-facts">
                <div className="detail-fact">
                  <span className="detail-fact-label">Thời lượng học</span>
                  <span className="detail-fact-value tabular-nums">
                    {formatDuration(course.duration)}
                  </span>
                </div>
                <div className="detail-fact">
                  <span className="detail-fact-label">Học phí trọn khóa</span>
                  <span className="detail-fact-value detail-fact-value--price tabular-nums">
                    {formatTuition(course.tuition)}
                  </span>
                </div>
                <div className="detail-fact">
                  <span className="detail-fact-label">Mã khóa học</span>
                  <span className="detail-fact-value tabular-nums">ID #{course.id}</span>
                </div>
                <div className="detail-fact">
                  <span className="detail-fact-label">Tình trạng tuyển sinh</span>
                  <span className="detail-fact-value">
                    {course.status ? 'Đang nhận học viên' : 'Tạm ngưng nhận lớp'}
                  </span>
                </div>
              </div>

              {centerData && (
                <div className="contact-cta-box">
                  <h3 className="contact-cta-title">Đăng ký tư vấn khóa học này</h3>
                  <p className="contact-cta-desc">
                    Liên hệ trực tiếp bộ phận tuyển sinh {centerData.name} để nhận lịch khai giảng
                    gần nhất.
                  </p>
                  <div className="contact-cta-actions">
                    <a
                      href={`tel:${centerData.phone.replace(/\s+/g, '')}`}
                      className="cta-primary tabular-nums"
                    >
                      <Phone size={15} strokeWidth={2} />
                      Gọi {centerData.phone}
                    </a>
                    <a
                      href={`mailto:${centerData.email}?subject=${encodeURIComponent(
                        `Tư vấn khóa học: ${course.courseName}`
                      )}`}
                      className="cta-secondary"
                    >
                      <Mail size={15} strokeWidth={2} />
                      Gửi email
                    </a>
                  </div>
                </div>
              )}
            </>
          )}

          <div className="drawer-tester">
            <span className="drawer-tester-label">Thử gọi nhanh GET /api/courses/:id</span>
            <div className="drawer-tester-chips">
              <button type="button" className="tester-chip" onClick={() => onInspectId(1)}>
                ID #1
              </button>
              <button type="button" className="tester-chip" onClick={() => onInspectId(2)}>
                ID #2
              </button>
              <button type="button" className="tester-chip" onClick={() => onInspectId(5)}>
                ID #5 (Tạm đóng)
              </button>
              <button type="button" className="tester-chip" onClick={() => onInspectId(999)}>
                ID #999 (404)
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
