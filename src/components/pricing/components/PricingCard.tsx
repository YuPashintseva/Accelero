import { CheckIcon } from '@heroicons/react/20/solid';
import type { Plan } from '../constants';
import { styles } from './styles';

export function PricingCard({ plan }: { plan: Plan }) {
  const isFeatured = Boolean(plan.featured);

  return (
    <div
      className={[
        styles.base,
        isFeatured ? styles.featured : styles.muted,
      ].join(' ')}
    >
      <div className={styles.name}>{plan.name}</div>

      <div className={styles.priceRow}>
        <div className={styles.price}>
          {plan.price}
          {plan.currency}
        </div>
        <div className={styles.period}>{plan.period}</div>
      </div>

      <p className={styles.desc}>{plan.description}</p>

      <ul className={styles.list}>
        {plan.features.map((f) => (
          <li key={f} className={styles.li}>
            <span className={styles.iconWrap}>
              <CheckIcon />
            </span>
            <span>{f}</span>
          </li>
        ))}
      </ul>

      <div className={styles.buttonWrap}>
        <button
          className={[
            styles.btnBase,
            isFeatured ? styles.btnFeatured : styles.btnGhost,
          ].join(' ')}
          type="button"
        >
          {plan.cta}
        </button>
      </div>
    </div>
  );
}
