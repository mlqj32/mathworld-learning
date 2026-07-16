import { lazy, Suspense, type ReactNode } from 'react';
import { Routes, Route, useLocation, useMatch } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';
import { PageLoader } from './components/ui/PageLoader';

const SegmentPage = lazy(() => import('./pages/SegmentPage').then((m) => ({ default: m.SegmentPage })));
const GradePage = lazy(() => import('./pages/GradePage').then((m) => ({ default: m.GradePage })));
const ReaderPage = lazy(() => import('./pages/ReaderPage').then((m) => ({ default: m.ReaderPage })));
const SearchPage = lazy(() => import('./pages/SearchPage').then((m) => ({ default: m.SearchPage })));
const BookmarksPage = lazy(() => import('./pages/BookmarksPage').then((m) => ({ default: m.BookmarksPage })));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })));

/** 单一 Layout 壳，避免切换路由时侧栏 remount 导致滚动归零 */
function AppShell() {
  const { pathname } = useLocation();
  const readMatch = useMatch('/read/:sectionId');
  const gradeMatch = useMatch('/grade/:gradeId');
  const segmentMatch = useMatch('/segment/:segmentId');

  const sidebarActiveId =
    readMatch?.params.sectionId ??
    gradeMatch?.params.gradeId ??
    segmentMatch?.params.segmentId;

  const showSidebar = pathname !== '/search';

  return <Layout showSidebar={showSidebar} sidebarActiveId={sidebarActiveId} />;
}

function Lazy({ children }: { children: ReactNode }) {
  return <Suspense fallback={<PageLoader />}>{children}</Suspense>;
}

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<HomePage />} />
        <Route path="segment/:segmentId" element={<Lazy><SegmentPage /></Lazy>} />
        <Route path="grade/:gradeId" element={<Lazy><GradePage /></Lazy>} />
        <Route path="read/:sectionId" element={<Lazy><ReaderPage /></Lazy>} />
        <Route path="search" element={<Lazy><SearchPage /></Lazy>} />
        <Route path="bookmarks" element={<Lazy><BookmarksPage /></Lazy>} />
        <Route path="*" element={<Lazy><NotFoundPage /></Lazy>} />
      </Route>
    </Routes>
  );
}
