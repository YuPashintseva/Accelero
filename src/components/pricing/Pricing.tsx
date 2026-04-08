import { plans } from './constants';
import { PricingCard } from './components/PricingCard';
import { SectionWrapper } from '../section-wrapper';
import { useTranslation } from 'react-i18next';
import { Col, Row } from 'antd';

export function Pricing() {
  const { t } = useTranslation('common');

  return (
    <SectionWrapper
      id="pricing"
      title={t('pricing.title')}
      subtitle={t('pricing.subtitle')}
      children={
        <Row gutter={[16, 16]} align="stretch">
          {plans.map((p) => (
            <Col key={p.nameKey} xs={24} md={12}>
              <PricingCard plan={p} />
            </Col>
          ))}
        </Row>
      }
    />
  );
}
