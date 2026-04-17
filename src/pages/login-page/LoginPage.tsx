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
import { login_user } from '../../api/api';
import rocket from '../../assets/rocket.gif';
import { AuthCard } from '../../shared/ui/auth/AuthCard';
import styles from './LoginPage.module.scss';

type Props = {
  onGoogleSuccess: (idToken: string) => void;
};

export function LoginPage({ onGoogleSuccess }: Props) {
  const navigate = useNavigate();
  const { t } = useTranslation('auth');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (values: { email: string; password: string }) => {
    try {
      setError(null);
      setSubmitting(true);
      const data = await login_user(values.email, values.password);
      localStorage.setItem('token', data.accessToken);
      navigate('/shops');
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : t('errors.occurred');
      console.log(err);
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
              onFinish={handleSubmit}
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
                  if (!idToken) return;
                  onGoogleSuccess(idToken);
                }}
                onError={() => {
                  console.log('Google login failed');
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
