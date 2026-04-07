import { useTranslation } from 'react-i18next';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { cn } from '../../shared/lib/cn';
import { Header } from '../../components';
import { styles } from './styles';
import { styles as commonStyles } from '../styles';
import { fetchProducts } from './services';
import type { Product } from './types';
import { Alerts } from './components/alerts/Alerts';
import { ALL_SHOPS_ITEM } from '../../globals';

type TabKey = 'alerts'; // | 'security' | 'subscription';

const tabs: Array<{
  key: TabKey;
  titleKey: string;
  subtitleKey: string;
}> = [
  {
    key: 'alerts',
    titleKey: 'settings.tabs.alerts.title',
    subtitleKey: 'settings.tabs.alerts.subtitle',
  },
];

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
    <div className={styles.page}>
      <Header />
      <div className={styles.container}>
        <div className={commonStyles.pageHeader.wrapper}>
          <div className={commonStyles.pageHeader.inner}>
            <h1 className={commonStyles.pageHeader.title}>
              {t('header.title')}
            </h1>

            <p className={commonStyles.pageHeader.description}>
              {t('header.subtitle')}
              {id ? <> (Shop ID: {id})</> : null}
            </p>
          </div>
        </div>

        <section className={styles.panel}>
          <div className={styles.tabsRow}>
            {tabs.map((tab, index) => {
              const isActive = activeTab === tab.key;

              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={cn(
                    styles.tabButton,
                    isActive && styles.tabButtonActive,
                    index === 0 && styles.tabButtonFirst,
                    index === tabs.length - 1 && styles.tabButtonLast
                  )}
                >
                  <span
                    className={cn(
                      styles.tabTitle,
                      isActive && styles.tabTitleActive
                    )}
                  >
                    {t(tab.titleKey)}
                  </span>

                  <span className={styles.tabSubtitle}>
                    {t(tab.subtitleKey)}
                  </span>

                  {isActive && <span className={styles.tabUnderline} />}
                </button>
              );
            })}
          </div>

          <div className={styles.content}>
            {activeTab === 'alerts' && (
              <Alerts
                key={id ?? ''}
                shopId={id}
                products={productsList}
                productsLoading={isProductsLoading}
                productsError={errorProducts}
              />
            )}
          </div>
          {/*<div className={styles.content}>
            {activeTab === 'profile' && <ProfileTab />}
            {activeTab === 'security' && <SecurityTab />}
            {activeTab === 'subscription' && <SubscriptionTab />}
          </div>*/}
        </section>
      </div>
    </div>
  );
}
