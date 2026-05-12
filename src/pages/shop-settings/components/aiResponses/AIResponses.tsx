import { memo, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Alert as AntAlert,
  Button,
  Card,
  Form,
  Input,
  Select,
  Switch,
} from 'antd';
//import type { AlertsProps } from '../alerts/types';
import { fetchShopAiSettings, upsertShopAiSettings } from '../../services';
import styles from '../alerts/Alerts.module.scss';

type FormValues = {
  brandName?: string;
  customRules?: string;
  toneOfVoice?: string;
  isActive?: boolean;
};

type Props = { shopId: number } & {
  onAfterSubmit?: () => void | Promise<void>;
};

export const AIResponses = memo(function AIResponses({
  shopId,
  onAfterSubmit,
}: Props) {
  const { t } = useTranslation('shopSettingsPage');
  const [form] = Form.useForm<FormValues>();

  const [isLoading, setIsLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const AI_RESPONSES = 'settings.tabs.aiResponses';
  const AI_RESPONSES_FORM = `${AI_RESPONSES}.form`;

  const formDisabled = !shopId || isLoading || isSubmitting;

  useEffect(() => {
    const defaults: FormValues = {
      brandName: '',
      customRules: '',
      toneOfVoice: undefined,
      isActive: true,
    };

    async function load() {
      setLoadError(null);
      setSubmitError(null);

      if (!shopId) {
        form.setFieldsValue(defaults);
        return;
      }

      setIsLoading(true);
      try {
        const data = await fetchShopAiSettings(shopId);
        if (!data) {
          form.setFieldsValue(defaults);
          return;
        }

        form.setFieldsValue({
          brandName: data.brandName ?? '',
          customRules: data.customRules ?? '',
          toneOfVoice: data.toneOfVoice || undefined,
          isActive: typeof data.isActive === 'boolean' ? data.isActive : true,
        });
      } catch (e) {
        setLoadError(e instanceof Error ? e.message : 'Error');
        form.setFieldsValue(defaults);
      } finally {
        setIsLoading(false);
      }
    }

    void load();
  }, [form, shopId]);

  return (
    <div>
      <Card title={t(`${AI_RESPONSES_FORM}.title`)} className={styles.formCard}>
        {!shopId ? (
          <AntAlert
            type="warning"
            showIcon
            message={t(`${AI_RESPONSES_FORM}.noShop`)}
            className={styles.mb12}
          />
        ) : null}

        <Form<FormValues>
          form={form}
          layout="vertical"
          initialValues={{ isActive: true }}
          onFinish={async (values) => {
            if (!shopId) return;

            const payload = {
              brandName: String(values.brandName ?? '').trim(),
              customRules: String(values.customRules ?? '').trim(),
              toneOfVoice: String(values.toneOfVoice ?? '').trim(),
              isActive: Boolean(values.isActive),
            };
            if (
              !payload.brandName ||
              !payload.customRules ||
              !payload.toneOfVoice
            ) {
              return;
            }

            setIsSubmitting(true);
            setSubmitError(null);
            try {
              await upsertShopAiSettings(shopId, payload);
              await onAfterSubmit?.();
            } catch (e) {
              setSubmitError(e instanceof Error ? e.message : 'Error');
            } finally {
              setIsSubmitting(false);
            }
          }}
        >
          {loadError ? (
            <AntAlert
              type="error"
              showIcon
              message={t('settings.tabs.alerts.error.title')}
              description={loadError}
              className={styles.mb12}
            />
          ) : null}

          {submitError ? (
            <AntAlert
              type="error"
              showIcon
              message={t('settings.tabs.alerts.error.title')}
              description={submitError}
              className={styles.mb12}
            />
          ) : null}

          <Form.Item
            name="brandName"
            label={t(`${AI_RESPONSES_FORM}.brandNameLabel`)}
            rules={[{ required: true }]}
          >
            <Input
              placeholder={String(
                t(`${AI_RESPONSES_FORM}.brandNamePlaceholder`)
              )}
              disabled={formDisabled}
            />
          </Form.Item>

          <Form.Item
            name="customRules"
            label={t(`${AI_RESPONSES_FORM}.customRulesLabel`)}
            rules={[{ required: true }]}
          >
            <Input.TextArea
              rows={4}
              placeholder={String(
                t(`${AI_RESPONSES_FORM}.customRulesPlaceholder`)
              )}
              disabled={formDisabled}
            />
          </Form.Item>

          <Form.Item
            name="toneOfVoice"
            label={t(`${AI_RESPONSES_FORM}.toneOfVoiceLabel`)}
            rules={[{ required: true }]}
          >
            <Select
              disabled={formDisabled}
              placeholder={String(
                t(`${AI_RESPONSES_FORM}.toneOfVoicePlaceholder`)
              )}
              options={[
                {
                  value: 'standard',
                  label: t(`${AI_RESPONSES_FORM}.tones.standard`),
                },
                {
                  value: 'friendly',
                  label: t(`${AI_RESPONSES_FORM}.tones.friendly`),
                },
                {
                  value: 'official',
                  label: t(`${AI_RESPONSES_FORM}.tones.official`),
                },

                {
                  value: 'empathic',
                  label: t(`${AI_RESPONSES_FORM}.tones.empathic`),
                },
                {
                  value: 'minimalist',
                  label: t(`${AI_RESPONSES_FORM}.tones.minimalist`),
                },
              ]}
            />
          </Form.Item>

          <Form.Item
            name="isActive"
            label={t(`${AI_RESPONSES_FORM}.isActiveLabel`)}
            valuePropName="checked"
          >
            <Switch disabled={formDisabled} />
          </Form.Item>

          <div className={styles.buttonWrapper}>
            <Button
              type="primary"
              htmlType="submit"
              disabled={formDisabled}
              loading={isSubmitting}
            >
              {t(`${AI_RESPONSES_FORM}.submit`)}
            </Button>
          </div>
        </Form>
      </Card>
    </div>
  );
});
