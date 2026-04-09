import { useTranslation } from 'react-i18next';
import { memo } from 'react';
import { Card } from 'antd';
import { createAlert } from '../../services';
import type { AlertsProps } from './types';
import { AlertsTable } from '../alertsTable';
import { useAlertsData } from './hooks/useAlertsData';
import { AlertForm } from './AlertForm';
import styles from './Alerts.module.scss';

export const Alerts = memo(function Alerts({
  shopId,
  products,
  productsLoading,
  productsError,
}: AlertsProps) {
  const { t } = useTranslation('shopSettingsPage');

  const {
    page,
    setPage,
    state: alertsState,
    resetToFirstPageAndReload,
  } = useAlertsData(shopId);

  const ALERTS_FORM = 'settings.tabs.alerts.form';

  return (
    <div>
      <Card title={t(`${ALERTS_FORM}.title`)} className={styles.formCard}>
        <AlertForm
          shopId={shopId}
          products={products}
          productsLoading={productsLoading}
          productsError={productsError}
          submitLabel={t(`${ALERTS_FORM}.submit`)}
          onSubmit={async (payload, shopIdNumber) => {
            await createAlert(payload, shopIdNumber);
          }}
          onAfterSubmit={() => void resetToFirstPageAndReload()}
        />
      </Card>

      <AlertsTable
        state={alertsState}
        products={products}
        page={page}
        onPageChange={setPage}
        shopId={shopId}
        productsLoading={productsLoading}
        productsError={productsError}
        onUpdated={resetToFirstPageAndReload}
      />
    </div>
  );
});
