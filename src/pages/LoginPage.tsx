import { GoogleLogin } from '@react-oauth/google';
import rocket from '@/assets/rocket.gif';

type Props = {
  onGoogleSuccess: (idToken: string) => void;
};

const styles = {
  page: 'min-h-screen bg-slate-50 flex items-center justify-center px-4',
  card: 'w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm',

  logoRow: 'flex items-center justify-center gap-2',
  logoImage: 'h-10 w-10 object-contain',
  brandText:
    'text-4xl font-extrabold bg-gradient-to-r from-indigo-600 to-pink-500 bg-clip-text text-transparent',

  title: 'mt-6 text-center text-4xl font-extrabold text-slate-900',
  subtitle: 'mt-2 text-center text-slate-500',

  dividerRow: 'mt-8 flex items-center gap-4',
  dividerLine: 'h-px flex-1 bg-slate-200',
  dividerText: 'text-xs text-slate-400',

  googleWrapper: 'mt-6 flex justify-center',

  footerText: 'mt-6 text-center text-xs text-slate-400',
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
