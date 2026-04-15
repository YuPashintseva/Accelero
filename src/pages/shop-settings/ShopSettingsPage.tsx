import { useTranslation } from 'react-i18next';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Card, Tabs } from 'antd';
import { fetchProducts } from './services';
import type { Product } from './types';
import { Alerts } from './components/alerts/Alerts';
import { AIResponses } from './components/aiResponses';
import { ALL_SHOPS_ITEM } from '../../globals';
import { PageShell } from '../../shared/ui/layout/PageShell';
import { PageHeader } from '../../shared/ui/layout/PageHeader';

type TabKey = 'alerts' | 'aiResponses'; // | 'security' | 'subscription';

export function ShopSettingsPage() {
  const { t } = useTranslation('shopSettingsPage');
  const [activeTab, setActiveTab] = useState<TabKey>('alerts');
  const { id } = useParams<{ id: string }>();
  const [productsList, setProductsList] = useState<Product[]>([]);
  const [isProductsLoading, setIsProductsLoading] = useState<boolean>(false);
  const [errorProducts, setErrorProducts] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        setIsProductsLoading(true);
        setErrorProducts(null);

        if (!id) {
          setProductsList([]);
          setErrorProducts(null);
          setIsProductsLoading(false);
          return;
        }

        const data = await fetchProducts(id);
        const allShopsItem = ALL_SHOPS_ITEM as Product;
        setProductsList(Array.isArray(data) ? [allShopsItem, ...data] : []);
      } catch (e) {
        setErrorProducts(e instanceof Error ? e.message : 'Error');
        setProductsList([]);
      } finally {
        setIsProductsLoading(false);
      }
    }

    void load();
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
                <AIResponses
                  key={id ?? ''}
                  shopId={Number(id)}
                  products={productsList}
                  productsLoading={isProductsLoading}
                  productsError={errorProducts}
                />
              ),
            },
          ]}
        />
      </Card>
    </PageShell>
  );
}
