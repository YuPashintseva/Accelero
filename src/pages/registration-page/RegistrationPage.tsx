import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Alert, Button, Flex, Form, Input, Layout, Typography } from 'antd';
import { register_user } from '../../api/api';
import rocket from '../../assets/rocket.gif';
import { AuthCard } from '../../shared/ui/auth/AuthCard';
import styles from './RegistrationPage.module.scss';

export function RegistrationPage() {
  const navigate = useNavigate();
  const { t } = useTranslation('auth');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (values: {
    email: string;
    password: string;
    confirmPassword: string;
  }) => {
    const { email, password, confirmPassword } = values;
    if (password.trim() !== confirmPassword.trim()) {
      setError(t('validation.passwordsNoMatch'));
      return;
    }
    try {
      setError(null);
      setSubmitting(true);
      const data = await register_user(email, password);
      localStorage.setItem('token', data.accessToken);
      navigate('/');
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
            title={t('register.title')}
            subtitle={t('register.subtitle')}
          >
            {error ? (
              <Alert
                type="error"
                showIcon
                message={t('register.errorTitle')}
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
                  { required: true, message: t('validation.passwordCreateRequired') },
                  { min: 8, message: t('validation.passwordMin') },
                ]}
              >
                <Input.Password
                  size="large"
                  placeholder={t('fields.password.placeholder')}
                  autoComplete="new-password"
                />
              </Form.Item>
              <Form.Item
                name="confirmPassword"
                label={t('fields.confirmPassword.label')}
                rules={[
                  { required: true, message: t('validation.passwordCreateRequired') },
                  { min: 8, message: t('validation.passwordMin') },
                ]}
              >
                <Input.Password
                  size="large"
                  placeholder={t('fields.confirmPassword.placeholder')}
                  autoComplete="new-password"
                />
              </Form.Item>

              <Button
                type="primary"
                htmlType="submit"
                size="large"
                block
                loading={submitting}
              >
                {t('actions.createAccount')}
              </Button>
            </Form>

            <Typography.Paragraph
              type="secondary"
              className={styles.footerText}
            >
              {t('register.terms')}
            </Typography.Paragraph>
          </AuthCard>
        </Flex>
      </Layout.Content>
    </Layout>
  );
}
