import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { SiteDataProvider } from './context/SiteDataContext';
import HomePage from './pages/HomePage';

const AdminPage = lazy(() => import('./pages/AdminPage'));

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SiteDataProvider>
        <BrowserRouter>
          <Suspense
            fallback={
              <div className="min-h-screen bg-[#FBF6EF] flex items-center justify-center text-sm uppercase tracking-[0.2em] text-[#4A0018]">
                Loading Varahi Fashion...
              </div>
            }
          >
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/admin" element={<AdminPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </SiteDataProvider>
    </MotionConfig>
  );
}
