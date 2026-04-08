import type { ReactNode } from 'react';
import { Typography } from 'antd';

type Props = {
  title: ReactNode;
  subtitle?: ReactNode;
  extra?: ReactNode;
};

export function PageHeader({ title, subtitle, extra }: Props) {
  return (
    <div style={{ marginBottom: 18, marginTop: 6 }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: 16,
          flexWrap: 'wrap',
        }}
      >
        <div>
          <Typography.Title level={2} style={{ margin: 0 }}>
            {title}
          </Typography.Title>
          {subtitle ? (
            <Typography.Paragraph type="secondary" style={{ margin: '6px 0 0' }}>
              {subtitle}
            </Typography.Paragraph>
          ) : null}
        </div>
        {extra ? <div>{extra}</div> : null}
      </div>
    </div>
  );
}

