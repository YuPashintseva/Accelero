import type { JSX } from 'react';
import { useEffect, useState } from 'react';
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
  const [confirmLoading, setConfirmLoading] = useState(false);

  useEffect(() => {
    if (!open) {
      setConfirmLoading(false);
    }
  }, [open]);

  const handleOk = async () => {
    setConfirmLoading(true);
    try {
      await onOk();
    } finally {
      setConfirmLoading(false);
    }
  };

  return (
    <Modal
      open={open}
      title={t(`${DEFAULT_TRANSLATE_TABLE}.modify`)}
      onCancel={onClose}
      onOk={handleOk}
      confirmLoading={confirmLoading}
      destroyOnHidden
    >
      {mainContent}
    </Modal>
  );
}
