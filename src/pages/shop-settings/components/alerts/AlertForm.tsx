import { useTranslation } from 'react-i18next';
import { useEffect, useMemo, useState } from 'react';
import {
  Alert as AntAlert,
  Button,
  Card,
  Flex,
  Form,
  InputNumber,
  Select,
} from 'antd';
import {
  ALERT_TYPES,
  type AlertType,
  type CreateAlertPayload,
  type Product,
} from '../../types';
import styles from './Alerts.module.scss';

export type AlertFormValues = {
  alertType?: AlertType;
  stockLowMin?: number | null;
  priceDropMinAmount?: number | null;
  priceDropMinPercent?: number | null;
  productIds?: number[];
};

export function getInitialAlertFormValues(params: {
  type?: unknown;
  productId?: unknown;
  payload?: unknown;
}): AlertFormValues {
  const alertType =
    params.type === 'stock_zero' ||
    params.type === 'stock_low' ||
    params.type === 'price_drop'
      ? (params.type as AlertType)
      : undefined;

  const productIdRaw = params.productId;
  const productIds: number[] =
    productIdRaw == null
      ? [0]
      : Array.isArray(productIdRaw)
      ? productIdRaw
          .map((v) => (typeof v === 'number' ? v : Number(v)))
          .filter((v) => Number.isFinite(v))
      : [
          typeof productIdRaw === 'number'
            ? productIdRaw
            : Number(productIdRaw),
        ].filter((v) => Number.isFinite(v));

  const payloadObj = (params.payload ?? null) as
    | { amount?: unknown; percent?: unknown }
    | null
    | undefined;

  const amount =
    payloadObj && typeof payloadObj.amount === 'number' && payloadObj.amount > 0
      ? payloadObj.amount
      : null;
  const percent =
    payloadObj &&
    typeof payloadObj.percent === 'number' &&
    payloadObj.percent > 0
      ? payloadObj.percent
      : null;

  return {
    alertType,
    stockLowMin: alertType === 'stock_low' ? amount : null,
    priceDropMinAmount: alertType === 'price_drop' ? amount : null,
    priceDropMinPercent: alertType === 'price_drop' ? percent : null,
    productIds: productIds.length ? productIds : [0],
  };
}

export function buildAlertPayloadFromForm(
  values: AlertFormValues
): CreateAlertPayload | null {
  const {
    alertType,
    stockLowMin,
    priceDropMinAmount,
    priceDropMinPercent,
    productIds,
  } = values;

  if (!alertType) return null;
  if (!productIds || productIds.length === 0) return null;

  const isAllProducts = productIds.includes(0);
  const selectedIDs = productIds.filter((id) => id !== 0);

  const payload: CreateAlertPayload = {
    type: alertType,
    ...(isAllProducts
      ? {}
      : selectedIDs.length === 1
      ? { productId: selectedIDs[0]! }
      : { productId: selectedIDs }),
  };

  if (alertType === 'stock_low') {
    const amountNumber = typeof stockLowMin === 'number' ? stockLowMin : NaN;
    if (!Number.isFinite(amountNumber) || amountNumber < 1) return null;
    payload.payload = { amount: amountNumber, mode: 'any' };
  }

  if (alertType === 'price_drop') {
    const amount =
      typeof priceDropMinAmount === 'number' && priceDropMinAmount > 0
        ? priceDropMinAmount
        : undefined;
    const percent =
      typeof priceDropMinPercent === 'number' && priceDropMinPercent > 0
        ? priceDropMinPercent
        : undefined;
    if (amount == null && percent == null) return null;
    payload.payload = {
      ...(amount != null ? { amount } : {}),
      ...(percent != null ? { percent } : {}),
      mode: 'any',
    };
  }

  return payload;
}

type Props = {
  shopId?: string;
  products: Product[];
  productsLoading: boolean;
  productsError: string | null;
  submitLabel: string;
  initialValues?: AlertFormValues;
  onSubmit: (
    payload: CreateAlertPayload,
    shopIdNumber: number
  ) => Promise<void>;
  onAfterSubmit?: () => void;
};

export function AlertForm({
  shopId,
  products,
  productsLoading,
  productsError,
  submitLabel,
  initialValues,
  onSubmit,
  onAfterSubmit,
}: Props) {
  const { t } = useTranslation('shopSettingsPage');
  const [form] = Form.useForm<AlertFormValues>();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const formInitialValues = useMemo<AlertFormValues>(() => {
    return {
      productIds: [],
      ...(initialValues ?? {}),
    };
  }, [initialValues]);

  console.log('formInitialValues', formInitialValues);

  const alertType = Form.useWatch('alertType', form);
  const productIds = Form.useWatch('productIds', form);
  const stockLowMin = Form.useWatch('stockLowMin', form);
  const priceDropMinAmount = Form.useWatch('priceDropMinAmount', form);
  const priceDropMinPercent = Form.useWatch('priceDropMinPercent', form);

  useEffect(() => {
    if (alertType !== 'stock_low') {
      form.setFieldValue('stockLowMin', null);
    }
    if (alertType !== 'price_drop') {
      form.setFieldValue('priceDropMinAmount', null);
      form.setFieldValue('priceDropMinPercent', null);
    }
  }, [alertType, form]);

  const formDisabled = !shopId || productsLoading || isSubmitting;
  const isStockLowValid =
    alertType !== 'stock_low' ||
    (typeof stockLowMin === 'number' && stockLowMin >= 1);
  const isPriceDropValid =
    alertType !== 'price_drop' ||
    (typeof priceDropMinAmount === 'number' && priceDropMinAmount > 0) ||
    (typeof priceDropMinPercent === 'number' && priceDropMinPercent > 0);
  const canSubmit =
    Boolean(shopId) &&
    !productsLoading &&
    Boolean(alertType) &&
    Array.isArray(productIds) &&
    productIds.length > 0 &&
    isStockLowValid &&
    isPriceDropValid;

  async function handleSubmit(values: AlertFormValues) {
    if (!canSubmit || !shopId) return;

    const shopIdNumber = Number(shopId);
    if (!Number.isFinite(shopIdNumber)) {
      setSubmitError('Invalid shop id');
      return;
    }

    const payloadOrNull = buildAlertPayloadFromForm(values);
    if (!payloadOrNull) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      await onSubmit(payloadOrNull, shopIdNumber);
      onAfterSubmit?.();
    } catch (e) {
      setSubmitError(e instanceof Error ? e.message : 'Error');
    } finally {
      setIsSubmitting(false);
    }
  }

  const ALERTS_FORM = 'settings.tabs.alerts.form';

  return (
    <>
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

      <Form<AlertFormValues>
        form={form}
        layout="vertical"
        initialValues={formInitialValues}
        onFinish={(values) => void handleSubmit(values)}
      >
        <Form.Item
          name="alertType"
          label={t(`${ALERTS_FORM}.alertTypeLabel`)}
          rules={[{ required: true }]}
        >
          <Select
            placeholder={String(t(`${ALERTS_FORM}.alertTypePlaceholder`))}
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
            rules={[
              {
                validator: async (_, value) => {
                  if (alertType !== 'stock_low') return;
                  if (typeof value === 'number' && value >= 1) return;
                  throw new Error('Required');
                },
              },
            ]}
          >
            <InputNumber
              min={1}
              step={1}
              className={styles.fullWidth}
              placeholder={String(t(`${ALERTS_FORM}.stockLowMinPlaceholder`))}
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
                  rules={[
                    {
                      validator: async () => {
                        if (alertType !== 'price_drop') return;
                        const values = form.getFieldsValue([
                          'priceDropMinAmount',
                          'priceDropMinPercent',
                        ]);
                        const hasAmount =
                          typeof values.priceDropMinAmount === 'number' &&
                          values.priceDropMinAmount > 0;
                        const hasPercent =
                          typeof values.priceDropMinPercent === 'number' &&
                          values.priceDropMinPercent > 0;
                        if (hasAmount || hasPercent) return;
                        throw new Error('Required');
                      },
                    },
                  ]}
                >
                  <InputNumber
                    min={0}
                    step={0.01}
                    className={styles.fullWidth}
                    placeholder={String(
                      t(`${ALERTS_FORM}.priceDropMinAmountPlaceholder`)
                    )}
                    disabled={formDisabled}
                    onChange={() => {
                      void form.validateFields([
                        'priceDropMinAmount',
                        'priceDropMinPercent',
                      ]);
                    }}
                  />
                </Form.Item>
              </div>
              <div className={styles.flexField}>
                <Form.Item
                  name="priceDropMinPercent"
                  label={t(`${ALERTS_FORM}.priceDropMinPercentLabel`)}
                  rules={[
                    {
                      validator: async () => {
                        if (alertType !== 'price_drop') return;
                        const values = form.getFieldsValue([
                          'priceDropMinAmount',
                          'priceDropMinPercent',
                        ]);
                        const hasAmount =
                          typeof values.priceDropMinAmount === 'number' &&
                          values.priceDropMinAmount > 0;
                        const hasPercent =
                          typeof values.priceDropMinPercent === 'number' &&
                          values.priceDropMinPercent > 0;
                        if (hasAmount || hasPercent) return;
                        throw new Error('Required');
                      },
                    },
                  ]}
                >
                  <InputNumber
                    min={0}
                    step={0.01}
                    className={styles.fullWidth}
                    placeholder={String(
                      t(`${ALERTS_FORM}.priceDropMinPercentPlaceholder`)
                    )}
                    disabled={formDisabled}
                    onChange={() => {
                      void form.validateFields([
                        'priceDropMinAmount',
                        'priceDropMinPercent',
                      ]);
                    }}
                  />
                </Form.Item>
              </div>
            </Flex>
          </Card>
        ) : null}

        <Form.Item
          name="productIds"
          label={t(`${ALERTS_FORM}.productsLabel`)}
          rules={[{ required: true }]}
        >
          <Select
            mode="multiple"
            onChange={(values) => {
              const next = new Set<number>(
                values
                  .map((v: any) => (typeof v === 'number' ? v : Number(v)))
                  .filter(Number.isFinite)
              );
              if (next.has(0)) {
                form.setFieldValue('productIds', [0]);
              } else {
                form.setFieldValue('productIds', [...next]);
              }
            }}
            placeholder={String(t(`${ALERTS_FORM}.productsSearchPlaceholder`))}
            disabled={formDisabled}
            options={products.map((p) => ({ value: p.id, label: p.title }))}
          />
        </Form.Item>
        <div className={styles.productsHint}>
          {t(`${ALERTS_FORM}.productsHint`)}
        </div>

        <div className={styles.buttonWrapper}>
          <Button
            type="primary"
            htmlType="submit"
            disabled={!canSubmit || isSubmitting}
            loading={isSubmitting}
          >
            {submitLabel}
          </Button>
        </div>
      </Form>
    </>
  );
}
