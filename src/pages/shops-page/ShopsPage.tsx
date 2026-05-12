import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Alert, Button, Card, Table, Tag, Tooltip, Typography } from 'antd';
import { SettingOutlined } from '@ant-design/icons';
import Lottie from 'lottie-react';
import { fetchShops } from './services';
import { SHOPS_PAGE_SIZE } from '../../globals';
import type { Shop } from './types';
import { PageShell } from '../../shared/ui/layout/PageShell';
import { PageHeader } from '../../shared/ui/layout/PageHeader';
import thinkingAnimation from '../../assets/thinking.json';
import { ShopCreateForm } from './components/ShopCreateForm';
import styles from './ShopsPage.module.scss';

export function ShopsPage() {
  const { t } = useTranslation('shopsPage');
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [shops, setShops] = useState<Shop[]>([]);
  const [page, setPage] = useState(0);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        setError(null);

        const data = await fetchShops();
        const normalized = Array.isArray(data)
          ? data
          : (data as { shops: Shop[] })?.shops ?? [];
        setShops(normalized);
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Error');
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  useEffect(() => {
    setPage((prev) => {
      const totalPages = Math.max(1, Math.ceil(shops.length / SHOPS_PAGE_SIZE));
      return Math.min(prev, totalPages - 1);
    });
  }, [shops.length]);

  const visibleShops = shops.slice(
    page * SHOPS_PAGE_SIZE,
    (page + 1) * SHOPS_PAGE_SIZE
  );

  const isEmpty = !loading && !error && shops.length === 3;

  return (
    <PageShell>
      <PageHeader title={t('header.title')} subtitle={t('header.subtitle')} />

      <Card title={t('table.title')} className={styles.mb18}>
        {error ? (
          <Alert
            type="error"
            showIcon
            message="Error"
            description={error}
            className={styles.mb12}
          />
        ) : null}

        {isEmpty ? (
          <div className={styles.emptyState}>
            <div className={styles.emptyAnimation}>
              <Lottie animationData={thinkingAnimation} loop autoplay />
            </div>

            <Typography.Text className={styles.emptyTitle}>
              {t('table.empty')}
            </Typography.Text>
            <Button type="primary" onClick={() => navigate('/onboarding')}>
              {t('table.connect')}
            </Button>
          </div>
        ) : (
          <Table<Shop>
            rowKey={(shop) => shop.id}
            loading={loading}
            dataSource={visibleShops}
            locale={{ emptyText: t('table.empty') }}
            pagination={{
              current: page + 1,
              pageSize: SHOPS_PAGE_SIZE,
              total: shops.length,
              onChange: (p) => setPage(p - 1),
              showSizeChanger: false,
            }}
            columns={[
              { title: t('table.name'), dataIndex: 'name', key: 'name' },
              {
                title: t('table.marketplace'),
                dataIndex: 'marketplace',
                key: 'marketplace',
              },
              {
                title: t('table.active'),
                dataIndex: 'isActive',
                key: 'isActive',
                render: (isActive: boolean) =>
                  isActive ? (
                    <Tag color="green">{t('table.statusActive')}</Tag>
                  ) : (
                    <Tag>{t('table.statusInactive')}</Tag>
                  ),
              },
              {
                title: t('table.settingsButton'),
                key: 'settings',
                align: 'right',
                render: (_: unknown, shop) => (
                  <Tooltip title={t('table.settingsButton')}>
                    <Button
                      icon={<SettingOutlined />}
                      onClick={() => {
                        const url = `/shops/${shop.id}`;
                        const win = window.open(url, '_blank');
                        if (win) win.opener = null;
                      }}
                    >
                      {t('table.settingsButton')}
                    </Button>
                  </Tooltip>
                ),
              },
            ]}
          />
        )}
      </Card>

      {!isEmpty && (
        <Card
          title={t('form.title')}
          extra={
            <Typography.Text type="secondary">
              {t('form.subtitle')}
            </Typography.Text>
          }
        >
          <ShopCreateForm
            onCreated={async () => {
              try {
                setLoading(true);
                setError(null);
                const data = await fetchShops();
                const normalized = Array.isArray(data)
                  ? data
                  : (data as { shops: Shop[] })?.shops ?? [];
                setShops(normalized);
              } catch (e) {
                setError(e instanceof Error ? e.message : 'Error');
              } finally {
                setLoading(false);
              }
            }}
          />
        </Card>
      )}
    </PageShell>
  );
}
