import { useNavigate } from 'react-router-dom';
import { LoginPage } from './LoginPage';

export function LoginWrapper() {
  const navigate = useNavigate();

  const handleGoogleSuccess = async (idToken: string) => {
    try {
      /*const res = await fetch('http://localhost:5173/auth/google', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ idToken }),
      });

      const data = await res.json();

      localStorage.setItem('token', data.token);
      navigate('/');*/
      localStorage.setItem('token', idToken);
      navigate('/');
    } catch (e) {
      console.error('Auth failed', e);
    }
  };

  return <LoginPage onGoogleSuccess={handleGoogleSuccess} />;
}
