import { useEffect, useState } from 'react';
import { googleLogout } from '@react-oauth/google';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import i18n from '../../shared/i18n';
import rocket from '../../assets/rocket.gif';
import avatar from '../../assets/avatar.png';
import { cn } from '../../shared/lib/cn';
import { Button } from '../ui/button';
import { Container } from '../ui/container';
import { clearToken, getGoogleUser } from '../../shared/auth';
import { getNavLinks } from './functions';
import { Icon } from '../../shared/ui/icon';
import { logout_user } from '../../api/api';
import { styles } from './styles';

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
  const { t } = useTranslation('common');
  const navLinks = getNavLinks(t);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  useEscapeToClose(setOpen);
  useBodyScrollLock(open);

  const [user, setUser] = useState(getGoogleUser());
  const [profileOpen, setProfileOpen] = useState(false);

  const currentLanguage = i18n.language || 'en';

  const handleChangeLanguage = async (lang: 'en' | 'ru') => {
    await i18n.changeLanguage(lang);
    localStorage.setItem('language', lang);
  };

  const handleLogout = async () => {
    try {
      await logout_user();
    } catch (e) {
      const message = e instanceof Error ? e.message : t('errors.unknown');
      console.log(message);
    } finally {
      googleLogout();
      clearToken();
      setUser(null);
      setProfileOpen(false);
      navigate('/login', { replace: true });
    }
  };

  return (
    <header className={styles.header}>
      <Container>
        <div className={styles.row}>
          <a href="/" className={styles.logo}>
            <img src={rocket} width={25} height={25} alt="Accellero" />
            <span>Accellero</span>
          </a>

          {/* Desktop nav */}
          <nav className={styles.navDesktop}>
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className={styles.navLink}>
                {l.label}
              </a>
            ))}
          </nav>

          {/* Desktop right side */}
          <div className={styles.desktopRight}>
            {/* Language switcher */}
            <div className={styles.langSwitcherWrap}>
              <button
                type="button"
                onClick={() => handleChangeLanguage('en')}
                className={cn(
                  styles.langBtnBase,
                  currentLanguage.startsWith('en')
                    ? styles.langBtnActive
                    : styles.langBtnInactive
                )}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => handleChangeLanguage('ru')}
                className={cn(
                  styles.langBtnBase,
                  currentLanguage.startsWith('ru')
                    ? styles.langBtnActive
                    : styles.langBtnInactive
                )}
              >
                RU
              </button>
            </div>

            {!user ? (
              <div className={styles.ctaDesktop}>
                <a href="/login" className={styles.signinLink}>
                  {t('header.signin')}
                </a>
                <a
                  href="/login"
                  className={styles.flex1}
                  onClick={() => setOpen(false)}
                >
                  <Button fullWidth>{t('header.signup')}</Button>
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
                      onClick={() => navigate('/settings')}
                      className={styles.profileLogoutBtn}
                    >
                      <Icon name="Settings" className={styles.icon} />
                      <span className={styles.iconText}>
                        {t('header.settings')}
                      </span>
                    </button>

                    <button
                      onClick={handleLogout}
                      className={styles.profileLogoutBtn}
                    >
                      <Icon name="LogOut" className={styles.icon} />
                      <span className={styles.iconText}>
                        {t('header.logout')}
                      </span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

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

              <div className={styles.langSwitcherWrapMobile}>
                <button
                  type="button"
                  onClick={() => handleChangeLanguage('en')}
                  className={cn(
                    styles.langBtnBase,
                    currentLanguage.startsWith('en')
                      ? styles.langBtnActive
                      : styles.langBtnInactive
                  )}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => handleChangeLanguage('ru')}
                  className={cn(
                    styles.langBtnBase,
                    currentLanguage.startsWith('ru')
                      ? styles.langBtnActive
                      : styles.langBtnInactive
                  )}
                >
                  RU
                </button>
              </div>

              <div className={styles.mobileCtaRow}>
                <a
                  href="/login"
                  className={styles.flex1}
                  onClick={() => setOpen(false)}
                >
                  <Button variant="outline" fullWidth>
                    {t('header.signin')}
                  </Button>
                </a>
                <a
                  href="/register"
                  className={styles.flex1}
                  onClick={() => setOpen(false)}
                >
                  <Button fullWidth>{t('header.signup')}</Button>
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
