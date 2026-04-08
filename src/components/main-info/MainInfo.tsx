import Lottie from 'lottie-react';
import animationData from '../../assets/share.json';
import { useTranslation } from 'react-i18next';
import { Container } from '../ui/container';
import { Typography } from 'antd';

export function MainInfo() {
  const { t } = useTranslation('common');

  return (
    <section id="main" style={{ paddingTop: 8, paddingBottom: 8 }}>
      <Container>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <Typography.Title level={1} style={{ maxWidth: 980, marginTop: 16 }}>
            {t('mainInfo.title.before')}{' '}
            <span style={{ color: '#4f46e5' }}>{t('mainInfo.title.highlight')}</span>{' '}
            {t('mainInfo.title.after')}
          </Typography.Title>

          <Typography.Paragraph type="secondary" style={{ maxWidth: 640, fontSize: 16 }}>
            {t('mainInfo.description')}
          </Typography.Paragraph>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ width: '100%', maxWidth: 460 }}>
              <Lottie animationData={animationData} loop autoplay />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
