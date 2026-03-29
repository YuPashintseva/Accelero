import { useNavigate } from 'react-router-dom';
import { LoginPage } from './index';
import { API_ROUTE } from '../globals';

export function LoginWrapper() {
  const navigate = useNavigate();

  const handleGoogleSuccess = async (idToken: string) => {
    try {
      const res = await fetch(`${API_ROUTE}v1/auth/google`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ idToken }),
      });

      const data = await res.json();

      localStorage.setItem('token', data?.accessToken);
      navigate('/shops');
    } catch (e) {
      console.error('Auth failed', e);
    }
  };

  return <LoginPage onGoogleSuccess={handleGoogleSuccess} />;
}
