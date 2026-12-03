import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import useAuthStore from './store/useAuthStore';

// Layouts
import PublicLayout from './components/layout/PublicLayout';
import DashboardLayout from './components/layout/DashboardLayout';

// Public pages
import LandingPage from './pages/public/LandingPage';
import ExplorePage from './pages/public/ExplorePage';
import PricingPage from './pages/public/PricingPage';
import ContactPage from './pages/public/ContactPage';

// Auth pages
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';

// Onboarding
import OnboardingPage from './pages/onboarding/OnboardingPage';

// Learner pages
import DashboardPage from './pages/learner/DashboardPage';
import AcademyPage from './pages/learner/AcademyPage';
import CourseDetailPage from './pages/learner/CourseDetailPage';
import ModulePage from './pages/learner/ModulePage';
import LessonPage from './pages/learner/LessonPage';
import WorkshopPage from './pages/learner/WorkshopPage';
import SimulationPage from './pages/learner/SimulationPage';
import AssessmentPage from './pages/learner/AssessmentPage';
import ResultsPage from './pages/learner/ResultsPage';
import ProgressPage from './pages/learner/ProgressPage';
import CertificatesPage from './pages/learner/CertificatesPage';
import AchievementsPage from './pages/learner/AchievementsPage';
import ProfilePage from './pages/learner/ProfilePage';
import SubscriptionPage from './pages/learner/SubscriptionPage';

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuthStore();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return children;
}

function OnboardingGuard({ children }) {
  const { isAuthenticated, isOnboarded } = useAuthStore();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (!isOnboarded) return <Navigate to="/onboarding" replace />;
  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/how-it-works" element={<ExplorePage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Route>

        {/* Auth routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />

        {/* Onboarding */}
        <Route
          path="/onboarding"
          element={
            <ProtectedRoute>
              <OnboardingPage />
            </ProtectedRoute>
          }
        />

        {/* Dashboard routes */}
        <Route
          path="/dashboard"
          element={
            <OnboardingGuard>
              <DashboardLayout />
            </OnboardingGuard>
          }
        >
          <Route index element={<DashboardPage />} />
          <Route path="academy" element={<AcademyPage />} />
          <Route path="courses" element={<AcademyPage />} />
          <Route path="course/:courseId" element={<CourseDetailPage />} />
          <Route path="course/:courseId/module/:moduleId" element={<ModulePage />} />
          <Route path="course/:courseId/lesson/:unitId" element={<LessonPage />} />
          <Route path="workshop" element={<WorkshopPage />} />
          <Route path="assessments" element={<WorkshopPage />} />
          <Route path="assessment/:assessmentId" element={<AssessmentPage />} />
          <Route path="assessment/:assessmentId/results" element={<ResultsPage />} />
          <Route path="progress" element={<ProgressPage />} />
          <Route path="certificates" element={<CertificatesPage />} />
          <Route path="achievements" element={<AchievementsPage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="subscription" element={<SubscriptionPage />} />
        </Route>

        {/* Simulation - full screen, outside dashboard layout */}
        <Route
          path="/simulation/:simulationId"
          element={
            <OnboardingGuard>
              <SimulationPage />
            </OnboardingGuard>
          }
        />

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
