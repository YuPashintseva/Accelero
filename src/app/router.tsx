import { createBrowserRouter } from 'react-router-dom';
//import { RequireAuth } from './requireAuth';
import { MainPage } from '../pages';
import { NotFoundPage, LoginWrapper, RegistrationPage } from '../pages';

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
    element: (
      // <RequireAuth>
      <MainPage />
      // </RequireAuth>
    ),
  },
  { path: '*', element: <NotFoundPage /> },
]);
