import { createBrowserRouter } from 'react-router-dom';
import { RequireAuth } from './requireAuth';
import { MainPage } from '../pages/main';
import { NotFoundPage } from '../pages/notFound';
import { LoginWrapper } from '../pages/LoginWrapper';

export const router = createBrowserRouter([
  {
    path: '/login',
    element: <LoginWrapper />,
  },
  {
    path: '/',
    element: (
      // <RequireAuth>
      <MainPage />
      // </RequireAuth>
    ),
  },
  { path: '*', element: <NotFoundPage /> },
]);
