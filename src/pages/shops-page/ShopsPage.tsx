import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Alert,
  Button,
  Card,
  Form,
  Input,
  Select,
  Space,
  Table,
  Tag,
  Tooltip,
  Typography,
} from 'antd';
import { SettingOutlined } from '@ant-design/icons';
import Lottie from 'lottie-react';
import { createShop, fetchShops } from './services';
import { SHOPS_PAGE_SIZE } from '../../globals';
import type { Shop, CreateShopPayload } from './types';
import { PageShell } from '../../shared/ui/layout/PageShell';
import { PageHeader } from '../../shared/ui/layout/PageHeader';
import thinkingAnimation from '../../assets/thinking.json';
import styles from './ShopsPage.module.scss';

export function ShopsPage() {
  const { t } = useTranslation('shopsPage');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [shops, setShops] = useState<Shop[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [page, setPage] = useState(0);

  const [form, setForm] = useState<CreateShopPayload>({
    apiToken: '',
    marketplace: 'wildberries',
    name: '',
  });
  const [formError, setFormError] = useState<string | null>(null);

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

  const handleSubmit = async () => {
    setFormError(null);

    try {
      setSubmitting(true);
      await createShop({
        apiToken: form.apiToken.trim(),
        marketplace: 'wildberries',
        name: form.name.trim(),
      });
    } catch (e) {
      setFormError(e instanceof Error ? e.message : t('errors.unknown'));
    } finally {
      setSubmitting(false);
    }
  };

  const visibleShops = shops.slice(
    page * SHOPS_PAGE_SIZE,
    (page + 1) * SHOPS_PAGE_SIZE
  );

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

      <Card
        title={t('form.title')}
        extra={
          <Typography.Text type="secondary">
            {t('form.subtitle')}
          </Typography.Text>
        }
      >
        {formError ? (
          <Alert
            type="error"
            showIcon
            message={t('form.errorTitle')}
            description={formError}
            className={styles.mb12}
          />
        ) : null}

        <Form layout="vertical" onFinish={handleSubmit} requiredMark="optional">
          <Form.Item
            name="shopToken"
            label={
              <Space size={6}>
                <span>{t('form.apiToken.label')}</span>
                <Tooltip title={t('form.apiToken.help')} />
              </Space>
            }
            rules={[{ required: true, message: t('form.required') }]}
          >
            <Input
              value={form.apiToken}
              onChange={(e) =>
                setForm((p) => ({ ...p, apiToken: e.target.value }))
              }
              placeholder={t('form.apiToken.placeholder')}
            />
          </Form.Item>

          <Form.Item
            name="shopMarketPlace"
            label={
              <Space size={6}>
                <span>{t('form.marketplace.label')}</span>
                <Tooltip title={t('form.marketplace.help')} />
              </Space>
            }
            rules={[{ required: true, message: t('form.required') }]}
          >
            <Select
              value={form.marketplace}
              onChange={(value) =>
                setForm((p) => ({ ...p, marketplace: value as 'wildberries' }))
              }
              options={[{ value: 'wildberries', label: 'wildberries' }]}
            />
          </Form.Item>

          <Form.Item
            name="shopName"
            label={
              <Space size={6}>
                <span>{t('form.name.label')}</span>
                <Tooltip title={t('form.name.help')} />
              </Space>
            }
            rules={[{ required: true, message: t('form.required') }]}
          >
            <Input
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              placeholder={t('form.name.placeholder')}
            />
          </Form.Item>
          <div className={styles.buttonWrapper}>
            <Button type="primary" htmlType="submit" loading={submitting}>
              {submitting ? t('form.submitting') : t('form.submit')}
            </Button>
          </div>
        </Form>
      </Card>
    </PageShell>
  );
}
