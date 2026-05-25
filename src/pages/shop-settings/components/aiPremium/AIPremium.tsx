import { memo, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { TFunction } from 'i18next';
import {
  Alert as AntAlert,
  Button,
  Card,
  Collapse,
  Form,
  Input,
  Rate,
  Select,
  Typography,
} from 'antd';
import wbTextStyles from '../../../../shared/styles/wildberriesText.module.scss';
import type { FormInstance } from 'antd/es/form';
import { fetchShopAiSettings, upsertShopAiTemplate } from '../../services';
import {
  getTonesListWithGeneralOverride,
  TEMPLATE_CATEGORIES,
  TEMPLATE_CATEGORY_STAR_COUNT,
  getDefaultTemplatesFormValues,
  mapTemplatesToForm,
  mapFormToTemplates,
  type TemplateCategory,
  type TemplatesFormValues,
} from '../aiResponses/constants';
import styles from '../alerts/Alerts.module.scss';
import layoutStyles from '../aiResponses/AIResponses.module.scss';

export type AIPremiumFormValues = {
  templates?: TemplatesFormValues;
};

type TemplateCategoryRatingProps = {
  category: TemplateCategory;
  templatesRoute: string;
  t: TFunction<'shopSettingsPage'>;
  className?: string;
};

function TemplateCategoryRating({
  category,
  templatesRoute,
  t,
  className,
}: TemplateCategoryRatingProps) {
  return (
    <div className={className ?? layoutStyles.templateCategoryRating}>
      <Typography.Text type="secondary">
        {t(`${templatesRoute}.categories.${category}.rating`)}
      </Typography.Text>
      <Rate
        disabled
        count={5}
        value={TEMPLATE_CATEGORY_STAR_COUNT[category]}
        className={layoutStyles.templateCategoryStars}
      />
    </div>
  );
}

type TemplatesAsideProps = {
  formRoute: string;
  t: TFunction<'shopSettingsPage'>;
};

function TemplatesAside({ formRoute, t }: TemplatesAsideProps) {
  const templatesRoute = `${formRoute}.templates`;
  const hintsRoute = `${templatesRoute}.hints`;

  return (
    <aside className={layoutStyles.createFormHelp}>
      <Typography.Title level={5} className={layoutStyles.createFormHelpTitle}>
        {t(`${hintsRoute}.title`)}
      </Typography.Title>

      <div className={layoutStyles.createFormHelpItem}>
        <Typography.Text strong>
          {t(`${templatesRoute}.customPromptLabel`)}
        </Typography.Text>
        <Typography.Paragraph type="secondary" className={layoutStyles.mb12}>
          {t(`${hintsRoute}.customPromptDescription`)}
        </Typography.Paragraph>
      </div>

      <div className={layoutStyles.createFormHelpItem}>
        <Typography.Text strong>
          {t(`${templatesRoute}.toneOverrideLabel`)}
        </Typography.Text>
        <Typography.Paragraph type="secondary" className={layoutStyles.mb12}>
          {t(`${hintsRoute}.toneOverrideDescription`)}
        </Typography.Paragraph>
      </div>

      {TEMPLATE_CATEGORIES.map((category) => (
        <div key={category} className={layoutStyles.createFormHelpItem}>
          <Typography.Text strong>
            {t(`${templatesRoute}.categories.${category}.title`)}
          </Typography.Text>
          <TemplateCategoryRating
            category={category}
            templatesRoute={templatesRoute}
            t={t}
            className={layoutStyles.templateHintRating}
          />
          <Typography.Paragraph type="secondary" className={layoutStyles.mb12}>
            {t(`${hintsRoute}.categories.${category}`)}
          </Typography.Paragraph>
        </div>
      ))}
    </aside>
  );
}

type TemplateCategorySectionProps = {
  category: TemplateCategory;
  formDisabled: boolean;
  formRoute: string;
  t: TFunction<'shopSettingsPage'>;
};

function TemplateCategorySection({
  category,
  formDisabled,
  formRoute,
  t,
}: TemplateCategorySectionProps) {
  const templatesRoute = `${formRoute}.templates`;

  return (
    <>
      <Form.Item name={['templates', category, 'id']} hidden>
        <Input type="hidden" />
      </Form.Item>

      <Form.Item
        name={['templates', category, 'customPrompt']}
        label={t(`${templatesRoute}.customPromptLabel`)}
        rules={[
          {
            max: 500,
            message: t(`${formRoute}.validation.maxLength`, { max: 500 }),
          },
        ]}
      >
        <Input.TextArea
          rows={3}
          disabled={formDisabled}
          maxLength={500}
          placeholder={String(t(`${templatesRoute}.customPromptPlaceholder`))}
        />
      </Form.Item>

      <Form.Item
        name={['templates', category, 'toneVoiceOverride']}
        label={t(`${templatesRoute}.toneOverrideLabel`)}
      >
        <Select
          disabled={formDisabled}
          placeholder={String(t(`${templatesRoute}.toneOverridePlaceholder`))}
          options={getTonesListWithGeneralOverride(t, formRoute)}
        />
      </Form.Item>
    </>
  );
}

type Props = {
  shopId: number;
  form?: FormInstance<AIPremiumFormValues>;
  loadExistingSettings?: boolean;
  showSubmitButton?: boolean;
  onAfterSubmit?: () => void | Promise<void>;
  onBusyChange?: (busy: boolean) => void;
};

export const AIPremium = memo(function AIPremium({
  shopId,
  form: externalForm,
  loadExistingSettings = true,
  showSubmitButton = true,
  onAfterSubmit,
  onBusyChange,
}: Props) {
  const { t } = useTranslation('shopSettingsPage');
  const [internalForm] = Form.useForm<AIPremiumFormValues>();
  const form = externalForm ?? internalForm;

  const [isLoading, setIsLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const AI_PREMIUM = 'settings.tabs.aiPremium';
  const AI_PREMIUM_FORM = `${AI_PREMIUM}.form`;

  const formDisabled = !shopId || isLoading || isSubmitting;
  const busy = isLoading || isSubmitting;

  useEffect(() => {
    onBusyChange?.(busy);
    return () => onBusyChange?.(false);
  }, [busy, onBusyChange]);

  useEffect(() => {
    const defaults: AIPremiumFormValues = {
      templates: getDefaultTemplatesFormValues(),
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
          templates: mapTemplatesToForm(data.templates),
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
      <Card title={t(`${AI_PREMIUM_FORM}.title`)} className={styles.formCard}>
        {!shopId ? (
          <AntAlert
            type="warning"
            showIcon
            message={t(`${AI_PREMIUM_FORM}.noShop`)}
            className={styles.mb12}
          />
        ) : null}

        <Form<AIPremiumFormValues>
          form={form}
          layout="vertical"
          requiredMark="optional"
          initialValues={{
            templates: getDefaultTemplatesFormValues(),
          }}
          onFinish={async (values) => {
            if (!shopId) return;

            const allValues = form.getFieldsValue(true) as AIPremiumFormValues;
            const templates = mapFormToTemplates(
              allValues.templates ?? values.templates
            );

            setIsSubmitting(true);
            setSubmitError(null);
            try {
              await Promise.all(
                templates.map((template) =>
                  upsertShopAiTemplate(shopId, template.category, {
                    customPrompt: template.customPrompt,
                    enabled: template.enabled,
                    toneVoiceOverride: template.toneVoiceOverride,
                  })
                )
              );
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
            defaultActiveKey={['templates']}
            items={[
              {
                key: 'templates',
                label: (
                  <span className={wbTextStyles.gradientText}>
                    {t(`${AI_PREMIUM_FORM}.sections.templates`)}
                  </span>
                ),
                children: (
                  <div className={layoutStyles.createFormGrid}>
                    <div>
                      <Typography.Paragraph
                        type="secondary"
                        className={layoutStyles.mb12}
                      >
                        {t(`${AI_PREMIUM_FORM}.templates.intro`)}
                      </Typography.Paragraph>
                      <Collapse
                        className={layoutStyles.templateCategoriesCollapse}
                        defaultActiveKey={[]}
                        destroyOnHidden={false}
                        items={TEMPLATE_CATEGORIES.map((category) => {
                          const templatesRoute = `${AI_PREMIUM_FORM}.templates`;

                          return {
                            key: category,
                            forceRender: true,
                            label: (
                              <div
                                className={layoutStyles.templateCategoryLabel}
                              >
                                <Typography.Text strong>
                                  {t(
                                    `${templatesRoute}.categories.${category}.title`
                                  )}
                                </Typography.Text>
                                <TemplateCategoryRating
                                  category={category}
                                  templatesRoute={templatesRoute}
                                  t={t}
                                  className={
                                    layoutStyles.templateCategoryLabelRating
                                  }
                                />
                              </div>
                            ),
                            children: (
                              <TemplateCategorySection
                                category={category}
                                formDisabled={formDisabled}
                                formRoute={AI_PREMIUM_FORM}
                                t={t}
                              />
                            ),
                          };
                        })}
                      />
                    </div>

                    <TemplatesAside formRoute={AI_PREMIUM_FORM} t={t} />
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
                {t(`${AI_PREMIUM_FORM}.submit`)}
              </Button>
            </div>
          ) : null}
        </Form>
      </Card>
    </div>
  );
});
