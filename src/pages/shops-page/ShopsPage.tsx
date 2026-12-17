import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Alert, Button, Card, Grid, Table, Tag, Tooltip, Typography } from 'antd';
import { SettingOutlined } from '@ant-design/icons';
import { LottieAnimation } from '../../shared/ui/LottieAnimation';
import { isDemoMode } from '../../shared/demo/config';
import { fetchShops } from './services';
import { SHOPS_PAGE_SIZE } from '../../globals';
import type { Shop } from './types';
import { PageShell } from '../../shared/ui/layout/PageShell';
import { PageHeader } from '../../shared/ui/layout/PageHeader';
import thinkingAnimation from '../../assets/thinking.json?url';
import { ShopCreateForm } from './components/ShopCreateForm';
import styles from './ShopsPage.module.scss';

export function ShopsPage() {
  const { t } = useTranslation('shopsPage');
  const { sm } = Grid.useBreakpoint();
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

  const renderStatus = (isActive: boolean) => (
    <Tag color={isActive ? 'green' : undefined}>
      {t(isActive ? 'table.statusActive' : 'table.statusInactive')}
    </Tag>
  );

  const isEmpty = !loading && !error && shops.length === 0;
  return (
    <PageShell>
      <PageHeader
        title={t('header.title')}
        subtitle={t('header.subtitle')}
        extra={isDemoMode && (
          <Button onClick={() => navigate('/onboarding')}>{t('table.connect')}</Button>
        )}
      />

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
              <LottieAnimation src={thinkingAnimation} aspectRatio="10 / 9" />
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
            scroll={{ x: 'max-content' }}
            size={sm ? 'middle' : 'small'}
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
              {
                title: t('table.name'),
                dataIndex: 'name',
                key: 'name',
                render: (name: string, shop) => sm ? name : (
                  <div className={styles.mobileShop}>
                    <span>{name}</span>
                    {renderStatus(shop.isActive)}
                  </div>
                ),
              },
              {
                title: t('table.marketplace'),
                dataIndex: 'marketplace',
                key: 'marketplace',
                responsive: ['sm'],
              },
              {
                title: t('table.active'),
                dataIndex: 'isActive',
                key: 'isActive',
                responsive: ['sm'],
                render: renderStatus,
              },
              {
                title: sm ? t('table.settingsButton') : undefined,
                key: 'settings',
                align: 'right',
                render: (_: unknown, shop) => (
                  <Tooltip title={t('table.settingsButton')}>
                    <Button
                      aria-label={t('table.settingsButton')}
                      icon={<SettingOutlined />}
                      href={isDemoMode ? undefined : `/shops/${shop.id}`}
                      onClick={isDemoMode ? () => navigate(`/shops/${shop.id}`) : undefined}
                      target={isDemoMode ? undefined : '_blank'}
                      rel="noopener noreferrer"
                    >
                      {sm ? t('table.settingsButton') : null}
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
