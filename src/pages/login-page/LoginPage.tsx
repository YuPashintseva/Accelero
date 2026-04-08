import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GoogleLogin } from '@react-oauth/google';
import { Alert, Button, Divider, Flex, Form, Input, Layout, Typography } from 'antd';
import { login_user } from '../../api/api';
import rocket from '../../assets/rocket.gif';
import { AuthCard } from '../../shared/ui/auth/AuthCard';

type Props = {
  onGoogleSuccess: (idToken: string) => void;
};

export function LoginPage({ onGoogleSuccess }: Props) {
  const navigate = useNavigate();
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
      const message = err instanceof Error ? err.message : 'Error occurred';
      console.log(err);
      setError(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout style={{ minHeight: '100vh', background: '#f8fafc' }}>
      <Layout.Content style={{ padding: 24 }}>
        <Flex align="center" justify="center" style={{ minHeight: 'calc(100vh - 48px)' }}>
          <AuthCard
            logoSrc={rocket}
            brand="Sale Help"
            title="Sign in"
            subtitle="Sign in to continue"
          >
            {error ? (
              <Alert
                type="error"
                showIcon
                message="Sign in failed"
                description={error}
                style={{ marginBottom: 16 }}
              />
            ) : null}

            <Form layout="vertical" onFinish={handleSubmit} requiredMark="optional">
              <Form.Item
                name="email"
                label="Email"
                rules={[
                  { required: true, message: 'Please enter your email' },
                  { type: 'email', message: 'Please enter a valid email' },
                ]}
              >
                <Input size="large" placeholder="name@company.com" autoComplete="email" />
              </Form.Item>

              <Form.Item
                name="password"
                label="Password"
                rules={[{ required: true, message: 'Please enter your password' }]}
              >
                <Input.Password
                  size="large"
                  placeholder="Password"
                  autoComplete="current-password"
                />
              </Form.Item>

              <Button type="primary" htmlType="submit" size="large" block loading={submitting}>
                Sign in
              </Button>
            </Form>

            <Divider style={{ margin: '18px 0' }}>or</Divider>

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
              style={{ marginTop: 16, marginBottom: 0, textAlign: 'center', fontSize: 12 }}
            >
              By continuing, you agree to our Terms &amp; Privacy Policy.
            </Typography.Paragraph>
          </AuthCard>
        </Flex>
      </Layout.Content>
    </Layout>
  );
}
