import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GoogleLogin } from '@react-oauth/google';
import { useTranslation } from 'react-i18next';
import {
  Alert,
  Button,
  Divider,
  Flex,
  Form,
  Input,
  Layout,
  Typography,
} from 'antd';
import { loginUser, loginWithGoogle } from '../../api/api';
import { setToken } from '../../shared/auth';
import rocket from '../../assets/rocket.gif';
import { AuthCard } from '../../shared/ui/auth/AuthCard';
import styles from './LoginPage.module.scss';

export function LoginPage() {
  const navigate = useNavigate();
  const { t } = useTranslation('auth');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const signIn = async (requestToken: () => Promise<string>) => {
    if (submitting) return;
    try {
      setError(null);
      setSubmitting(true);
      setToken(await requestToken());
      navigate('/shops');
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : t('errors.occurred');
      setError(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout className={styles.layout}>
      <Layout.Content className={styles.content}>
        <Flex align="center" justify="center" className={styles.center}>
          <AuthCard
            logoSrc={rocket}
            brand="Accellero"
            title={t('header.title')}
            subtitle={t('login.subtitle')}
          >
            {error ? (
              <Alert
                type="error"
                showIcon
                message={t('login.errorTitle')}
                description={error}
                className={styles.errorAlert}
              />
            ) : null}

            <Form
              layout="vertical"
              onFinish={({ email, password }: { email: string; password: string }) =>
                signIn(() => loginUser(email, password))
              }
              requiredMark="optional"
            >
              <Form.Item
                name="email"
                label={t('fields.email.label')}
                rules={[
                  { required: true, message: t('validation.emailRequired') },
                  { type: 'email', message: t('validation.emailInvalid') },
                ]}
              >
                <Input
                  size="large"
                  placeholder={t('fields.email.placeholder')}
                  autoComplete="email"
                />
              </Form.Item>

              <Form.Item
                name="password"
                label={t('fields.password.label')}
                rules={[
                  { required: true, message: t('validation.passwordRequired') },
                ]}
              >
                <Input.Password
                  size="large"
                  placeholder={t('fields.password.placeholder')}
                  autoComplete="current-password"
                />
              </Form.Item>

              <Button
                type="primary"
                htmlType="submit"
                size="large"
                block
                loading={submitting}
              >
                {t('actions.submit')}
              </Button>
            </Form>

            <Divider className={styles.divider}>{t('login.dividerOr')}</Divider>

            <Flex justify="center">
              <GoogleLogin
                width="360"
                onSuccess={(credentialResponse) => {
                  const idToken = credentialResponse.credential;
                  if (idToken) void signIn(() => loginWithGoogle(idToken));
                  else setError(t('errors.occurred'));
                }}
                onError={() => {
                  setError(t('errors.occurred'));
                }}
              />
            </Flex>

            <Typography.Paragraph
              type="secondary"
              className={styles.footerText}
            >
              {t('login.footer.noAccount')}{' '}
              <a href="/register">{t('login.footer.signUp')}</a>
            </Typography.Paragraph>
          </AuthCard>
        </Flex>
      </Layout.Content>
    </Layout>
  );
}
