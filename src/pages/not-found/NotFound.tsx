import Lottie from 'lottie-react';
import errorPage from '../../assets/Error404.json';
import { useTranslation } from 'react-i18next';
import { Card, Flex, Typography } from 'antd';
import { PageShell } from '../../shared/ui/layout/PageShell';

export function NotFoundPage() {
  const { t } = useTranslation('common');

  return (
    <PageShell>
      <Flex align="center" justify="center" style={{ padding: '36px 0' }}>
        <Card style={{ width: '100%', maxWidth: 720 }}>
          <Typography.Title level={2} style={{ marginTop: 0 }}>
            {t('notFound.title')}
          </Typography.Title>
          <div style={{ width: '100%', maxWidth: 340, margin: '0 auto' }}>
            <Lottie animationData={errorPage} loop autoplay />
          </div>
        </Card>
      </Flex>
    </PageShell>
  );
}
