import { useTranslation } from 'react-i18next';
import {
  memo,
  type FormEvent,
  useEffect,
  useState,
} from 'react';
import { createAlert } from '../../services';
import {
  ALERT_TYPES,
  type AlertType,
  type CreateAlertPayload,
} from '../../types';
import type { AlertsProps } from './types';
import { styles } from '../../styles';
import { alertComponentStyles } from './styles';
import { ProductPicker } from './ProductPicker';
import { AlertsTable } from './AlertsTable';
import { useAlertsData } from './hooks/useAlertsData';

export const Alerts = memo(function Alerts({
  shopId,
  products,
  productsLoading,
  productsError,
}: AlertsProps) {
  const { t } = useTranslation('shopSettingsPage');
  const [alertType, setAlertType] = useState<AlertType | ''>('');
  const [stockLowMin, setStockLowMin] = useState<string>('');
  const [priceDropMinAmount, setPriceDropMinAmount] = useState<string>('');
  const [priceDropMinPercent, setPriceDropMinPercent] = useState<string>('');
  const [selectedProductIDs, setSelectedProductIDs] = useState<Set<number>>(
    () => new Set()
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const { page, setPage, state: alertsState, resetToFirstPageAndReload } =
    useAlertsData(shopId);

  useEffect(() => {
    if (alertType !== 'stock_low') {
      setStockLowMin('');
    }
    if (alertType !== 'price_drop') {
      setPriceDropMinAmount('');
      setPriceDropMinPercent('');
    }
  }, [alertType]);

  const addProduct = (productID: number) => {
    setSelectedProductIDs((prev) => {
      const next = new Set(prev);
      if (productID === 0) next.clear();
      next.add(productID);
      return next;
    });
  };

  const removeProduct = (productID: number) => {
    setSelectedProductIDs((prev) => {
      const next = new Set(prev);
      next.delete(productID);
      return next;
    });
  };

  const formDisabled = !shopId || productsLoading;
  const isStockLowValid =
    alertType !== 'stock_low' || (Number(stockLowMin) >= 1 && stockLowMin !== '');
  const isPriceDropValid =
    alertType !== 'price_drop' ||
    (Number(priceDropMinAmount) > 0 && priceDropMinAmount !== '') ||
    (Number(priceDropMinPercent) > 0 && priceDropMinPercent !== '');
  const canSubmit =
    Boolean(shopId) &&
    !productsLoading &&
    Boolean(alertType) &&
    selectedProductIDs.size > 0 &&
    isStockLowValid &&
    isPriceDropValid;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!canSubmit || !alertType) {
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const shopIdNumber = Number(shopId);
      if (!Number.isFinite(shopIdNumber)) {
        throw new Error('Invalid shop id');
      }

      const selectedIDs = [...selectedProductIDs];
      const isAllProducts = selectedProductIDs.has(0);

      const createPayload: CreateAlertPayload = {
        type: alertType,
        ...(isAllProducts
          ? {}
          : selectedIDs.length === 1
            ? { productId: selectedIDs[0]! }
            : { productId: selectedIDs }),
      };

      if (alertType === 'stock_low') {
        createPayload.payload = {
          amount: Number(stockLowMin),
          mode: 'any',
        };
      }

      if (alertType === 'price_drop') {
        const amount =
          priceDropMinAmount !== '' && Number(priceDropMinAmount) > 0
            ? Number(priceDropMinAmount)
            : undefined;
        const percent =
          priceDropMinPercent !== '' && Number(priceDropMinPercent) > 0
            ? Number(priceDropMinPercent)
            : undefined;

        createPayload.payload = {
          ...(amount != null ? { amount } : {}),
          ...(percent != null ? { percent } : {}),
          mode: 'any',
        };
      }

      await createAlert(createPayload, shopIdNumber);

      setAlertType('');
      setStockLowMin('');
      setPriceDropMinAmount('');
      setPriceDropMinPercent('');
      setSelectedProductIDs(() => new Set());
      await resetToFirstPageAndReload();
    } catch (e) {
      setSubmitError(e instanceof Error ? e.message : 'Error');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className={styles.alerts.container}>
      <form
        className={styles.alerts.formSection}
        onSubmit={handleSubmit}
        aria-disabled={formDisabled}
      >
        <h2 className={styles.alerts.formTitle}>
          {t('settings.tabs.alerts.form.title')}
        </h2>

        {!shopId && (
          <p className={alertComponentStyles.noShopText}>
            {t('settings.tabs.alerts.form.noShop')}
          </p>
        )}

        {submitError && (
          <div className={alertComponentStyles.productsErrorBox} role="alert">
            {submitError}
          </div>
        )}

        <div className={styles.alerts.formFields}>
          {/* Alert Types */}
          <div className={styles.alerts.formField}>
            <label htmlFor="alert-type" className={styles.alerts.formLabel}>
              {t('settings.tabs.alerts.form.alertTypeLabel')}
            </label>
            <select
              id="alert-type"
              className={styles.alerts.formSelect}
              value={alertType}
              onChange={(e) =>
                setAlertType((e.target.value || '') as AlertType | '')
              }
              disabled={formDisabled}
            >
              <option value="" disabled>
                {t('settings.tabs.alerts.form.alertTypePlaceholder')}
              </option>
              {ALERT_TYPES.map((key) => (
                <option key={key} value={key}>
                  {t(`settings.tabs.alerts.form.alertTypes.${key}`)}
                </option>
              ))}
            </select>
          </div>

          {alertType === 'stock_low' && (
            <div className={styles.alerts.formField}>
              <label htmlFor="stock-low-min" className={styles.alerts.formLabel}>
                {t('settings.tabs.alerts.form.stockLowMinLabel')}
              </label>
              <input
                id="stock-low-min"
                type="number"
                min={1}
                step={1}
                inputMode="numeric"
                className={styles.alerts.productPickerInput}
                placeholder={t('settings.tabs.alerts.form.stockLowMinPlaceholder')}
                value={stockLowMin}
                onChange={(e) => setStockLowMin(e.target.value)}
                disabled={formDisabled}
              />
            </div>
          )}

          {alertType === 'price_drop' && (
            <div className={styles.alerts.formField}>
              <span className={styles.alerts.formLabel}>
                {t('settings.tabs.alerts.form.priceDropLabel')}
              </span>
              <p className={styles.alerts.formHint}>
                {t('settings.tabs.alerts.form.priceDropHint')}
              </p>

              <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="price-drop-min-amount"
                    className={styles.alerts.formLabel}
                  >
                    {t('settings.tabs.alerts.form.priceDropMinAmountLabel')}
                  </label>
                  <input
                    id="price-drop-min-amount"
                    type="number"
                    min={0}
                    step="0.01"
                    inputMode="decimal"
                    className={styles.alerts.productPickerInput}
                    placeholder={t(
                      'settings.tabs.alerts.form.priceDropMinAmountPlaceholder'
                    )}
                    value={priceDropMinAmount}
                    onChange={(e) => setPriceDropMinAmount(e.target.value)}
                    disabled={formDisabled}
                  />
                </div>

                <div>
                  <label
                    htmlFor="price-drop-min-percent"
                    className={styles.alerts.formLabel}
                  >
                    {t('settings.tabs.alerts.form.priceDropMinPercentLabel')}
                  </label>
                  <input
                    id="price-drop-min-percent"
                    type="number"
                    min={0}
                    step="0.01"
                    inputMode="decimal"
                    className={styles.alerts.productPickerInput}
                    placeholder={t(
                      'settings.tabs.alerts.form.priceDropMinPercentPlaceholder'
                    )}
                    value={priceDropMinPercent}
                    onChange={(e) => setPriceDropMinPercent(e.target.value)}
                    disabled={formDisabled}
                  />
                </div>
              </div>
            </div>
          )}

          <ProductPicker
            products={products}
            selectedProductIDs={selectedProductIDs}
            disabled={formDisabled}
            productsLoading={productsLoading}
            productsError={productsError}
            label={t('settings.tabs.alerts.form.productsLabel')}
            hint={t('settings.tabs.alerts.form.productsHint')}
            loadingText={t('settings.tabs.alerts.form.productsLoading')}
            emptyText={t('settings.tabs.alerts.form.productsEmpty')}
            allSelectedText={t('settings.tabs.alerts.form.productsAllSelected')}
            noMatchesText={t('settings.tabs.alerts.form.productsNoMatches')}
            removeAriaLabel={(title) =>
              t('settings.tabs.alerts.form.removeProductAria', { title })
            }
            searchPlaceholder={t(
              'settings.tabs.alerts.form.productsSearchPlaceholder'
            )}
            onAdd={addProduct}
            onRemove={removeProduct}
          />

          <div className={styles.alerts.formSubmitRow}>
            <button
              type="submit"
              className={styles.alerts.formSubmit}
              disabled={!canSubmit || isSubmitting}
            >
              {t('settings.tabs.alerts.form.submit')}
            </button>
          </div>
        </div>
      </form>

      <AlertsTable
        state={alertsState}
        products={products}
        page={page}
        onPageChange={setPage}
      />
    </div>
  );
});
