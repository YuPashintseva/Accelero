import { plans } from './constants';
import { PricingCard } from './components/PricingCard';
import { SectionWrapper } from '../section-wrapper';
import { useTranslation } from 'react-i18next';
import { styles } from './styles';

export function Pricing() {
  const { t } = useTranslation('common');

  return (
    <SectionWrapper
      id="pricing"
      title={t('pricing.title')}
      subtitle={t('pricing.subtitle')}
      children={
        <div className={styles.grid}>
          {plans.map((p) => (
            <PricingCard key={p.nameKey} plan={p} />
          ))}
        </div>
      }
    />
  );
}
