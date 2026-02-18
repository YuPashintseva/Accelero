import { styles } from './styles';
import { plans } from './constants';
import { PricingCard } from './components/PricingCard';

export function Pricing() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.headerWrap}>
          <h2 className={styles.title}>Цены</h2>
          <p className={styles.subtitle}>
            Простые и прозрачные планы, которые настраиваются согласно
            потребностям Вашего бизнеса.
          </p>
        </div>

        <div className={styles.grid}>
          {plans.map((p) => (
            <PricingCard key={p.name} plan={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
