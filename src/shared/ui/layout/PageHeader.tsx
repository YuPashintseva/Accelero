import type { ReactNode } from 'react';
import { Typography } from 'antd';
import styles from './PageHeader.module.scss';

type Props = {
  title: ReactNode;
  subtitle?: ReactNode;
  extra?: ReactNode;
};

export function PageHeader({ title, subtitle, extra }: Props) {
  return (
    <div className={styles.wrap}>
      <div className={styles.row}>
        <div>
          <Typography.Title level={2} className={styles.title}>
            {title}
          </Typography.Title>
          {subtitle ? (
            <Typography.Paragraph type="secondary" className={styles.subtitle}>
              {subtitle}
            </Typography.Paragraph>
          ) : null}
        </div>
        {extra ? <div>{extra}</div> : null}
      </div>
    </div>
  );
}

