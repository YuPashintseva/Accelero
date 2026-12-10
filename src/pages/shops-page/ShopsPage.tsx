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
  const [page, setPage] = useState(1);
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchShops(controller.signal);
        if (controller.signal.aborted) return;
        setShops(data);
        const lastPage = Math.max(1, Math.ceil(data.length / SHOPS_PAGE_SIZE));
        setPage((current) => Math.min(current, lastPage));
      } catch (error) {
        if (!controller.signal.aborted) {
          setError(error instanceof Error ? error.message : 'Error');
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    void load();
    return () => controller.abort();
  }, [revision]);

  const isEmpty = !loading && !error && shops.length === 0;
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
            dataSource={shops}
            locale={{ emptyText: t('table.empty') }}
            pagination={{
              current: page,
              pageSize: SHOPS_PAGE_SIZE,
              total: shops.length,
              onChange: setPage,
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
                      href={`/shops/${shop.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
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
          <ShopCreateForm onCreated={() => setRevision((value) => value + 1)} />
        </Card>
      )}
    </PageShell>
  );
}
