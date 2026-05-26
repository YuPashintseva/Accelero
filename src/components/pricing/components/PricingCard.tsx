import { useState } from 'react';
import {
  billingPeriods,
  getBillingOriginalTotal,
  getBillingSavings,
  getBillingTotal,
  getPlanMonthlyPrice,
  pricingCurrencyUnitKeys,
  type BillingPeriod,
  type Plan,
  type PricingCurrency,
} from '../constants';
import { useTranslation } from 'react-i18next';
import { Button, Card, List, Radio, Tag, Typography } from 'antd';
import { CheckOutlined } from '@ant-design/icons';
import { cn } from '../../../shared/lib/cn';
import styles from './PricingCard.module.scss';

type PricingCardProps = {
  plan: Plan;
  currency: PricingCurrency;
  isSelected: boolean;
  onSelect: () => void;
};

export function PricingCard({
  plan,
  currency,
  isSelected,
  onSelect,
}: PricingCardProps) {
  const { t, i18n } = useTranslation('common');
  const [selectedPeriod, setSelectedPeriod] = useState<BillingPeriod>(
    billingPeriods[0]
  );
  const priceLocale = i18n.language.startsWith('ru') ? 'ru-RU' : 'en-US';

  const formatAmount = (amount: number) => amount.toLocaleString(priceLocale);
  const currencyLabel = t(pricingCurrencyUnitKeys[currency]);
  const monthlyPrice = getPlanMonthlyPrice(plan, currency);

  return (
    <Card
      className={cn(styles.card, isSelected && styles.featured)}
      onClick={onSelect}
      title={
        <div className={styles.cardTitle}>
          <Typography.Text strong className={styles.planName}>
            {t(plan.nameKey)}
          </Typography.Text>
          {plan.planKey === 'business' ? (
            <Tag color="geekblue">Best-seller</Tag>
          ) : null}
        </div>
      }
    >
      <div className={styles.cardBody}>
        <div className={styles.priceRow}>
          <Typography.Title level={1} className={styles.price}>
            {formatAmount(monthlyPrice)}
            {currencyLabel}
          </Typography.Title>
          <Typography.Text type="secondary">
            {t(plan.periodKey)}
          </Typography.Text>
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
        <div className={styles.cta}>
          <div className={styles.billingPeriods}>
            <Typography.Text strong className={styles.billingPeriodsTitle}>
              {t('pricing.billingPeriods.title')}
            </Typography.Text>
            <Radio.Group
              className={styles.billingPeriodsGroup}
              value={selectedPeriod.months}
              onChange={(e) => {
                const period = billingPeriods.find(
                  (p) => p.months === e.target.value
                );
                if (period) setSelectedPeriod(period);
              }}
            >
              {billingPeriods.map((period) => {
                const originalTotal = getBillingOriginalTotal(
                  monthlyPrice,
                  period.months
                );
                const total = getBillingTotal(
                  monthlyPrice,
                  period.months,
                  period.discountPercent
                );
                const savings = getBillingSavings(
                  monthlyPrice,
                  period.months,
                  period.discountPercent
                );

                return (
                  <Radio
                    key={period.months}
                    value={period.months}
                    className={styles.billingPeriodOption}
                  >
                    <span className={styles.billingPeriodLabel}>
                      {t(
                        period.discountPercent === 0
                          ? 'pricing.billingPeriods.optionPlain'
                          : 'pricing.billingPeriods.option',
                        {
                          months: period.months,
                          discount: period.discountPercent,
                        }
                      )}
                    </span>
                    <div className={styles.billingPeriodPrices}>
                      <span
                        className={
                          period.discountPercent !== 0
                            ? styles.billingPeriodOriginal
                            : styles.billingPeriodWithoutDiscount
                        }
                      >
                        {formatAmount(originalTotal)}
                        {currencyLabel}
                      </span>
                      {period.discountPercent !== 0 && (
                        <>
                          <span className={styles.billingPeriodDiscounted}>
                            {formatAmount(total)}
                            {currencyLabel}
                          </span>
                          <Tag
                            className={styles.billingPeriodSavings}
                            color="success"
                          >
                            {t('pricing.billingPeriods.savings', {
                              amount: formatAmount(savings),
                              currency: currencyLabel,
                            })}
                          </Tag>
                        </>
                      )}
                    </div>
                  </Radio>
                );
              })}
            </Radio.Group>
          </div>

          <Button type={isSelected ? 'primary' : 'default'} block>
            {t(plan.ctaKey)}
          </Button>
        </div>
      </div>
    </Card>
  );
}
