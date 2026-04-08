import type { Plan } from '../constants';
import { useTranslation } from 'react-i18next';
import { Button, Card, List, Tag, Typography } from 'antd';
import { CheckOutlined } from '@ant-design/icons';
import { cn } from '../../../shared/lib/cn';
import styles from './PricingCard.module.scss';

export function PricingCard({ plan }: { plan: Plan }) {
  const isFeatured = Boolean(plan.featured);
  const { t } = useTranslation('common');

  return (
    <Card
      className={cn(styles.card, isFeatured && styles.featured)}
      title={
        <div className={styles.cardTitle}>
          <Typography.Text strong className={styles.planName}>
            {t(plan.nameKey)}
          </Typography.Text>
          {isFeatured ? <Tag color="geekblue">Popular</Tag> : null}
        </div>
      }
    >
      <div className={styles.priceRow}>
        <Typography.Title level={1} className={styles.price}>
          {plan.price}
          {t(plan.currencyKey)}
        </Typography.Title>
        <Typography.Text type="secondary">{t(plan.periodKey)}</Typography.Text>
      </div>

      <Typography.Paragraph type="secondary" className={styles.description}>
        {t(plan.descriptionKey)}
      </Typography.Paragraph>

      <List
        size="small"
        dataSource={plan.featureKeys}
        renderItem={(key) => (
          <List.Item>
            <div className={styles.featureRow}>
              <CheckOutlined className={styles.checkIcon} />
              <span>{t(key)}</span>
            </div>
          </List.Item>
        )}
      />

      <Button type={isFeatured ? 'primary' : 'default'} block className={styles.cta}>
        {t(plan.ctaKey)}
      </Button>
    </Card>
  );
}
