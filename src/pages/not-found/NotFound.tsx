import Lottie from 'lottie-react';
import errorPage from '../../assets/Error404.json';
import { useTranslation } from 'react-i18next';
import { Card, Flex, Typography } from 'antd';
import { PageShell } from '../../shared/ui/layout/PageShell';
import styles from './NotFound.module.scss';

export function NotFoundPage() {
  const { t } = useTranslation('common');

  return (
    <PageShell>
      <Flex align="center" justify="center" className={styles.wrap}>
        <Card className={styles.card}>
          <Typography.Title level={2} className={styles.title}>
            {t('notFound.title')}
          </Typography.Title>
          <div className={styles.animation}>
            <Lottie animationData={errorPage} loop autoplay />
          </div>
        </Card>
      </Flex>
    </PageShell>
  );
}
