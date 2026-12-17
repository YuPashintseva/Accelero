import { memo, useEffect, useState } from 'react';
import { Trans, useTranslation } from 'react-i18next';
import {
  Alert,
  Button,
  Form,
  Input,
  Select,
  Space,
  Tooltip,
  Typography,
} from 'antd';
import type { FormInstance } from 'antd/es/form';
import TextArea from 'antd/es/input/TextArea';
import { isDemoMode } from '../../../shared/demo/config';
import { createShop } from '../services';
import type { Shop } from '../types';
import styles from '../ShopsPage.module.scss';

export type ShopCreateFormValues = {
  apiToken?: string;
  marketplace?: 'wildberries';
  name?: string;
};

type Props = {
  form?: FormInstance<ShopCreateFormValues>;
  showSubmitButton?: boolean;
  submitLabel?: string;
  submittingLabel?: string;
  onBusyChange?: (busy: boolean) => void;
  onCreated?: (shop: Shop) => void | Promise<void>;
};

export const ShopCreateForm = memo(function ShopCreateForm({
  form: externalForm,
  showSubmitButton = true,
  submitLabel,
  submittingLabel,
  onBusyChange,
  onCreated,
}: Props) {
  const { t } = useTranslation('shopsPage');
  const [internalForm] = Form.useForm<ShopCreateFormValues>();
  const form = externalForm ?? internalForm;

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const formDisabled = isSubmitting;

  useEffect(() => {
    onBusyChange?.(isSubmitting);
    return () => onBusyChange?.(false);
  }, [isSubmitting, onBusyChange]);

  return (
    <>
      {formError ? (
        <Alert
          type="error"
          showIcon
          message={t('form.errorTitle')}
          description={formError}
          className={styles.mb12}
        />
      ) : null}
      <div className={styles.createFormGrid}>
        <div>
          <Form<ShopCreateFormValues>
            form={form}
            layout="vertical"
            requiredMark="optional"
            initialValues={{
              marketplace: 'wildberries',
              ...(isDemoMode && { apiToken: 'DEMO-TOKEN', name: 'Cedar & Co.' }),
            }}
            onFinish={async (values) => {
              setFormError(null);
              setIsSubmitting(true);
              try {
                const created = await createShop({
                  apiToken: String(values.apiToken ?? '').trim(),
                  marketplace: 'wildberries',
                  name: String(values.name ?? '').trim(),
                  wbReportTimezone:
                    Intl.DateTimeFormat().resolvedOptions().timeZone,
                });
                await onCreated?.(created);
              } catch (e) {
                setFormError(
                  e instanceof Error ? e.message : t('errors.unknown')
                );
              } finally {
                setIsSubmitting(false);
              }
            }}
          >
            <Form.Item
              name="apiToken"
              label={
                <Space size={6}>
                  <span>{t('form.apiToken.label')}</span>
                  <Tooltip title={t('form.apiToken.help')} />
                </Space>
              }
              rules={[{ required: true, message: t('form.required') }]}
            >
              <TextArea
                placeholder={t('form.apiToken.placeholder')}
                disabled={formDisabled}
              />
            </Form.Item>

            <Form.Item
              name="marketplace"
              label={
                <Space size={6}>
                  <span>{t('form.marketplace.label')}</span>
                  <Tooltip title={t('form.marketplace.help')} />
                </Space>
              }
              rules={[{ required: true, message: t('form.required') }]}
            >
              <Select
                options={[{ value: 'wildberries', label: 'wildberries' }]}
                disabled
              />
            </Form.Item>

            <Form.Item
              name="name"
              label={
                <Space size={6}>
                  <span>{t('form.name.label')}</span>
                  <Tooltip title={t('form.name.help')} />
                </Space>
              }
              rules={[{ required: true, message: t('form.required') }]}
            >
              <Input
                placeholder={t('form.name.placeholder')}
                disabled={formDisabled}
              />
            </Form.Item>

            {showSubmitButton ? (
              <div className={styles.buttonWrapper}>
                <Button
                  type="primary"
                  htmlType="submit"
                  loading={isSubmitting}
                  disabled={formDisabled}
                >
                  {isSubmitting
                    ? submittingLabel ?? t('form.submitting')
                    : submitLabel ?? t('form.submit')}
                </Button>
              </div>
            ) : null}
          </Form>
        </div>

        <aside className={styles.createFormHelp}>
          <Typography.Title level={5} className={styles.createFormHelpTitle}>
            {t('form.hints.title')}
          </Typography.Title>

          <div className={styles.createFormHelpItem}>
            <Typography.Text strong>{t('form.apiToken.label')}</Typography.Text>
            <Typography.Paragraph type="secondary" className={styles.mb12}>
              <Trans
                i18nKey="form.hints.apiTokenDescription"
                t={t}
                components={{
                  wb_link: (
                    <a
                      href="https://seller.wildberries.ru/api-integrations"
                      target="_blank"
                    />
                  ),
                  doc_link: <a href="/instructions/token" target="_blank" />,
                }}
              />
            </Typography.Paragraph>
          </div>

          <div className={styles.createFormHelpItem}>
            <Typography.Text strong>{t('form.name.label')}</Typography.Text>
            <Typography.Paragraph type="secondary" className={styles.mb12}>
              {t('form.hints.shopNameDescription')}
            </Typography.Paragraph>
          </div>
        </aside>
      </div>
    </>
  );
});
