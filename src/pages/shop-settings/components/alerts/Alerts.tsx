import { useTranslation } from 'react-i18next';
import { memo, useEffect, useState } from 'react';
import {
  Alert as AntAlert,
  Button,
  Card,
  Flex,
  Form,
  InputNumber,
  Select,
} from 'antd';
import { createAlert } from '../../services';
import {
  ALERT_TYPES,
  type AlertType,
  type CreateAlertPayload,
} from '../../types';
import type { AlertsProps } from './types';
import { AlertsTable } from '../alertsTable';
import { useAlertsData } from './hooks/useAlertsData';
import styles from './Alerts.module.scss';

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

  const {
    page,
    setPage,
    state: alertsState,
    resetToFirstPageAndReload,
  } = useAlertsData(shopId);

  useEffect(() => {
    if (alertType !== 'stock_low') {
      setStockLowMin('');
    }
    if (alertType !== 'price_drop') {
      setPriceDropMinAmount('');
      setPriceDropMinPercent('');
    }
  }, [alertType]);

  const selectedProductsValue = [...selectedProductIDs];

  const formDisabled = !shopId || productsLoading;
  const isStockLowValid =
    alertType !== 'stock_low' ||
    (Number(stockLowMin) >= 1 && stockLowMin !== '');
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

  async function handleSubmit() {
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

  const ALERTS_FORM = 'settings.tabs.alerts.form';

  return (
    <div>
      <Card title={t(`${ALERTS_FORM}.title`)} className={styles.formCard}>
        {!shopId ? (
          <AntAlert
            type="warning"
            showIcon
            message={t(`${ALERTS_FORM}.noShop`)}
            className={styles.mb12}
          />
        ) : null}

        {productsError ? (
          <AntAlert
            type="error"
            showIcon
            message="Products error"
            description={productsError}
            className={styles.mb12}
          />
        ) : null}

        {submitError ? (
          <AntAlert
            type="error"
            showIcon
            message="Error"
            description={submitError}
            className={styles.mb12}
          />
        ) : null}

        <Form layout="vertical" onFinish={() => void handleSubmit()}>
          <Form.Item
            name="alertType"
            label={t(`${ALERTS_FORM}.alertTypeLabel`)}
          >
            <Select
              placeholder={String(t(`${ALERTS_FORM}.alertTypePlaceholder`))}
              value={alertType || undefined}
              onChange={(v) => setAlertType((v || '') as AlertType | '')}
              disabled={formDisabled}
              options={ALERT_TYPES.map((key) => ({
                value: key,
                label: t(`${ALERTS_FORM}.alertTypes.${key}`),
              }))}
            />
          </Form.Item>

          {alertType === 'stock_low' ? (
            <Form.Item
              name="stockLowMin"
              label={t(`${ALERTS_FORM}.stockLowMinLabel`)}
            >
              <InputNumber
                min={1}
                step={1}
                className={styles.fullWidth}
                placeholder={String(t(`${ALERTS_FORM}.stockLowMinPlaceholder`))}
                value={stockLowMin === '' ? null : Number(stockLowMin)}
                onChange={(v) => setStockLowMin(v == null ? '' : String(v))}
                disabled={formDisabled}
              />
            </Form.Item>
          ) : null}

          {alertType === 'price_drop' ? (
            <Card size="small" title={t(`${ALERTS_FORM}.priceDropLabel`)}>
              <div className={styles.hintText}>
                {t(`${ALERTS_FORM}.priceDropHint`)}
              </div>
              <Flex gap={12} wrap>
                <div className={styles.flexField}>
                  <Form.Item
                    name="priceDropMinAmount"
                    label={t(`${ALERTS_FORM}.priceDropMinAmountLabel`)}
                  >
                    <InputNumber
                      min={0}
                      step={0.01}
                      className={styles.fullWidth}
                      placeholder={String(
                        t(`${ALERTS_FORM}.priceDropMinAmountPlaceholder`)
                      )}
                      value={
                        priceDropMinAmount === ''
                          ? null
                          : Number(priceDropMinAmount)
                      }
                      onChange={(v) =>
                        setPriceDropMinAmount(v == null ? '' : String(v))
                      }
                      disabled={formDisabled}
                    />
                  </Form.Item>
                </div>
                <div className={styles.flexField}>
                  <Form.Item
                    name="priceDropMinPercent"
                    label={t(`${ALERTS_FORM}.priceDropMinPercentLabel`)}
                  >
                    <InputNumber
                      min={0}
                      step={0.01}
                      className={styles.fullWidth}
                      placeholder={String(
                        t(`${ALERTS_FORM}.priceDropMinPercentPlaceholder`)
                      )}
                      value={
                        priceDropMinPercent === ''
                          ? null
                          : Number(priceDropMinPercent)
                      }
                      onChange={(v) =>
                        setPriceDropMinPercent(v == null ? '' : String(v))
                      }
                      disabled={formDisabled}
                    />
                  </Form.Item>
                </div>
              </Flex>
            </Card>
          ) : null}

          <Form.Item label={t(`${ALERTS_FORM}.productsLabel`)}>
            <Select
              mode="multiple"
              value={selectedProductsValue}
              onChange={(values) => {
                const next = new Set<number>(
                  values
                    .map((v) => (typeof v === 'number' ? v : Number(v)))
                    .filter(Number.isFinite)
                );
                if (next.has(0)) {
                  setSelectedProductIDs(new Set([0]));
                } else {
                  setSelectedProductIDs(next);
                }
              }}
              placeholder={String(
                t(`${ALERTS_FORM}.productsSearchPlaceholder`)
              )}
              disabled={formDisabled}
              options={products.map((p) => ({ value: p.id, label: p.title }))}
            />
            <div className={styles.productsHint}>
              {t(`${ALERTS_FORM}.productsHint`)}
            </div>
          </Form.Item>
          <div className={styles.buttonWrapper}>
            <Button
              type="primary"
              htmlType="submit"
              disabled={!canSubmit || isSubmitting}
              loading={isSubmitting}
            >
              {t(`${ALERTS_FORM}.submit`)}
            </Button>
          </div>
        </Form>
      </Card>

      <AlertsTable
        state={alertsState}
        products={products}
        page={page}
        onPageChange={setPage}
      />
    </div>
  );
});
