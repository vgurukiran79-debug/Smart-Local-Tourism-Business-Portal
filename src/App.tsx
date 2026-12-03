import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ToastContainer } from './components/ToastContainer';
import { PortalProvider } from './context/PortalContext';
import { MainLayout } from './layouts/MainLayout';
import { AboutPage } from './pages/AboutPage';
import { AccommodationPage } from './pages/AccommodationPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { AuthPage } from './pages/AuthPage';
import { BusinessRegistrationPage } from './pages/BusinessRegistrationPage';
import { DestinationDetailsPage } from './pages/DestinationDetailsPage';
import { EventsPage } from './pages/EventsPage';
import { ExplorePage } from './pages/ExplorePage';
import { FoodPage } from './pages/FoodPage';
import { HomePage } from './pages/HomePage';
import { RecommendationsPage } from './pages/RecommendationsPage';
import { UserProfilePage } from './pages/UserProfilePage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <PortalProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route
            path="/"
            element={
              <MainLayout>
                <HomePage />
              </MainLayout>
            }
          />
          <Route
            path="/explore"
            element={
              <MainLayout>
                <ExplorePage />
              </MainLayout>
            }
          />
          <Route
            path="/destinations/:id"
            element={
              <MainLayout>
                <DestinationDetailsPage />
              </MainLayout>
            }
          />
          <Route
            path="/recommendations"
            element={
              <MainLayout>
                <RecommendationsPage />
              </MainLayout>
            }
          />
          <Route
            path="/events"
            element={
              <MainLayout>
                <EventsPage />
              </MainLayout>
            }
          />
          <Route
            path="/food"
            element={
              <MainLayout>
                <FoodPage />
              </MainLayout>
            }
          />
          <Route
            path="/accommodation"
            element={
              <MainLayout>
                <AccommodationPage />
              </MainLayout>
            }
          />
          <Route
            path="/register-business"
            element={
              <MainLayout>
                <BusinessRegistrationPage />
              </MainLayout>
            }
          />
          <Route
            path="/auth"
            element={
              <MainLayout>
                <AuthPage />
              </MainLayout>
            }
          />
          <Route
            path="/profile"
            element={
              <MainLayout>
                <UserProfilePage />
              </MainLayout>
            }
          />
          <Route
            path="/about"
            element={
              <MainLayout>
                <AboutPage />
              </MainLayout>
            }
          />
          <Route path="/admin" element={<AdminDashboardPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <ToastContainer />
      </BrowserRouter>
    </PortalProvider>
  );
}
