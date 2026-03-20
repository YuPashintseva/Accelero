import { CheckIcon } from '@heroicons/react/20/solid';
import type { Plan } from '../constants';
import { useTranslation } from 'react-i18next';
import { styles } from './styles';

export function PricingCard({ plan }: { plan: Plan }) {
  const isFeatured = Boolean(plan.featured);
  const { t } = useTranslation('common');

  return (
    <div
      className={[
        styles.base,
        isFeatured ? styles.featured : styles.muted,
      ].join(' ')}
    >
      <div className={styles.name}>{t(plan.nameKey)}</div>

      <div className={styles.priceRow}>
        <div className={styles.price}>
          {plan.price}
          {t(plan.currencyKey)}
        </div>
        <div className={styles.period}>{t(plan.periodKey)}</div>
      </div>

      <p className={styles.desc}>{t(plan.descriptionKey)}</p>

      <ul className={styles.list}>
        {plan.featureKeys.map((key) => (
          <li key={key} className={styles.li}>
            <span className={styles.iconWrap}>
              <CheckIcon />
            </span>
            <span>{t(key)}</span>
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
          {t(plan.ctaKey)}
        </button>
      </div>
    </div>
  );
}
