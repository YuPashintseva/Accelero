import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Alert, Button, Flex, Form, Input, Layout, Typography } from 'antd';
import { register_user } from '../../api/api';
import rocket from '../../assets/rocket.gif';
import { AuthCard } from '../../shared/ui/auth/AuthCard';
import styles from './RegistrationPage.module.scss';

export function RegistrationPage() {
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (values: { email: string; password: string }) => {
    try {
      setError(null);
      setSubmitting(true);
      const data = await register_user(values.email, values.password);
      localStorage.setItem('token', data.accessToken);
      navigate('/');
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Error occurred';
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
            title="Create account"
            subtitle="Start using Accellero in minutes"
          >
            {error ? (
              <Alert
                type="error"
                showIcon
                message="Registration failed"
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
                label="Email"
                rules={[
                  { required: true, message: 'Please enter your email' },
                  { type: 'email', message: 'Please enter a valid email' },
                ]}
              >
                <Input
                  size="large"
                  placeholder="name@company.com"
                  autoComplete="email"
                />
              </Form.Item>

              <Form.Item
                name="password"
                label="Password"
                rules={[
                  { required: true, message: 'Please create a password' },
                  { min: 6, message: 'Use at least 6 characters' },
                ]}
              >
                <Input.Password
                  size="large"
                  placeholder="Password"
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
                Create account
              </Button>
            </Form>

            <Typography.Paragraph
              type="secondary"
              className={styles.footerText}
            >
              By continuing, you agree to our Terms &amp; Privacy Policy.
            </Typography.Paragraph>
          </AuthCard>
        </Flex>
      </Layout.Content>
    </Layout>
  );
}
