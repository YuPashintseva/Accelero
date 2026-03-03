import type { ReactNode } from 'react';
import { styles } from './styles';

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
      className={[styles.section, id ? 'scroll-mt-28' : '', className]
        .filter(Boolean)
        .join(' ')}
    >
      <div
        className={[styles.container, contentClassName]
          .filter(Boolean)
          .join(' ')}
      >
        {(title || subtitle) && (
          <div className={styles.headerWrap}>
            {title && <h2 className={styles.title}>{title}</h2>}
            {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
          </div>
        )}

        {children}
      </div>
    </section>
  );
}
