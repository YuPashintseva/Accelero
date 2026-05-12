import { createBrowserRouter } from 'react-router-dom';
import { RequireAuth } from './requireAuth';
import { MainPage } from '../pages';
import {
  NotFoundPage,
  LoginWrapper,
  RegistrationPage,
  SettingsPage,
  ShopsPage,
  ShopSettingsPage,
  OnboardingPage,
  TokenInstructionsPage,
} from '../pages';

export const router = createBrowserRouter([
  {
    path: '/login',
    element: <LoginWrapper />,
  },
  {
    path: '/register',
    element: <RegistrationPage />,
  },
  {
    path: '/',
    element: <MainPage />,
  },
  {
    path: '/instructions/token',
    element: <TokenInstructionsPage />,
  },
  { path: '*', element: <NotFoundPage /> },
  {
    path: '/settings',
    element: (
      <RequireAuth>
        <SettingsPage />
      </RequireAuth>
    ),
  },
  {
    path: '/shops',
    element: (
      <RequireAuth>
        <ShopsPage />
      </RequireAuth>
    ),
  },
  {
    path: '/shops/:id',
    element: (
      <RequireAuth>
        <ShopSettingsPage />
      </RequireAuth>
    ),
  },
  {
    path: '/onboarding',
    element: (
      <RequireAuth>
        <OnboardingPage />
      </RequireAuth>
    ),
  },
]);
