import type { ReactNode } from 'react';
import { Card, Flex, Typography } from 'antd';
import { Rocket } from 'lucide-react';
import styles from './AuthCard.module.scss';

type Props = {
  logoSrc?: string;
  brand: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
};

export function AuthCard({ logoSrc, brand, title, subtitle, children }: Props) {
  return (
    <Card className={styles.card}>
      <Flex align="center" justify="center" gap={10}>
        {logoSrc ? (
          <img
            src={logoSrc}
            alt={`${brand} logo`}
            width={40}
            height={40}
            className={styles.logo}
          />
        ) : (
          <Rocket size={28} color="#9b12b1" strokeWidth={1.8} aria-hidden="true" />
        )}
        <Typography.Title
          level={3}
          className={styles.brandTitle}
        >
          {brand}
        </Typography.Title>
      </Flex>

      <div className={styles.heading}>
        <Typography.Title level={2} className={styles.title}>
          {title}
        </Typography.Title>
        {subtitle ? (
          <Typography.Text type="secondary">{subtitle}</Typography.Text>
        ) : null}
      </div>

      <div className={styles.content}>{children}</div>
    </Card>
  );
}

