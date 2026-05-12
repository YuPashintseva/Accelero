import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Alert as AntAlert, Button, Card, Flex, Steps, Typography } from 'antd';
import { PageShell } from '../../shared/ui/layout/PageShell';
import { PageHeader } from '../../shared/ui/layout/PageHeader';
import { ShopCreateForm } from '../shops-page/components/ShopCreateForm';
import { AIResponses } from '../shop-settings/components/aiResponses';
import { fetchShopAiSettings } from '../shop-settings/services';

type StepKey = 'shop' | 'alerts' | 'ai' | 'done';

export function OnboardingPage() {
  const { t } = useTranslation('onboardingPage');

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
  const activeStep = steps[activeStepIdx]?.key ?? ('shop' as StepKey);
  const [shopId, setShopId] = useState<number | null>(null);
  const [isAiSaved, setIsAiSaved] = useState(false);
  const totalMainSteps = 3;

  // Step 3 gating: AI settings are saved (either already exist, or saved now)
  useEffect(() => {
    async function checkAiSettings() {
      if (activeStep !== 'ai' || !shopId) return;
      try {
        const existing = await fetchShopAiSettings(shopId);
        setIsAiSaved(Boolean(existing));
      } catch {
        setIsAiSaved(false);
      }
    }

    void checkAiSettings();
  }, [activeStep, shopId]);

  const canGoBack = activeStepIdx > 0;
  const canGoNext =
    activeStep === 'done'
      ? false
      : activeStep === 'shop'
      ? Boolean(shopId)
      : activeStep === 'ai'
      ? Boolean(shopId) && isAiSaved
      : false;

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
            current={activeStepIdx}
            items={steps.map((s) => ({ title: s.title }))}
            style={{ flex: 1, minWidth: 280 }}
          />
          <Button
            onClick={() => setActiveStepIdx((p) => Math.max(0, p - 1))}
            disabled={!canGoBack}
          >
            {t('buttons.back')}
          </Button>
        </Flex>
      </Card>

      {activeStep === 'shop' ? (
        <Card title={t('steps.shop.cardTitle')}>
          <ShopCreateForm
            submitLabel={t('steps.shop.submit')}
            submittingLabel={t('steps.shop.submitting')}
            onCreated={async (shop) => {
              setShopId(shop.id);
              setIsAiSaved(false);
              setActiveStepIdx(1);
            }}
          />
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
            shopId={shopId ?? 0}
            onAfterSubmit={() => {
              setIsAiSaved(true);
            }}
          />

          <Flex justify="end" style={{ marginTop: 16 }}>
            <Button
              type="primary"
              onClick={() =>
                setActiveStepIdx((p) => Math.min(steps.length - 1, p + 1))
              }
              disabled={!canGoNext}
            >
              {t('buttons.next')}
            </Button>
          </Flex>
        </Card>
      ) : null}

      {activeStep === 'done' ? (
        <Card title={t('steps.done.title')}>
          <Typography.Text>{t('steps.done.message')}</Typography.Text>
        </Card>
      ) : null}
    </PageShell>
  );
}
