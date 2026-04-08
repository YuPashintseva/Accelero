import type { Plan } from '../constants';
import { useTranslation } from 'react-i18next';
import { Button, Card, List, Tag, Typography } from 'antd';
import { CheckOutlined } from '@ant-design/icons';

export function PricingCard({ plan }: { plan: Plan }) {
  const isFeatured = Boolean(plan.featured);
  const { t } = useTranslation('common');

  return (
    <Card
      style={{
        height: '100%',
        borderRadius: 16,
        borderColor: isFeatured ? '#c7d2fe' : undefined,
        boxShadow: isFeatured ? '0 10px 30px rgba(15,23,42,0.08)' : undefined,
      }}
      title={
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Typography.Text strong style={{ color: '#4f46e5' }}>
            {t(plan.nameKey)}
          </Typography.Text>
          {isFeatured ? <Tag color="geekblue">Popular</Tag> : null}
        </div>
      }
    >
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
        <Typography.Title level={1} style={{ margin: 0 }}>
          {plan.price}
          {t(plan.currencyKey)}
        </Typography.Title>
        <Typography.Text type="secondary">{t(plan.periodKey)}</Typography.Text>
      </div>

      <Typography.Paragraph type="secondary" style={{ marginTop: 12 }}>
        {t(plan.descriptionKey)}
      </Typography.Paragraph>

      <List
        size="small"
        dataSource={plan.featureKeys}
        renderItem={(key) => (
          <List.Item>
            <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
              <CheckOutlined style={{ color: '#4f46e5', marginTop: 2 }} />
              <span>{t(key)}</span>
            </div>
          </List.Item>
        )}
      />

      <Button
        type={isFeatured ? 'primary' : 'default'}
        block
        style={{ marginTop: 14 }}
      >
        {t(plan.ctaKey)}
      </Button>
    </Card>
  );
}
