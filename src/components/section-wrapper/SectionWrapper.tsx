import type { ReactNode } from 'react';
import { Typography } from 'antd';
import { Container } from '../ui/container';

type SectionWrapperProps = {
  id: string;
  title: string;
  subtitle: string;
  children: ReactNode;
  className?: string; // если захочешь доп. классы секции
  contentClassName?: string; // если захочешь доп. классы контейнера/контента
};

export function SectionWrapper({
  id,
  title,
  subtitle,
  children,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      style={{
        paddingTop: 28,
        paddingBottom: 28,
        scrollMarginTop: 112,
        background: 'transparent',
      }}
    >
      <Container>
        {(title || subtitle) && (
          <div style={{ maxWidth: 760, margin: '0 auto', textAlign: 'center' }}>
            {title ? (
              <Typography.Title level={2} style={{ marginTop: 0 }}>
                {title}
              </Typography.Title>
            ) : null}
            {subtitle ? (
              <Typography.Paragraph type="secondary" style={{ marginTop: 6 }}>
                {subtitle}
              </Typography.Paragraph>
            ) : null}
          </div>
        )}

        <div style={{ marginTop: 16 }}>{children}</div>
      </Container>
    </section>
  );
}
