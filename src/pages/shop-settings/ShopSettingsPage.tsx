import { useTranslation } from 'react-i18next';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Card, Tabs } from 'antd';
import { CrownOutlined } from '@ant-design/icons';
import { fetchProducts } from './services';
import type { Product } from './types';
import { Alerts } from './components/alerts/Alerts';
import { AIResponses } from './components/aiResponses';
import { AIPremium } from './components/aiPremium';
import { ALL_SHOPS_ITEM } from '../../globals';
import { PageShell } from '../../shared/ui/layout/PageShell';
import { PageHeader } from '../../shared/ui/layout/PageHeader';
import styles from './ShopSettingsPage.module.scss';

type TabKey = 'alerts' | 'aiResponses' | 'aiPremium'; // | 'security' | 'subscription';

function AIPremiumTabLabel({
  title,
  badge,
  active,
}: {
  title: string;
  badge: string;
  active: boolean;
}) {
  return (
    <span
      className={`${styles.premiumTabLabel} premiumTabLabel ${
        active ? styles.premiumTabLabelActive : ''
      }`}
    >
      <span className={styles.premiumTabSparkle}>{badge}</span>
      <span className={styles.premiumTabText}>{title}</span>
      <CrownOutlined className={styles.premiumTabIcon} aria-hidden />
    </span>
  );
}

export function ShopSettingsPage() {
  const { t } = useTranslation('shopSettingsPage');
  const [activeTab, setActiveTab] = useState<TabKey>('alerts');
  const { id } = useParams<{ id: string }>();
  const [productsList, setProductsList] = useState<Product[]>([]);
  const [isProductsLoading, setIsProductsLoading] = useState<boolean>(false);
  const [errorProducts, setErrorProducts] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    const controller = new AbortController();

    async function load(shopId: string) {
      try {
        setIsProductsLoading(true);
        setErrorProducts(null);

        setProductsList([]);
        const data = await fetchProducts(shopId, controller.signal);
        if (controller.signal.aborted) return;
        const allShopsItem = ALL_SHOPS_ITEM satisfies Product;
        setProductsList(Array.isArray(data) ? [allShopsItem, ...data] : []);
      } catch (e) {
        if (controller.signal.aborted) return;
        setErrorProducts(e instanceof Error ? e.message : 'Error');
        setProductsList([]);
      } finally {
        if (!controller.signal.aborted) setIsProductsLoading(false);
      }
    }

    void load(id);
    return () => controller.abort();
  }, [id]);

  return (
    <PageShell>
      <PageHeader
        title={t('header.title')}
        subtitle={
          <>
            {t('header.subtitle')}
            {id ? <> (Shop ID: {id})</> : null}
          </>
        }
      />

      <Card>
        <Tabs
          className={`${styles.settingsTabs} ${
            activeTab === 'aiPremium' ? styles.settingsTabsPremiumActive : ''
          }`}
          activeKey={activeTab}
          onChange={(k) => setActiveTab(k as TabKey)}
          items={[
            {
              key: 'alerts',
              label: t('settings.tabs.alerts.title'),
              children: (
                <Alerts
                  key={id ?? ''}
                  shopId={Number(id)}
                  products={productsList}
                  productsLoading={isProductsLoading}
                  productsError={errorProducts}
                />
              ),
            },
            {
              key: 'aiResponses',
              label: t('settings.tabs.aiResponses.title'),
              children: (
                <AIResponses key={id ?? ''} shopId={Number(id)} />
              ),
            },
            {
              key: 'aiPremium',
              label: (
                <AIPremiumTabLabel
                  title={t('settings.tabs.aiPremium.title')}
                  badge={t('settings.tabs.aiPremium.badge')}
                  active={activeTab === 'aiPremium'}
                />
              ),
              children: (
                <AIPremium key={id ?? ''} shopId={Number(id)} />
              ),
            },
          ]}
        />
      </Card>
    </PageShell>
  );
}
