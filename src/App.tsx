import { lazy, Suspense } from 'react';
import { createBrowserRouter, Outlet, RouterProvider } from 'react-router-dom';

import AiroErrorBoundary from '../dev-tools/src/AiroErrorBoundary';
import CookieBannerErrorBoundary from '@/components/CookieBannerErrorBoundary';
import RootLayout from './layouts/RootLayout';
import Spinner from './components/Spinner';

// Page imports — kept here so routes.tsx (which causes Fast Refresh issues) is not needed
import HomePage from './pages/index';
import ProfilePage from './pages/profile';
import VaultPage from './pages/vault';
import TimelinePage from './pages/timeline';
import SkillsPage from './pages/skills';

const isDevelopment = import.meta.env.MODE === 'development';
const NotFoundPage = isDevelopment
  ? lazy(() => import('../dev-tools/src/PageNotFound'))
  : lazy(() => import('./pages/_404'));
const AuthPage = lazy(() => import('./pages/auth/AuthPage'));
const ToolkitPage = lazy(() => import('./pages/toolkit'));
const ApiDocsPage = lazy(() => import('./pages/api-docs'));

const CookieBanner = lazy(() =>
  import('@/components/CookieBanner').catch((error) => {
    console.warn('Failed to load CookieBanner:', error);
    return { default: () => null };
  })
);

const SpinnerFallback = () => (
  <div className="flex justify-center py-8 h-screen items-center">
    <Spinner />
  </div>
);

const router = createBrowserRouter([
  {
    path: '/',
    element: isDevelopment ? (
      <AiroErrorBoundary>
        <Suspense fallback={<SpinnerFallback />}>
          <RootLayout>
            <Outlet />
          </RootLayout>
        </Suspense>
      </AiroErrorBoundary>
    ) : (
      <Suspense fallback={<SpinnerFallback />}>
        <RootLayout>
          <Outlet />
        </RootLayout>
      </Suspense>
    ),
    children: [
      { path: '/',         element: <HomePage /> },
      { path: '/profile',  element: <ProfilePage /> },
      { path: '/vault',    element: <VaultPage /> },
      { path: '/timeline', element: <TimelinePage /> },
      { path: '/skills',   element: <SkillsPage /> },
      { path: '/toolkit',  element: <ToolkitPage /> },
      { path: '/api-docs', element: <ApiDocsPage /> },
      { path: '/login',    element: <AuthPage /> },
      { path: '*',         element: <NotFoundPage /> },
    ],
  },
]);

export default function App() {
  return (
    <>
      <RouterProvider router={router} />
      <CookieBannerErrorBoundary>
        <Suspense fallback={null}>
          <CookieBanner />
        </Suspense>
      </CookieBannerErrorBoundary>
    </>
  );
}
