import { useCallback, useMemo, useState } from 'react';
import { googleLogout } from '@react-oauth/google';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import i18n from '../../shared/i18n';
import { isUserAuthorized } from '../../shared/auth';
import rocket from '../../assets/rocket.gif';
import avatar from '../../assets/avatar.png';
import { Container } from '../ui/container';
import { clearToken, getGoogleUser } from '../../shared/auth';
import { getNavLinks } from './functions';
import { logout_user } from '../../api/api';
import {
  Avatar,
  Button,
  Drawer,
  Dropdown,
  Flex,
  Layout,
  Segmented,
  Space,
  Typography,
} from 'antd';
import {
  LogoutOutlined,
  MenuOutlined,
  SettingOutlined,
} from '@ant-design/icons';
import styles from './Header.module.scss';

export function Header() {
  const { t } = useTranslation('common');
  const navLinks = getNavLinks(t, isUserAuthorized());
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const [user, setUser] = useState(getGoogleUser());

  const currentLanguage = i18n.language || 'en';

  const handleChangeLanguage = async (lang: 'en' | 'ru') => {
    await i18n.changeLanguage(lang);
    localStorage.setItem('language', lang);
  };

  const langValue = currentLanguage.startsWith('ru') ? 'ru' : 'en';

  const handleLogout = useCallback(async () => {
    try {
      await logout_user();
    } catch (e) {
      const message =
        e instanceof Error
          ? e.message
          : typeof e === 'object' &&
              e !== null &&
              'message' in e &&
              typeof (e as { message: unknown }).message === 'string'
            ? (e as { message: string }).message
            : t('errors.unknown');
      console.warn(message);
    } finally {
      googleLogout();
      clearToken();
      setUser(null);
      setMobileOpen(false);
      navigate('/login', { replace: true });
    }
  }, [navigate, t]);

  const profileMenuItems = useMemo(
    () => [
      {
        key: 'settings',
        icon: <SettingOutlined />,
        label: t('header.settings'),
        onClick: () => navigate('/settings'),
      },
      { type: 'divider' as const },
      {
        key: 'logout',
        icon: <LogoutOutlined />,
        danger: true,
        label: t('header.logout'),
        onClick: () => void handleLogout(),
      },
    ],
    [handleLogout, navigate, t]
  );

  const handleNavClick = useCallback(
    (href: string) => {
      setMobileOpen(false);

      if (href.startsWith('#')) {
        navigate({ pathname: '/', hash: href });
        return;
      }

      const path = href.startsWith('/') ? href : `/${href}`;
      const url = `${window.location.origin}${path}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    },
    [navigate]
  );

  const navMenuItems = useMemo(
    () =>
      navLinks.map((l) => ({
        key: l.href,
        label: l.label,
        onClick: () => {
          handleNavClick(l.href);
        },
      })),
    [handleNavClick, navLinks]
  );

  return (
    <Layout.Header className={styles.header}>
      <Container>
        <Flex align="center" justify="space-between" className={styles.row}>
          <a href="/" className={styles.brandLink}>
            <img src={rocket} width={28} height={28} alt="Accellero" />
            <Typography.Text strong className={styles.brandText}>
              Accellero
            </Typography.Text>
          </a>

          <div className="app-hide-mobile">
            <Space size={18}>
              {navLinks.map((l) => (
                <Button
                  key={l.href}
                  type="text"
                  onClick={() => handleNavClick(l.href)}
                >
                  {l.label}
                </Button>
              ))}
            </Space>
          </div>

          <Flex align="center" gap={12}>
            <Segmented
              size="small"
              value={langValue}
              options={[
                { label: 'EN', value: 'en' },
                { label: 'RU', value: 'ru' },
              ]}
              onChange={(v) => void handleChangeLanguage(v as 'en' | 'ru')}
            />

            <div className="app-hide-mobile">
              {!user ? (
                <Space>
                  <Button type="text" onClick={() => navigate('/login')}>
                    {t('header.signin')}
                  </Button>
                  <Button type="primary" onClick={() => navigate('/register')}>
                    {t('header.signup')}
                  </Button>
                </Space>
              ) : (
                <Dropdown
                  menu={{ items: profileMenuItems }}
                  trigger={['click']}
                  placement="bottomRight"
                >
                  <Button type="text">
                    <Space>
                      <Avatar
                        size={32}
                        src={user?.picture || avatar}
                        alt="avatar"
                      />
                      <span className={styles.userName}>{user.name}</span>
                    </Space>
                  </Button>
                </Dropdown>
              )}
            </div>

            <Button
              className="app-show-mobile"
              icon={<MenuOutlined />}
              onClick={() => setMobileOpen(true)}
            />
          </Flex>
        </Flex>
      </Container>

      <Drawer
        title="Menu"
        placement="right"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
      >
        <div>
          <Space direction="vertical" className={styles.fullWidth} size={4}>
            {navMenuItems.map((item) => (
              <Button
                key={String(item.key)}
                type="text"
                className={styles.menuItemButton}
                block
                onClick={() => item.onClick?.()}
              >
                {item.label}
              </Button>
            ))}
          </Space>
        </div>
        <div className={styles.drawerActions}>
          {!user ? (
            <Space direction="vertical" className={styles.fullWidth}>
              <Button block onClick={() => navigate('/login')}>
                {t('header.signin')}
              </Button>
              <Button
                type="primary"
                block
                onClick={() => navigate('/register')}
              >
                {t('header.signup')}
              </Button>
            </Space>
          ) : (
            <Space direction="vertical" className={styles.fullWidth}>
              <Button
                icon={<SettingOutlined />}
                block
                onClick={() => {
                  setMobileOpen(false);
                  navigate('/settings');
                }}
              >
                {t('header.settings')}
              </Button>
              <Button
                danger
                icon={<LogoutOutlined />}
                block
                onClick={() => void handleLogout()}
              >
                {t('header.logout')}
              </Button>
            </Space>
          )}
        </div>
      </Drawer>
    </Layout.Header>
  );
}
