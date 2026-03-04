import { useEffect, useState } from 'react';
import rocket from '../../assets/rocket.gif';
import avatar from '../../assets/avatar.png';
import { cn } from '../../shared/lib/cn';
import { Button } from '../ui/button';
import { Container } from '../ui/container';
import { googleLogout } from '@react-oauth/google';
import { clearToken, getGoogleUser } from '../../shared/auth';
import { useNavigate } from 'react-router-dom';
import { styles } from './styles';

const navLinks = [
  { href: '#main', label: 'Главная' },
  { href: '#features', label: 'Возможности' },
  { href: '#pricing', label: 'Цены' },
  { href: '#docs', label: 'Документация' },
];

function useEscapeToClose(setOpen: (v: boolean) => void) {
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [setOpen]);
}

function useBodyScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [locked]);
}

export function Header() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  useEscapeToClose(setOpen);
  useBodyScrollLock(open);

  const [user, setUser] = useState(getGoogleUser());
  const [profileOpen, setProfileOpen] = useState(false);

  const handleLogout = () => {
    googleLogout(); // гугл-сессия на фронте
    clearToken(); // твой "логин"
    setUser(null);
    navigate('/login', { replace: true });
  };

  return (
    <header className={styles.header}>
      <Container>
        <div className={styles.row}>
          <a href="/" className={styles.logo}>
            <img src={rocket} width={25} height={25} alt="SaleHelp" />
            <span>SaleHelp</span>
          </a>

          {/* Desktop nav */}
          <nav className={styles.navDesktop}>
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-slate-600 transition hover:text-indigo-600"
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          {!user ? (
            <div className={styles.ctaDesktop}>
              <a
                href="/login"
                className="text-sm font-medium text-slate-600 transition hover:text-indigo-600"
              >
                Войти
              </a>
              <a
                href="/register"
                className="flex-1"
                onClick={() => setOpen(false)}
              >
                <Button fullWidth>Зарегистрироваться</Button>
              </a>
            </div>
          ) : (
            <div className={styles.profileWrap}>
              <button
                onClick={() => setProfileOpen((v) => !v)}
                className={styles.profileBtn}
              >
                <img
                  src={user?.picture || avatar}
                  alt="avatar"
                  className={styles.profileAvatar}
                  referrerPolicy="no-referrer"
                />

                <div className={styles.profileTextWrap}>
                  <div className={styles.profileName}>{user.name}</div>
                  <div className={styles.profileEmail}>{user.email}</div>
                </div>

                <span className={styles.profileArrow}>▾</span>
              </button>

              {profileOpen && (
                <div className={styles.profileDropdown}>
                  <div className={styles.profileDropdownInner}>
                    <div className={styles.profileName}>{user.name}</div>
                    <div className={styles.profileEmail}>{user.email}</div>
                  </div>

                  <div className={styles.divider} />

                  <button
                    onClick={handleLogout}
                    className={styles.profileLogoutBtn}
                  >
                    Выйти
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Mobile burger */}
          <button
            type="button"
            className={styles.burgerBtn}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className={styles.burgerIconWrap}>
              <span
                className={cn(
                  styles.burgerLineBase,
                  styles.burgerLine1,
                  open && 'translate-y-2 rotate-45'
                )}
              />
              <span
                className={cn(
                  styles.burgerLineBase,
                  styles.burgerLine2,
                  open ? 'opacity-0' : 'opacity-100'
                )}
              />
              <span
                className={cn(
                  styles.burgerLineBase,
                  styles.burgerLine3,
                  open && '-translate-y-2 -rotate-45'
                )}
              />
            </span>
          </button>
        </div>
      </Container>

      {/* Mobile */}
      {open && (
        <>
          <div className={styles.mobilePanel}>
            <Container className={styles.mobilePanelInner}>
              <nav className={styles.mobileNav}>
                {navLinks.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    className={styles.mobileNavLink}
                    onClick={() => setOpen(false)}
                  >
                    {l.label}
                  </a>
                ))}
              </nav>

              <div className={styles.mobileCtaRow}>
                <a
                  href="/login"
                  className="flex-1"
                  onClick={() => setOpen(false)}
                >
                  <Button variant="outline" fullWidth>
                    Войти
                  </Button>
                </a>
                <a
                  href="/register"
                  className="flex-1"
                  onClick={() => setOpen(false)}
                >
                  <Button fullWidth>Зарегистрироваться</Button>
                </a>
              </div>
            </Container>
          </div>
          <div
            className={styles.mobileBackdrop}
            onClick={() => setOpen(false)}
          />
        </>
      )}
    </header>
  );
}
