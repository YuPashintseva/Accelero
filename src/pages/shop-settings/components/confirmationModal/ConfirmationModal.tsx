import type { JSX } from 'react';
import { useTranslation } from 'react-i18next';
import { Modal } from 'antd';

type Props = {
  open: boolean;
  onClose: () => void;
  onOk: () => Promise<void>;
  mainContent: JSX.Element;
};

export function ConfirmationModal({ open, onClose, onOk, mainContent }: Props) {
  const { t } = useTranslation('shopSettingsPage');
  const DEFAULT_TRANSLATE = 'settings.tabs.alerts';
  const DEFAULT_TRANSLATE_TABLE = `${DEFAULT_TRANSLATE}.table`;

  return (
    <Modal
      open={open}
      title={t(`${DEFAULT_TRANSLATE_TABLE}.modify`)}
      onCancel={onClose}
      onOk={onOk}
      destroyOnHidden
    >
      {mainContent}
    </Modal>
  );
}
