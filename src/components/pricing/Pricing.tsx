import { useState } from 'react';
import {
  plans,
  pricingCurrencyLabelKeys,
  type PricingCurrency,
} from './constants';
import { PricingCard } from './components/PricingCard';
import { SectionWrapper } from '../section-wrapper';
import { useTranslation } from 'react-i18next';
import { Col, Flex, Row, Segmented } from 'antd';
import styles from './Pricing.module.scss';

const defaultSelectedPlanKey =
  plans.find((p) => p.featured)?.nameKey ?? plans[0].nameKey;

export function Pricing() {
  const { t } = useTranslation('common');
  const [selectedPlanKey, setSelectedPlanKey] = useState(defaultSelectedPlanKey);
  const [currency, setCurrency] = useState<PricingCurrency>('usd');

  const currencyOptions: { label: string; value: PricingCurrency }[] = [
    { label: t(pricingCurrencyLabelKeys.usd), value: 'usd' },
    { label: t(pricingCurrencyLabelKeys.kzt), value: 'kzt' },
    { label: t(pricingCurrencyLabelKeys.rub), value: 'rub' },
  ];

  return (
    <SectionWrapper
      id="pricing"
      title={t('pricing.title')}
      subtitle={t('pricing.subtitle')}
      children={
        <>
          <Flex justify="center" className={styles.currencyToggle}>
            <Segmented
              options={currencyOptions}
              value={currency}
              onChange={(value) => setCurrency(value as PricingCurrency)}
            />
          </Flex>
          <Row gutter={[16, 16]} align="stretch">
            {plans.map((p) => (
              <Col key={p.nameKey} xs={24} md={8} className={styles.col}>
                <PricingCard
                  plan={p}
                  currency={currency}
                  isSelected={selectedPlanKey === p.nameKey}
                  onSelect={() => setSelectedPlanKey(p.nameKey)}
                />
              </Col>
            ))}
          </Row>
        </>
      }
    />
  );
}
