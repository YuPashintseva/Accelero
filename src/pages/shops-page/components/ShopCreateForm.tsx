import { useState } from 'react';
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
import { createShop } from '../services';
import type { CreateShopPayload, Shop } from '../types';
import styles from '../ShopsPage.module.scss';
import TextArea from 'antd/es/input/TextArea';

type Props = {
  submitLabel?: string;
  submittingLabel?: string;
  onCreated?: (shop: Shop) => void | Promise<void>;
};

export function ShopCreateForm({
  submitLabel,
  submittingLabel,
  onCreated,
}: Props) {
  const { t } = useTranslation('shopsPage');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const [form, setForm] = useState<CreateShopPayload>({
    apiToken: '',
    marketplace: 'wildberries',
    name: '',
    wbReportTimezone: '',
  });

  const handleSubmit = async () => {
    setFormError(null);

    try {
      setSubmitting(true);
      const created = await createShop({
        apiToken: form.apiToken.trim(),
        marketplace: 'wildberries',
        name: form.name.trim(),
        wbReportTimezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      });
      await onCreated?.(created);
    } catch (e) {
      setFormError(e instanceof Error ? e.message : t('errors.unknown'));
    } finally {
      setSubmitting(false);
    }
  };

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
          <Form
            layout="vertical"
            onFinish={handleSubmit}
            requiredMark="optional"
          >
            <Form.Item
              name="shopToken"
              label={
                <Space size={6}>
                  <span>{t('form.apiToken.label')}</span>
                  <Tooltip title={t('form.apiToken.help')} />
                </Space>
              }
              rules={[{ required: true, message: t('form.required') }]}
            >
              <TextArea
                value={form.apiToken}
                onChange={(e) =>
                  setForm((p) => ({ ...p, apiToken: e.target.value }))
                }
                placeholder={t('form.apiToken.placeholder')}
                disabled={submitting}
              />
            </Form.Item>

            <Form.Item
              name="shopMarketPlace"
              initialValue="wildberries"
              label={
                <Space size={6}>
                  <span>{t('form.marketplace.label')}</span>
                  <Tooltip title={t('form.marketplace.help')} />
                </Space>
              }
              rules={[{ required: true, message: t('form.required') }]}
            >
              <Select
                value="wildberries"
                options={[{ value: 'wildberries', label: 'wildberries' }]}
                disabled
              />
            </Form.Item>

            <Form.Item
              name="shopName"
              label={
                <Space size={6}>
                  <span>{t('form.name.label')}</span>
                  <Tooltip title={t('form.name.help')} />
                </Space>
              }
              rules={[{ required: true, message: t('form.required') }]}
            >
              <Input
                value={form.name}
                onChange={(e) =>
                  setForm((p) => ({ ...p, name: e.target.value }))
                }
                placeholder={t('form.name.placeholder')}
                disabled={submitting}
              />
            </Form.Item>

            <div className={styles.buttonWrapper}>
              <Button type="primary" htmlType="submit" loading={submitting}>
                {submitting
                  ? submittingLabel ?? t('form.submitting')
                  : submitLabel ?? t('form.submit')}
              </Button>
            </div>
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
}
