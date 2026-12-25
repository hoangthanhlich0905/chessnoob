import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { useRegisterSW } from 'virtual:pwa-register/react';
import { ProgressProvider } from '@shared/hooks/ProgressContext';
import { AppShell } from '@shared/components/AppShell';
import { HomePage } from '@features/home/HomePage';
import { TrackPathPage } from '@features/path/TrackPathPage';
import { OpeningsHubPage } from '@features/openings/OpeningsHubPage';
import { ExamHubPage } from '@features/exam/ExamHubPage';
import { ReviewPage } from '@features/review/ReviewPage';
import { ProfilePage } from '@features/profile/ProfilePage';
import { LessonRunnerPage } from '@features/exercises/LessonRunnerPage';
import { BypassExamPage } from '@features/exercises/BypassExamPage';

function AppRoutes() {
  const {
    needRefresh: [needRefresh],
    updateServiceWorker,
  } = useRegisterSW();

  const handleReloadPwa = () => {
    void updateServiceWorker(true);
  };

  return (
    <Routes>
      {/* Full-focus screens (mobile header/bottom nav hidden to maximize board space) */}
      <Route path="/lesson/:trackId/:unitId/:lessonId" element={<LessonRunnerPage />} />
      <Route path="/bypass/:examId" element={<BypassExamPage />} />

      {/* Main 5-Tab AppShell */}
      <Route
        path="/"
        element={
          <AppShell needRefresh={needRefresh} onReloadPwa={handleReloadPwa}>
            <HomePage />
          </AppShell>
        }
      />
      <Route
        path="/track/:trackId"
        element={
          <AppShell needRefresh={needRefresh} onReloadPwa={handleReloadPwa}>
            <TrackPathPage />
          </AppShell>
        }
      />
      <Route
        path="/openings"
        element={
          <AppShell needRefresh={needRefresh} onReloadPwa={handleReloadPwa}>
            <OpeningsHubPage />
          </AppShell>
        }
      />
      <Route
        path="/exam"
        element={
          <AppShell needRefresh={needRefresh} onReloadPwa={handleReloadPwa}>
            <ExamHubPage />
          </AppShell>
        }
      />
      <Route
        path="/review"
        element={
          <AppShell needRefresh={needRefresh} onReloadPwa={handleReloadPwa}>
            <ReviewPage />
          </AppShell>
        }
      />
      <Route
        path="/profile"
        element={
          <AppShell needRefresh={needRefresh} onReloadPwa={handleReloadPwa}>
            <ProfilePage />
          </AppShell>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <HashRouter>
      <ProgressProvider>
        <AppRoutes />
      </ProgressProvider>
    </HashRouter>
  );
}
