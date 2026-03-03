import { plans } from './constants';
import { PricingCard } from './components/PricingCard';
import { SectionWrapper } from '../section-wrapper';
import { styles } from './styles';

export function Pricing() {
  return (
    <SectionWrapper
      id="pricing"
      title="Цены"
      subtitle="Простые и прозрачные планы, которые настраиваются согласно
            потребностям Вашего бизнеса."
      children={
        <div className={styles.grid}>
          {plans.map((p) => (
            <PricingCard key={p.name} plan={p} />
          ))}
        </div>
      }
    />
  );
}
