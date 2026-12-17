import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { isDemoMode } from '../../shared/demo/config';
import { Trans, useTranslation } from 'react-i18next';
import {
  Alert as AntAlert,
  Button,
  Card,
  Flex,
  Form,
  Grid,
  Steps,
  Spin,
  Typography,
} from 'antd';
import { LottieAnimation } from '../../shared/ui/LottieAnimation';
import { PageShell } from '../../shared/ui/layout/PageShell';
import { PageHeader } from '../../shared/ui/layout/PageHeader';
import {
  ShopCreateForm,
  type ShopCreateFormValues,
} from '../shops-page/components/ShopCreateForm';
import {
  AIResponses,
  type AIResponsesFormValues,
} from '../shop-settings/components/aiResponses';
import { createTelegramLink } from '../shops-page/services';
import successAnimation from '../../assets/champion.json?url';
import styles from './OnboardingPage.module.scss';

type StepKey = 'shop' | 'ai' | 'done';

export function OnboardingPage() {
  const { t } = useTranslation('onboardingPage');
  const { sm } = Grid.useBreakpoint();

  const steps = useMemo(
    () =>
      [
        { key: 'shop' as const, title: t('steps.shop.title') },
        { key: 'ai' as const, title: t('steps.ai.title') },
        { key: 'done' as const, title: t('steps.done.title') },
      ] as const,
    [t]
  );

  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);
  const [linkIsLoading, setLinkIsLoading] = useState(false);
  const [telegramLinkError, setTelegramLinkError] = useState<string | null>(
    null
  );
  const [telegramLinkValue, setTelegramLinkValue] = useState<string | null>(
    null
  );
  const activeStep = steps[activeStepIdx]?.key ?? ('shop' as StepKey);
  const [shopId, setShopId] = useState<number | null>(null);
  const [isAiSaved, setIsAiSaved] = useState(false);
  const [shopFormBusy, setShopFormBusy] = useState(false);
  const [aiFormBusy, setAiFormBusy] = useState(false);
  const [shopForm] = Form.useForm<ShopCreateFormValues>();
  const [aiForm] = Form.useForm<AIResponsesFormValues>();
  const totalMainSteps = 3;

  const canGoNext =
    activeStep === 'done'
      ? false
      : activeStep === 'shop'
      ? !shopFormBusy
      : activeStep === 'ai'
      ? Boolean(shopId) && !aiFormBusy
      : false;

  const handleCreateTelegramLink = async () => {
    try {
      setTelegramLinkError(null);
      setTelegramLinkValue(null);
      setLinkIsLoading(true);
      const telegramLink = await createTelegramLink();
      if (!telegramLink?.deepLink) throw new Error(t('errors.unknown'));
      setTelegramLinkValue(telegramLink.deepLink);
    } catch (e) {
      setTelegramLinkError(
        e instanceof Error ? e.message : t('errors.unknown')
      );
    } finally {
      setLinkIsLoading(false);
    }
  };

  return (
    <PageShell>
      <PageHeader
        title={t('header.title')}
        subtitle={
          <Flex align="center" justify="space-between" wrap="wrap" gap={12}>
            <Typography.Text type="secondary">
              {t('header.subtitle')}
            </Typography.Text>
            <Typography.Text type="secondary">
              {t('top.step', {
                current: Math.min(activeStepIdx + 1, totalMainSteps),
                total: totalMainSteps,
              })}
            </Typography.Text>
          </Flex>
        }
      />

      <Card>
        <Flex align="center" justify="space-between" wrap="wrap" gap={12}>
          <Steps
            orientation={sm ? 'horizontal' : 'vertical'}
            current={activeStepIdx}
            items={steps.map((s) => ({ title: s.title }))}
            style={{ flex: 1, minWidth: 0 }}
          />
        </Flex>
      </Card>

      {activeStep === 'shop' ? (
        <Card title={t('steps.shop.cardTitle')}>
          <ShopCreateForm
            form={shopForm}
            showSubmitButton={false}
            onBusyChange={setShopFormBusy}
            onCreated={async (shop) => {
              setShopId(shop.id);
              setIsAiSaved(false);
              setActiveStepIdx(1);
            }}
          />

          <Flex justify="end" style={{ marginTop: 16 }}>
            <Button
              type="primary"
              onClick={() => shopForm.submit()}
              disabled={!canGoNext}
              loading={shopFormBusy}
            >
              {t('buttons.next')}
            </Button>
          </Flex>
        </Card>
      ) : null}

      {activeStep === 'ai' ? (
        <Card title={t('steps.ai.cardTitle')}>
          {!isAiSaved ? (
            <AntAlert
              type="info"
              showIcon
              message={t('steps.ai.hint')}
              style={{ marginBottom: 12 }}
            />
          ) : null}

          <AIResponses
            form={aiForm}
            shopId={shopId ?? 0}
            loadExistingSettings={false}
            showSubmitButton={false}
            onBusyChange={setAiFormBusy}
            onAfterSubmit={() => {
              setIsAiSaved(true);
              setActiveStepIdx(2);
              if (!isDemoMode) void handleCreateTelegramLink();
            }}
          />

          <Flex justify="end" style={{ marginTop: 16 }}>
            <Button
              type="primary"
              onClick={() => aiForm.submit()}
              disabled={!canGoNext}
              loading={aiFormBusy}
            >
              {t('buttons.next')}
            </Button>
          </Flex>
        </Card>
      ) : null}

      {activeStep === 'done' ? (
        <Card title={t('steps.done.title')}>
          {linkIsLoading ? (
            <div className={styles.loader}>
              <Spin size="large" />
            </div>
          ) : (
            <div>
              <div className={styles.massageText}>
                <Typography.Title level={2} className={styles.title}>
                  {t('steps.done.message')}
                </Typography.Title>
                {isDemoMode && (
                  <Link to="/shops">{t('buttons.demoShops')}</Link>
                )}
                {telegramLinkError && (
                  <AntAlert
                    type="error"
                    showIcon
                    message={telegramLinkError}
                    action={
                      <Button onClick={() => void handleCreateTelegramLink()}>
                        {t('buttons.retry')}
                      </Button>
                    }
                  />
                )}
                {telegramLinkValue && (
                  <Typography.Title level={3}>
                    <Trans
                      i18nKey="steps.done.telegramLink"
                      t={t}
                      components={{
                        tg_link: <a href={telegramLinkValue} target="_blank" rel="noopener noreferrer" />,
                      }}
                    />
                  </Typography.Title>
                )}
              </div>
              <div className={styles.animation}>
                <LottieAnimation src={successAnimation} />
              </div>
            </div>
          )}
        </Card>
      ) : null}
    </PageShell>
  );
}
