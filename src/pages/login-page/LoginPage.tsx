import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GoogleLogin } from '@react-oauth/google';
import { login_user } from '../../api/api';
import rocket from '../../assets/rocket.gif';
import { TextInput } from '../../components';
import { styles } from './styles';

type Props = {
  onGoogleSuccess: (idToken: string) => void;
};

export function LoginPage({ onGoogleSuccess }: Props) {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setError(null);
      const data = await login_user(email, password);
      localStorage.setItem('token', data.accessToken);
      navigate('/shops');
    } catch (err: any) {
      console.log(err);
      setError(err?.message || 'Error occured');
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        {/* Logo */}
        <div className={styles.logoRow}>
          <img src={rocket} alt="Accellero logo" className={styles.logoImage} />
          <span className={styles.brandText}>Sale Help</span>
        </div>

        {/* Title */}
        <h1 className={styles.title}>Sign in</h1>
        <p className={styles.subtitle}>Sign in to continue</p>

        {/* FORM */}
        <form className={styles.form} onSubmit={handleSubmit}>
          {error && <div className={styles.errorText}>{error}</div>}
          <div className={styles.inputGroup}>
            <TextInput
              id="login-email"
              type="email"
              label="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={styles.input}
              required
            />
          </div>

          <div className={styles.inputGroup}>
            <TextInput
              id="login-password"
              type="password"
              label="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={styles.input}
              required
            />
          </div>

          <button type="submit" className={styles.submitBtn}>
            Sign in
          </button>
        </form>

        {/* Divider */}
        <div className={styles.dividerRow}>
          <div className={styles.dividerLine} />
          <span className={styles.dividerText}>or</span>
          <div className={styles.dividerLine} />
        </div>

        {/* Google button */}
        <div className={styles.googleWrapper}>
          <GoogleLogin
            width="360"
            onSuccess={(credentialResponse) => {
              const idToken = credentialResponse.credential;
              if (!idToken) return;
              onGoogleSuccess(idToken);
            }}
            onError={() => {
              console.log('Google login failed');
            }}
          />
        </div>

        {/* Footer text */}
        <p className={styles.footerText}>
          By continuing, you agree to our Terms & Privacy Policy.
        </p>
      </div>
    </div>
  );
}
