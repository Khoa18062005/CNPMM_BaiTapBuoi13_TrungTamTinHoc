import { useCallback, useEffect, useRef, useState } from 'react';
import { fetchHealth } from '@/services/healthService';
import { fetchCenterInfo } from '@/services/centerService';
import { fetchCourseById, fetchCourses, searchCoursesByName } from '@/services/courseService';

export function useCenterPortal() {
  const [health, setHealth] = useState({ status: 'loading', data: null, message: '', error: null });
  const [center, setCenter] = useState({ status: 'loading', data: null, error: null });
  const [coursesState, setCoursesState] = useState({
    status: 'loading',
    items: [],
    total: 0,
    activeEndpoint: 'GET /api/courses',
    error: null,
  });

  const [statusFilter, setStatusFilter] = useState('all'); // 'all' | 'open' | 'closed'
  const [searchInput, setSearchInput] = useState('');
  const [activeQuery, setActiveQuery] = useState('');

  const [detailState, setDetailState] = useState({
    open: false,
    status: 'idle', // 'idle' | 'loading' | 'success' | 'error'
    requestedId: null,
    course: null,
    error: null,
  });

  const detailAbortRef = useRef(null);

  const loadHealth = useCallback(async () => {
    setHealth((prev) => ({ ...prev, status: 'loading', error: null }));
    try {
      const res = await fetchHealth();
      setHealth({
        status: 'online',
        data: res.data,
        message: res.message,
        error: null,
      });
    } catch (err) {
      setHealth({
        status: 'offline',
        data: null,
        message: '',
        error: err,
      });
    }
  }, []);

  const loadCenter = useCallback(async () => {
    setCenter((prev) => ({ ...prev, status: 'loading', error: null }));
    try {
      const res = await fetchCenterInfo();
      setCenter({
        status: 'success',
        data: res.data,
        error: null,
      });
    } catch (err) {
      setCenter({
        status: 'error',
        data: null,
        error: err,
      });
    }
  }, []);

  // Debounce searchInput -> activeQuery
  useEffect(() => {
    const timer = setTimeout(() => {
      setActiveQuery(searchInput.trim());
    }, 260);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const loadCourses = useCallback(
    async ({ signal } = {}) => {
      setCoursesState((prev) => ({ ...prev, status: 'loading', error: null }));
      try {
        let res;
        let endpointLabel;

        if (activeQuery) {
          res = await searchCoursesByName(activeQuery, { signal });
          endpointLabel = `GET /api/courses/search?name=${activeQuery}`;
        } else {
          res = await fetchCourses({ status: statusFilter }, { signal });
          endpointLabel =
            statusFilter === 'open'
              ? 'GET /api/courses?status=true'
              : statusFilter === 'closed'
                ? 'GET /api/courses?status=false'
                : 'GET /api/courses';
        }

        let items = Array.isArray(res.data) ? res.data : [];
        if (activeQuery && statusFilter !== 'all') {
          const wantOpen = statusFilter === 'open';
          items = items.filter((course) => course.status === wantOpen);
        }

        setCoursesState({
          status: 'success',
          items,
          total: items.length,
          activeEndpoint: endpointLabel,
          error: null,
        });
      } catch (err) {
        if (err.name === 'AbortError') return;
        setCoursesState((prev) => ({
          ...prev,
          status: 'error',
          items: [],
          total: 0,
          error: err,
        }));
      }
    },
    [activeQuery, statusFilter]
  );

  // Initial load for health & center
  useEffect(() => {
    loadHealth();
    loadCenter();
  }, [loadHealth, loadCenter]);

  // Reload courses whenever query or filter changes
  useEffect(() => {
    const controller = new AbortController();
    loadCourses({ signal: controller.signal });
    return () => controller.abort();
  }, [loadCourses]);

  const openCourseDetail = useCallback(async (id) => {
    if (detailAbortRef.current) {
      detailAbortRef.current.abort();
    }
    const controller = new AbortController();
    detailAbortRef.current = controller;

    setDetailState({
      open: true,
      status: 'loading',
      requestedId: String(id),
      course: null,
      error: null,
    });

    try {
      const res = await fetchCourseById(id, { signal: controller.signal });
      setDetailState({
        open: true,
        status: 'success',
        requestedId: String(id),
        course: res.data,
        error: null,
      });
    } catch (err) {
      if (err.name === 'AbortError') return;
      setDetailState({
        open: true,
        status: 'error',
        requestedId: String(id),
        course: null,
        error: err,
      });
    }
  }, []);

  const closeCourseDetail = useCallback(() => {
    if (detailAbortRef.current) {
      detailAbortRef.current.abort();
    }
    setDetailState((prev) => ({ ...prev, open: false }));
  }, []);

  const resetFilters = useCallback(() => {
    setSearchInput('');
    setActiveQuery('');
    setStatusFilter('all');
  }, []);

  const submitSearchNow = useCallback(() => {
    setActiveQuery(searchInput.trim());
  }, [searchInput]);

  return {
    health,
    center,
    coursesState,
    statusFilter,
    setStatusFilter,
    searchInput,
    setSearchInput,
    activeQuery,
    submitSearchNow,
    resetFilters,
    detailState,
    openCourseDetail,
    closeCourseDetail,
    reloadHealth: loadHealth,
    reloadCenter: loadCenter,
    reloadCourses: loadCourses,
  };
}
