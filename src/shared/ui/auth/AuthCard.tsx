import type { ReactNode } from 'react';
import { Card, Flex, Typography } from 'antd';

type Props = {
  logoSrc: string;
  brand: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
};

export function AuthCard({ logoSrc, brand, title, subtitle, children }: Props) {
  return (
    <Card style={{ width: '100%', maxWidth: 420 }} styles={{ body: { padding: 28 } }}>
      <Flex align="center" justify="center" gap={10}>
        <img
          src={logoSrc}
          alt={`${brand} logo`}
          width={40}
          height={40}
          style={{ objectFit: 'contain' }}
        />
        <Typography.Title
          level={3}
          style={{ margin: 0, lineHeight: 1.1, letterSpacing: -0.3 }}
        >
          {brand}
        </Typography.Title>
      </Flex>

      <div style={{ marginTop: 18, textAlign: 'center' }}>
        <Typography.Title level={2} style={{ margin: 0 }}>
          {title}
        </Typography.Title>
        {subtitle ? (
          <Typography.Text type="secondary">{subtitle}</Typography.Text>
        ) : null}
      </div>

      <div style={{ marginTop: 22 }}>{children}</div>
    </Card>
  );
}

