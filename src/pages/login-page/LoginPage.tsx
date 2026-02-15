import { GoogleLogin } from '@react-oauth/google';
import rocket from '../../assets/rocket.gif';
import { styles } from './styles';

type Props = {
  onGoogleSuccess: (idToken: string) => void;
};

export function LoginPage({ onGoogleSuccess }: Props) {
  return (
    <div className={styles.page}>
      <div className={styles.card}>
        {/* Logo */}
        <div className={styles.logoRow}>
          <img src={rocket} alt="SaleHelp logo" className={styles.logoImage} />
          <span className={styles.brandText}>Sale Help</span>
        </div>

        {/* Title */}
        <h1 className={styles.title}>Sign in</h1>
        <p className={styles.subtitle}>Sign in to continue</p>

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
