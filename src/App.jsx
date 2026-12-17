import React, { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import AddResourceModal from './components/AddResourceModal';
import ErrorBoundary from './components/ErrorBoundary';
import ProtectedRoute from './components/ProtectedRoute';
import DashboardLayout from './layouts/DashboardLayout';
import DashboardPage from './pages/DashboardPage';
import LandingPage from './pages/LandingPage';
import NotFound from './pages/NotFound';
import { useAuth } from './context/AuthContext';
import { addResource, closeAddModal } from './store/appSlice';

const ResourceDetail = lazy(() => import('./pages/ResourceDetail'));
const StudyPage = lazy(() => import('./pages/StudyPage'));
const DiscoverPage = lazy(() => import('./pages/DiscoverPage'));

export default function App() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isAddModalOpen = useSelector((state) => state.app.isAddModalOpen);
  const { user, logout, openAuth } = useAuth();
  const [isDarkMode, setIsDarkMode] = useState(() => {
    try {
      return localStorage.getItem('linkvalue_theme') === 'dark';
    } catch (error) {
      console.error('Failed to read theme preference from localStorage:', error);
      return false;
    }
  });

  useEffect(() => {
    const theme = isDarkMode ? 'dark' : 'light';
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;

    try {
      localStorage.setItem('linkvalue_theme', theme);
    } catch (error) {
      console.error('Failed to save theme preference to localStorage:', error);
    }
  }, [isDarkMode]);

  const handleToggleTheme = useCallback(() => {
    setIsDarkMode((darkMode) => !darkMode);
  }, []);

  const handleNavigate = useCallback(
    (page) => {
      const target = { home: '/', dashboard: '/dashboard', discover: '/discover', study: '/my-study' }[page] ?? '/';
      navigate(target);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [navigate]
  );

  return (
    <div className="app-wrapper">
      <Navbar
        onNavigate={handleNavigate}
        onOpenAuth={openAuth}
        authUser={user}
        onLogout={logout}
        isDarkMode={isDarkMode}
        onToggleTheme={handleToggleTheme}
      />

      <ErrorBoundary>
        <Suspense fallback={<div className="route-loading" role="status">Loading…</div>}>
          <Routes>
            <Route path="/" element={<LandingPage />} />

            <Route path="/dashboard" element={<DashboardLayout />}>
              <Route index element={<DashboardPage />} />
              <Route path="category/:categorySlug" element={<DashboardPage />} />
              <Route path="resource/:resourceId" element={<ResourceDetail />} />
            </Route>

            <Route path="/discover" element={<DiscoverPage />} />

            <Route
              path="/my-study"
              element={
                <ProtectedRoute>
                  <StudyPage />
                </ProtectedRoute>
              }
            />

            <Route path="/404" element={<NotFound />} />
            <Route path="*" element={<Navigate to="/404" replace />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>

      <AddResourceModal
        isOpen={isAddModalOpen}
        onClose={() => dispatch(closeAddModal())}
        onAddResource={(resource) => dispatch(addResource(resource))}
      />
    </div>
  );
}
