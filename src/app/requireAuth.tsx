import type { JSX } from 'react';
import { Navigate } from 'react-router-dom';
import { isUserAuthorized } from '../shared/auth';

export function RequireAuth({ children }: { children: JSX.Element }) {
  if (!isUserAuthorized()) {
    return <Navigate to="/login" replace />;
  }
  return children;
}
