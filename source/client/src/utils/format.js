const vndFormatter = new Intl.NumberFormat('vi-VN', {
  style: 'currency',
  currency: 'VND',
  maximumFractionDigits: 0,
});

export function formatTuition(amount) {
  if (typeof amount !== 'number' || Number.isNaN(amount)) {
    return 'Liên hệ';
  }
  return vndFormatter.format(amount);
}

export function formatDuration(hours) {
  if (typeof hours !== 'number' || Number.isNaN(hours)) {
    return '—';
  }
  return `${hours} giờ`;
}

export function formatCourseCode(id) {
  return `#${String(id).padStart(2, '0')}`;
}

export function formatUptime(seconds) {
  if (typeof seconds !== 'number' || seconds < 0) {
    return '—';
  }
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  if (hrs > 0) return `${hrs}g ${mins}p`;
  if (mins > 0) return `${mins}p ${secs}s`;
  return `${secs}s`;
}
