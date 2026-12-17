import { memo, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { isDemoMode } from '../../../../shared/demo/config';
import {
  Alert as AntAlert,
  Button,
  Card,
  Collapse,
  Form,
  Input,
  Select,
  Typography,
} from 'antd';
import wbTextStyles from '../../../../shared/styles/wildberriesText.module.scss';
import type { FormInstance } from 'antd/es/form';
import {
  fetchShopAiSettings,
  upsertShopAiSettings,
  type UpsertShopAiSettingsPayload,
} from '../../services';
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
  brandName?: string;
  brandDescription?: string;
  representativeName?: string;
  signature?: string;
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
      addressing: undefined,
      emojiMode: undefined,
      brandName: '',
      brandDescription: '',
      representativeName: '',
      signature: '',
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
        form.setFieldsValue(isDemoMode ? {
          ...defaults,
          toneOfVoice: 'friendly',
          responseLength: 'medium',
          addressing: 'vy',
          emojiMode: 'minimal',
          brandName: 'Cedar & Co.',
          brandDescription: 'Home goods made for everyday use.',
          representativeName: 'Alex',
          signature: 'The Cedar & Co. team',
        } : defaults);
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
          brandName: data.brandName ?? '',
          brandDescription: data.brandDescription ?? '',
          representativeName: data.representativeName ?? '',
          signature: data.signature ?? '',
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

        <Form<AIResponsesFormValues>
          form={form}
          layout="vertical"
          requiredMark="optional"
          initialValues={{
            isActive: true,
          }}
          onFinish={async (values) => {
            if (!shopId) return;

            const allValues = form.getFieldsValue(
              true
            ) as AIResponsesFormValues;

            const payload: UpsertShopAiSettingsPayload = {
              toneOfVoice: String(
                allValues.toneOfVoice ?? values.toneOfVoice ?? ''
              ).trim(),
              responseLength: String(
                allValues.responseLength ?? values.responseLength ?? ''
              ).trim(),
              addressing: String(
                allValues.addressing ?? values.addressing ?? ''
              ).trim(),
              emojiMode: String(
                allValues.emojiMode ?? values.emojiMode ?? ''
              ).trim(),
              brandName: String(
                allValues.brandName ?? values.brandName ?? ''
              ).trim(),
              brandDescription: String(
                allValues.brandDescription ?? values.brandDescription ?? ''
              ).trim(),
              representativeName: String(
                allValues.representativeName ?? values.representativeName ?? ''
              ).trim(),
              signature: String(
                allValues.signature ?? values.signature ?? ''
              ).trim(),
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
          <Collapse
            className={layoutStyles.toneCollapse}
            defaultActiveKey={['toneAndStyle']}
            items={[
              {
                key: 'toneAndStyle',
                label: (
                  <span className={wbTextStyles.gradientText}>
                    {t(`${AI_RESPONSES_FORM}.sections.toneAndStyle`)}
                  </span>
                ),
                children: (
                  <div className={layoutStyles.createFormGrid}>
                    <div>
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
                ),
              },
            ]}
          />
          <Collapse
            className={layoutStyles.toneCollapse}
            defaultActiveKey={['brand']}
            items={[
              {
                key: 'brand',
                label: (
                  <span className={wbTextStyles.gradientText}>
                    {t(`${AI_RESPONSES_FORM}.sections.brand`)}
                  </span>
                ),
                children: (
                  <div className={layoutStyles.createFormGrid}>
                    <div>
                      <Form.Item
                        name="brandName"
                        label={t(`${AI_RESPONSES_FORM}.brandNameLabel`)}
                        extra={t(`${AI_RESPONSES_FORM}.brandNameExtra`)}
                        rules={[
                          {
                            max: 100,
                            message: t(
                              `${AI_RESPONSES_FORM}.validation.maxLength`,
                              { max: 100 }
                            ),
                          },
                        ]}
                      >
                        <Input
                          disabled={formDisabled}
                          maxLength={100}
                          placeholder={String(
                            t(`${AI_RESPONSES_FORM}.brandNamePlaceholder`)
                          )}
                        />
                      </Form.Item>
                      <Form.Item
                        name="brandDescription"
                        label={t(`${AI_RESPONSES_FORM}.brandDescriptionLabel`)}
                        extra={t(`${AI_RESPONSES_FORM}.brandDescriptionExtra`)}
                        rules={[
                          {
                            max: 500,
                            message: t(
                              `${AI_RESPONSES_FORM}.validation.maxLength`,
                              { max: 500 }
                            ),
                          },
                        ]}
                      >
                        <Input.TextArea
                          rows={4}
                          disabled={formDisabled}
                          maxLength={500}
                          placeholder={String(
                            t(
                              `${AI_RESPONSES_FORM}.brandDescriptionPlaceholder`
                            )
                          )}
                        />
                      </Form.Item>
                      <Form.Item
                        name="representativeName"
                        label={t(
                          `${AI_RESPONSES_FORM}.representativeNameLabel`
                        )}
                        extra={t(
                          `${AI_RESPONSES_FORM}.representativeNameExtra`
                        )}
                      >
                        <Input
                          disabled={formDisabled}
                          placeholder={String(
                            t(
                              `${AI_RESPONSES_FORM}.representativeNamePlaceholder`
                            )
                          )}
                        />
                      </Form.Item>
                      <Form.Item
                        name="signature"
                        label={t(`${AI_RESPONSES_FORM}.signatureLabel`)}
                        extra={t(`${AI_RESPONSES_FORM}.signatureExtra`)}
                        rules={[
                          {
                            max: 100,
                            message: t(
                              `${AI_RESPONSES_FORM}.validation.maxLength`,
                              { max: 100 }
                            ),
                          },
                        ]}
                      >
                        <Input
                          disabled={formDisabled}
                          maxLength={100}
                          placeholder={String(
                            t(`${AI_RESPONSES_FORM}.signaturePlaceholder`)
                          )}
                        />
                      </Form.Item>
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
                          {t(`${AI_RESPONSES_FORM}.brandDescriptionLabel`)}
                        </Typography.Text>
                        <Typography.Paragraph
                          type="secondary"
                          className={layoutStyles.mb12}
                        >
                          {t(
                            `${AI_RESPONSES_HINTS}.brandDescriptionDescription`
                          )}
                        </Typography.Paragraph>
                      </div>

                      <div className={layoutStyles.createFormHelpItem}>
                        <Typography.Text strong>
                          {t(`${AI_RESPONSES_FORM}.representativeNameLabel`)}
                        </Typography.Text>
                        <Typography.Paragraph
                          type="secondary"
                          className={layoutStyles.mb12}
                        >
                          {t(
                            `${AI_RESPONSES_HINTS}.representativeNameDescription`
                          )}
                        </Typography.Paragraph>
                      </div>

                      <div className={layoutStyles.createFormHelpItem}>
                        <Typography.Text strong>
                          {t(`${AI_RESPONSES_FORM}.signatureLabel`)}
                        </Typography.Text>
                        <Typography.Paragraph
                          type="secondary"
                          className={layoutStyles.mb12}
                        >
                          {t(`${AI_RESPONSES_HINTS}.signatureDescription`)}
                        </Typography.Paragraph>
                      </div>
                    </aside>
                  </div>
                ),
              },
            ]}
          />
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
      </Card>
    </div>
  );
});
