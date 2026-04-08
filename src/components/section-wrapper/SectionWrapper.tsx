import type { ReactNode } from 'react';
import { Typography } from 'antd';
import { Container } from '../ui/container';
import { cn } from '../../shared/lib/cn';
import styles from './SectionWrapper.module.scss';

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
  className,
  contentClassName,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={cn(styles.section, className)}
    >
      <Container>
        {(title || subtitle) && (
          <div className={styles.header}>
            {title ? (
              <Typography.Title level={2} className={styles.title}>
                {title}
              </Typography.Title>
            ) : null}
            {subtitle ? (
              <Typography.Paragraph type="secondary" className={styles.subtitle}>
                {subtitle}
              </Typography.Paragraph>
            ) : null}
          </div>
        )}

        <div className={cn(styles.content, contentClassName)}>{children}</div>
      </Container>
    </section>
  );
}
