import { useTranslation } from 'react-i18next';
import { Modal } from 'antd';
import type { Alert, Product } from '../../types';
import { updateAlert } from '../../services';
import { AlertForm } from '../alerts/AlertForm';
import { getInitialAlertFormValues } from '../alerts/AlertForm.utils';

type Props = {
  open: boolean;
  alert: Alert | null;
  shopId: number;
  products: Product[];
  productsLoading: boolean;
  productsError: string | null;
  onClose: () => void;
  onUpdated: () => Promise<void> | void;
};

export function EditAlertModal({
  open,
  alert,
  shopId,
  products,
  productsLoading,
  productsError,
  onClose,
  onUpdated,
}: Props) {
  const { t } = useTranslation('shopSettingsPage');
  const DEFAULT_TRANSLATE = 'settings.tabs.alerts';
  const DEFAULT_TRANSLATE_TABLE = `${DEFAULT_TRANSLATE}.table`;

  return (
    <Modal
      open={open}
      title={t(`${DEFAULT_TRANSLATE_TABLE}.modify`)}
      onCancel={onClose}
      footer={null}
      destroyOnHidden
    >
      <AlertForm
        shopId={shopId}
        products={products}
        productsLoading={productsLoading}
        productsError={productsError}
        submitLabel={t(`${DEFAULT_TRANSLATE_TABLE}.modify`)}
        initialValues={
          alert
            ? getInitialAlertFormValues({
                type: alert.type,
                productId: alert.productId,
                payload: alert.payload,
              })
            : undefined
        }
        onSubmit={async (payload, shopIdNumber) => {
          if (!alert) return;
          await updateAlert({
            shopId: shopIdNumber,
            alertId: alert.id,
            payload,
          });
        }}
        onAfterSubmit={() => void onUpdated()}
      />
    </Modal>
  );
}
