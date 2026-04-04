import { useTranslation } from 'react-i18next';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { cn } from '../../shared/lib/cn';
import { Header } from '../../components';
import { styles } from './styles';
import { styles as commonStyles } from '../styles';
import { fetchProducts, fetchShopAlerts } from './services';
import type { Alert, Product } from './types';

type TabKey = 'alerts'; // | 'security' | 'subscription';

const ALERTS_PAGE_SIZE = 10;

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
        setProductsList(Array.isArray(data) ? data : []);
      } catch (e) {
        setErrorProducts(e instanceof Error ? e.message : 'Error');
        setProductsList([]);
      } finally {
        setIsProductsLoading(false);
      }
    }

    void load();
  }, []);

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
            {activeTab === 'alerts' && <Alerts key={id ?? ''} shopId={id} />}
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

function Alerts({ shopId }: { shopId?: string }) {
  const { t } = useTranslation('shopSettingsPage');

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [alerts, setAlerts] = useState<Alert[]>([]);

  const [page, setPage] = useState(0);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    async function load() {
      if (!shopId) {
        setAlerts([]);
        setTotal(0);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        const limit = ALERTS_PAGE_SIZE;
        const offset = page * ALERTS_PAGE_SIZE;
        const data = await fetchShopAlerts({ shopId, limit, offset });
        setAlerts(Array.isArray(data.alerts) ? data.alerts : []);
        setTotal(typeof data.total === 'number' ? data.total : 0);
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Error');
        setAlerts([]);
        setTotal(0);
      } finally {
        setLoading(false);
      }
    }

    void load();
  }, [page, shopId]);

  const totalPages = Math.max(1, Math.ceil(total / ALERTS_PAGE_SIZE));
  const canPrev = page > 0;
  const canNext = page + 1 < totalPages;

  return (
    <div className={styles.alerts.container}>
      {loading && (
        <div className={styles.alerts.loadingText}>
          {t('settings.tabs.alerts.loading')}
        </div>
      )}

      {!loading && error && (
        <div className={styles.alerts.errorBox} role="alert">
          <div className={styles.alerts.errorTitle}>
            {t('settings.tabs.alerts.error.title')}
          </div>
          <div className={styles.alerts.errorText}>{error}</div>
        </div>
      )}

      {!loading && !error && (
        <>
          {alerts.length === 0 ? (
            <div className={styles.alerts.emptyText}>
              {t('settings.tabs.alerts.empty')}
            </div>
          ) : (
            <div className={styles.alerts.tableWrap}>
              <table className={styles.alerts.table}>
                <thead className={styles.alerts.thead}>
                  <tr>
                    <th className={styles.alerts.th} scope="col">
                      {t('settings.tabs.alerts.table.productId')}
                    </th>
                    <th className={styles.alerts.th} scope="col">
                      {t('settings.tabs.alerts.table.productSizeId')}
                    </th>
                    <th className={styles.alerts.th} scope="col">
                      {t('settings.tabs.alerts.table.status')}
                    </th>
                    <th className={styles.alerts.th} scope="col">
                      {t('settings.tabs.alerts.table.type')}
                    </th>
                    <th className={styles.alerts.th} scope="col">
                      {t('settings.tabs.alerts.table.modify')}
                    </th>
                  </tr>
                </thead>
                <tbody className={styles.alerts.tbody}>
                  {alerts.map((alert) => (
                    <tr key={alert.id}>
                      <td className={styles.alerts.td}>{alert.productId}</td>
                      <td className={styles.alerts.td}>
                        {alert.productSizeId}
                      </td>
                      <td className={styles.alerts.td}>{alert.status}</td>
                      <td className={styles.alerts.td}>{alert.type}</td>
                      <td className={styles.alerts.td}>
                        <button
                          type="button"
                          className={styles.alerts.modifyBtn}
                          onClick={() => {
                            // Placeholder handler: the backend modifications UI/route isn't defined here yet.
                            console.log('Modify alert', alert.id);
                          }}
                        >
                          {t('settings.tabs.alerts.table.modify')}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className={styles.alerts.paginationRow}>
            <div className={styles.alerts.paginationInfo}>
              {t('settings.tabs.alerts.pagination.pageOf', {
                page: page + 1,
                totalPages,
              })}
            </div>

            <div className={styles.alerts.paginationButtonsWrap}>
              <button
                type="button"
                className={styles.alerts.paginationBtn}
                onClick={() => setPage((p) => Math.max(0, p - 1))}
                disabled={!canPrev}
              >
                {t('settings.tabs.alerts.pagination.prev')}
              </button>

              <button
                type="button"
                className={styles.alerts.paginationBtn}
                onClick={() => setPage((p) => p + 1)}
                disabled={!canNext}
              >
                {t('settings.tabs.alerts.pagination.next')}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
