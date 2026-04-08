import { useCallback, useMemo, useState } from 'react';
import { googleLogout } from '@react-oauth/google';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import i18n from '../../shared/i18n';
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
import { LogoutOutlined, MenuOutlined, SettingOutlined } from '@ant-design/icons';

export function Header() {
  const { t } = useTranslation('common');
  const navLinks = getNavLinks(t);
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
      const message = e instanceof Error ? e.message : t('errors.unknown');
      console.log(message);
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

  const navMenuItems = useMemo(
    () =>
      navLinks.map((l) => ({
        key: l.href,
        label: l.label,
        onClick: () => {
          setMobileOpen(false);
          navigate(l.href);
        },
      })),
    [navLinks, navigate]
  );

  return (
    <Layout.Header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        padding: 0,
        background: 'rgba(255,255,255,0.86)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid #e5e7eb',
      }}
    >
      <Container>
        <Flex align="center" justify="space-between" style={{ height: 64 }}>
          <a
            href="/"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}
          >
            <img src={rocket} width={28} height={28} alt="Accellero" />
            <Typography.Text strong style={{ fontSize: 16, color: '#0f172a' }}>
              Accellero
            </Typography.Text>
          </a>

          <div className="app-hide-mobile">
            <Space size={18}>
              {navLinks.map((l) => (
                <Button key={l.href} type="text" onClick={() => navigate(l.href)}>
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
                      <span style={{ maxWidth: 160, overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {user.name}
                      </span>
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
          <Space direction="vertical" style={{ width: '100%' }} size={4}>
            {navMenuItems.map((item) => (
              <Button
                key={String(item.key)}
                type="text"
                style={{ textAlign: 'left' }}
                block
                onClick={() => item.onClick?.()}
              >
                {item.label}
              </Button>
            ))}
          </Space>
        </div>
        <div style={{ marginTop: 16 }}>
          {!user ? (
            <Space direction="vertical" style={{ width: '100%' }}>
              <Button block onClick={() => navigate('/login')}>
                {t('header.signin')}
              </Button>
              <Button type="primary" block onClick={() => navigate('/register')}>
                {t('header.signup')}
              </Button>
            </Space>
          ) : (
            <Space direction="vertical" style={{ width: '100%' }}>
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
