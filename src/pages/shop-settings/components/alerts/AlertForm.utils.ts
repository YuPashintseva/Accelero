import type { AlertType, CreateAlertPayload } from '../../types';
import type { AlertFormValues } from './AlertForm.types';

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

