import { useCenterPortal } from '@/hooks/useCenterPortal';
import { TopBar } from '@/components/TopBar';
import { HeroWorkbench } from '@/components/HeroWorkbench';
import { CourseCatalog } from '@/components/CourseCatalog';
import { CourseDetailDrawer } from '@/components/CourseDetailDrawer';
import { Footer } from '@/components/Footer';

export default function App() {
  const portal = useCenterPortal();

  return (
    <>
      <TopBar health={portal.health} onReloadHealth={portal.reloadHealth} />

      <main>
        <HeroWorkbench
          searchInput={portal.searchInput}
          activeQuery={portal.activeQuery}
          onSearchInputChange={portal.setSearchInput}
          onSubmitSearch={portal.submitSearchNow}
          center={portal.center}
          onReloadCenter={portal.reloadCenter}
        />

        <CourseCatalog
          coursesState={portal.coursesState}
          statusFilter={portal.statusFilter}
          onStatusFilterChange={portal.setStatusFilter}
          activeQuery={portal.activeQuery}
          onResetFilters={portal.resetFilters}
          onReloadCourses={portal.reloadCourses}
          selectedCourseId={portal.detailState.open ? portal.detailState.requestedId : null}
          onOpenCourseDetail={portal.openCourseDetail}
        />
      </main>

      <Footer centerData={portal.center.data} />

      <CourseDetailDrawer
        detailState={portal.detailState}
        centerData={portal.center.data}
        onClose={portal.closeCourseDetail}
        onInspectId={portal.openCourseDetail}
      />
    </>
  );
}
