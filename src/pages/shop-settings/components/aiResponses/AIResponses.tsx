import { memo, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Alert as AntAlert,
  Button,
  Card,
  Form,
  //Input,
  Select,
  Typography,
} from 'antd';
import type { FormInstance } from 'antd/es/form';
import { fetchShopAiSettings, upsertShopAiSettings } from '../../services';
import {
  getTonesList,
  getResponseLengthList,
  getAddressingTypeList,
  getEmojiModeList,
} from './constants';
import styles from '../alerts/Alerts.module.scss';
import layoutStyles from './AIResponses.module.scss';

export type AIResponsesFormValues = {
  toneOfVoice?: string;
  responseLength?: string;
  addressing?: string;
  emojiMode?: string;
  isActive?: boolean;
};

type Props = {
  shopId: number;
  form?: FormInstance<AIResponsesFormValues>;
  loadExistingSettings?: boolean;
  showSubmitButton?: boolean;
  onAfterSubmit?: () => void | Promise<void>;
  onBusyChange?: (busy: boolean) => void;
};

export const AIResponses = memo(function AIResponses({
  shopId,
  form: externalForm,
  loadExistingSettings = true,
  showSubmitButton = true,
  onAfterSubmit,
  onBusyChange,
}: Props) {
  const { t } = useTranslation('shopSettingsPage');
  const [internalForm] = Form.useForm<AIResponsesFormValues>();
  const form = externalForm ?? internalForm;

  const [isLoading, setIsLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const AI_RESPONSES = 'settings.tabs.aiResponses';
  const AI_RESPONSES_FORM = `${AI_RESPONSES}.form`;
  const AI_RESPONSES_HINTS = `${AI_RESPONSES_FORM}.hints`;

  const formDisabled = !shopId || isLoading || isSubmitting;
  const busy = isLoading || isSubmitting;

  useEffect(() => {
    onBusyChange?.(busy);
    return () => onBusyChange?.(false);
  }, [busy, onBusyChange]);

  useEffect(() => {
    const defaults: AIResponsesFormValues = {
      toneOfVoice: undefined,
      responseLength: undefined,
      addressing: undefined, // ты или вы
      emojiMode: undefined,
      isActive: true,
    };

    async function load() {
      setLoadError(null);
      setSubmitError(null);

      if (!shopId) {
        form.setFieldsValue(defaults);
        return;
      }

      if (!loadExistingSettings) {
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
          toneOfVoice: data.toneOfVoice ?? '',
          responseLength: data.responseLength ?? '',
          addressing: data.addressing ?? '',
          emojiMode: data.emojiMode ?? '',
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
  }, [form, shopId, loadExistingSettings]);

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

        <div className={layoutStyles.createFormGrid}>
          <div>
            <Form<AIResponsesFormValues>
              form={form}
              layout="vertical"
              requiredMark="optional"
              initialValues={{ isActive: true }}
              onFinish={async (values) => {
                if (!shopId) return;

                const payload = {
                  toneOfVoice: String(values.toneOfVoice ?? '').trim(),
                  responseLength: String(values.responseLength ?? '').trim(),
                  addressing: String(values.addressing ?? '').trim(),
                  emojiMode: String(values.emojiMode ?? '').trim(),
                  isActive: true,
                };
                if (
                  !payload.toneOfVoice ||
                  !payload.responseLength ||
                  !payload.addressing ||
                  !payload.emojiMode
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
                name="toneOfVoice"
                label={t(`${AI_RESPONSES_FORM}.toneOfVoiceLabel`)}
                rules={[{ required: true }]}
              >
                <Select
                  disabled={formDisabled}
                  placeholder={String(
                    t(`${AI_RESPONSES_FORM}.toneOfVoicePlaceholder`)
                  )}
                  options={getTonesList(t, AI_RESPONSES_FORM)}
                />
              </Form.Item>
              <Form.Item
                name="responseLength"
                label={t(`${AI_RESPONSES_FORM}.responseLength`)}
                rules={[{ required: true }]}
              >
                <Select
                  disabled={formDisabled}
                  placeholder={String(
                    t(`${AI_RESPONSES_FORM}.responseLengthPlaceholder`)
                  )}
                  options={getResponseLengthList(t, AI_RESPONSES_FORM)}
                />
              </Form.Item>
              <Form.Item
                name="addressing"
                label={t(`${AI_RESPONSES_FORM}.addressing`)}
                rules={[{ required: true }]}
              >
                <Select
                  disabled={formDisabled}
                  placeholder={String(
                    t(`${AI_RESPONSES_FORM}.addressingPlaceholder`)
                  )}
                  options={getAddressingTypeList(t, AI_RESPONSES_FORM)}
                />
              </Form.Item>
              <Form.Item
                name="emojiMode"
                label={t(`${AI_RESPONSES_FORM}.emojiMode`)}
                rules={[{ required: true }]}
              >
                <Select
                  disabled={formDisabled}
                  placeholder={String(
                    t(`${AI_RESPONSES_FORM}.emojiModePlaceholder`)
                  )}
                  options={getEmojiModeList(t, AI_RESPONSES_FORM)}
                />
              </Form.Item>
              {/*<Form.Item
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
                  </Form.Item>*/}
              {showSubmitButton ? (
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
              ) : null}
            </Form>
          </div>

          <aside className={layoutStyles.createFormHelp}>
            <Typography.Title
              level={5}
              className={layoutStyles.createFormHelpTitle}
            >
              {t(`${AI_RESPONSES_HINTS}.title`)}
            </Typography.Title>

            <div className={layoutStyles.createFormHelpItem}>
              <Typography.Text strong>
                {t(`${AI_RESPONSES_FORM}.brandNameLabel`)}
              </Typography.Text>
              <Typography.Paragraph
                type="secondary"
                className={layoutStyles.mb12}
              >
                {t(`${AI_RESPONSES_HINTS}.brandNameDescription`)}
              </Typography.Paragraph>
            </div>

            <div className={layoutStyles.createFormHelpItem}>
              <Typography.Text strong>
                {t(`${AI_RESPONSES_FORM}.customRulesLabel`)}
              </Typography.Text>
              <Typography.Paragraph
                type="secondary"
                className={layoutStyles.mb12}
              >
                {t(`${AI_RESPONSES_HINTS}.customRulesDescription`)}
              </Typography.Paragraph>
            </div>

            <div className={layoutStyles.createFormHelpItem}>
              <Typography.Text strong>
                {t(`${AI_RESPONSES_FORM}.toneOfVoiceLabel`)}
              </Typography.Text>
              <Typography.Paragraph
                type="secondary"
                className={layoutStyles.mb12}
              >
                {t(`${AI_RESPONSES_HINTS}.toneOfVoiceDescription`)}
              </Typography.Paragraph>
            </div>
          </aside>
        </div>
      </Card>
    </div>
  );
});
