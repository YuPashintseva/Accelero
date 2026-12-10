import { lazy, Suspense } from 'react';
import { createBrowserRouter, Outlet } from 'react-router-dom';
import { Spin } from 'antd';
import { RequireAuth } from './requireAuth';
import { MainPage } from '../pages/Main';
import { LoginPage } from '../pages/login-page/LoginPage';
import { NotFoundPage } from '../pages/not-found/NotFound';
import { RegistrationPage } from '../pages/registration-page/RegistrationPage';

const SettingsPage = lazy(() =>
  import('../pages/user-settings-page/SettingsPage').then(({ SettingsPage }) => ({
    default: SettingsPage,
  }))
);
const ShopsPage = lazy(() =>
  import('../pages/shops-page/ShopsPage').then(({ ShopsPage }) => ({ default: ShopsPage }))
);
const ShopSettingsPage = lazy(() =>
  import('../pages/shop-settings/ShopSettingsPage').then(({ ShopSettingsPage }) => ({
    default: ShopSettingsPage,
  }))
);
const OnboardingPage = lazy(() =>
  import('../pages/onboarding-page/OnboardingPage').then(({ OnboardingPage }) => ({
    default: OnboardingPage,
  }))
);
const TokenInstructionsPage = lazy(() =>
  import('../pages/token-instructions-page/TokenInstructionsPage').then(
    ({ TokenInstructionsPage }) => ({ default: TokenInstructionsPage })
  )
);

export const router = createBrowserRouter([
  { path: '/login', element: <LoginPage /> },
  { path: '/register', element: <RegistrationPage /> },
  { path: '/', element: <MainPage /> },
  {
    path: '/instructions/token',
    element: (
      <Suspense fallback={<Spin fullscreen />}>
        <TokenInstructionsPage />
      </Suspense>
    ),
  },
  { path: '*', element: <NotFoundPage /> },
  {
    element: (
      <RequireAuth>
        <Suspense fallback={<Spin fullscreen />}>
          <Outlet />
        </Suspense>
      </RequireAuth>
    ),
    children: [
      { path: '/settings', element: <SettingsPage /> },
      { path: '/shops', element: <ShopsPage /> },
      { path: '/shops/:id', element: <ShopSettingsPage /> },
      { path: '/onboarding', element: <OnboardingPage /> },
    ],
  },
]);
