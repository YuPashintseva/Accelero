import { useEffect, useState } from 'react';
import rocket from '../assets/rocket.gif';
import { cn } from '../shared/lib/cn';
import { Button } from './ui/button';
import { Container } from './ui/container';
import { googleLogout } from '@react-oauth/google';
import { clearToken, getGoogleUser } from '../shared/auth';
import { useNavigate } from 'react-router-dom';

const navLinks = [
  { href: '/', label: 'Главная' },
  { href: '/features', label: 'Возможности' },
  { href: '/pricing', label: 'Цены' },
  { href: '/docs', label: 'Документация' },
];

const styles = {
  header:
    'sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur',
  row: 'flex h-16 items-center justify-between',
  logo: 'flex items-center gap-2 text-lg font-bold text-slate-900',
  navDesktop: 'hidden items-center gap-8 md:flex',
  ctaDesktop: 'hidden items-center gap-4 md:flex',

  burgerBtn:
    'inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-700 hover:bg-slate-50 md:hidden focus:outline-none focus:ring-2 focus:ring-indigo-500/40',
  burgerIconWrap: 'relative block h-4 w-5',
  burgerLineBase: 'absolute left-0 h-0.5 w-5 bg-current transition',
  burgerLine1: 'top-0',
  burgerLine2: 'top-2',
  burgerLine3: 'top-4',

  mobileBackdrop: 'fixed inset-0 z-40 bg-black/30 md:hidden',
  mobilePanel:
    'fixed inset-x-0 top-16 z-50 border-b border-slate-200 bg-white md:hidden',
  mobilePanelInner: 'py-4',
  mobileNav: 'flex flex-col gap-3',
  mobileNavLink:
    'rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50',
  mobileCtaRow: 'mt-4 flex gap-3',
  profileWrap: 'relative',
  profileBtn:
    'flex items-center gap-3 rounded-xl border border-slate-200 px-3 py-2 hover:bg-slate-50',
  profileAvatar: 'h-9 w-9 rounded-full object-cover',
  profileTextWrap: 'text-left hidden sm:block',
  profileName: 'text-sm font-semibold text-slate-900',
  profileEmail: 'text-xs text-slate-500',
  profileArrow: 'text-slate-500',

  profileDropdown:
    'absolute right-0 mt-2 w-56 rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden',
  profileDropdownInner: 'px-4 py-3',
  profileLogoutBtn: 'w-full text-left px-4 py-3 text-sm hover:bg-slate-50',
  divider: 'h-px bg-slate-200',
};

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
            </div>
          ) : (
            <div className={styles.profileWrap}>
              <button
                onClick={() => setProfileOpen((v) => !v)}
                className={styles.profileBtn}
              >
                <img
                  src={user.picture}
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
          <div
            className={styles.mobileBackdrop}
            onClick={() => setOpen(false)}
          />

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
                  <Button fullWidth>Попробовать бесплатно</Button>
                </a>
              </div>
            </Container>
          </div>
        </>
      )}
    </header>
  );
}
