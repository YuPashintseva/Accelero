import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, Flex, Typography } from 'antd';
import { PageShell } from '../../shared/ui/layout/PageShell';
import { PageHeader } from '../../shared/ui/layout/PageHeader';
import step1 from '../../assets/step1.png';
import step2 from '../../assets/step2.png';
import step3 from '../../assets/step3.png';
import step4 from '../../assets/step4.png';
import step5 from '../../assets/step5.png';
import styles from './TokenInstructionsPage.module.scss';

const STEP_IMAGES = [step1, step2, step3, step4, step5] as const;
const STEP_NUMBERS = [1, 2, 3, 4, 5] as const;

export function TokenInstructionsPage() {
  const { t } = useTranslation('tokenInstructionsPage');

  const steps = useMemo(
    () =>
      STEP_NUMBERS.map((n, idx) => ({
        n,
        image: STEP_IMAGES[idx],
      })),
    []
  );

  return (
    <PageShell>
      <div className={styles.pageHeaderWrap}>
        <PageHeader title={t('header.title')} subtitle={t('header.subtitle')} />
      </div>

      <Flex vertical gap={16}>
        {steps.map(({ n, image }) => (
          <Card key={n} className={styles.stepCard}>
            <Typography.Title level={4} style={{ marginTop: 0 }}>
              {t('stepTitle', { n })}
            </Typography.Title>
            <Typography.Paragraph type="secondary" style={{ marginBottom: 0 }}>
              {t(`steps.${n}.description`)}
            </Typography.Paragraph>
            <img
              className={styles.stepImage}
              src={image}
              alt={t(`steps.${n}.imageAlt`)}
            />
          </Card>
        ))}
      </Flex>
    </PageShell>
  );
}
