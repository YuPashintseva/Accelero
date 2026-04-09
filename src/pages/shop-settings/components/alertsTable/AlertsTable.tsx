import { useTranslation } from 'react-i18next';
import { useMemo } from 'react';
import { ALERTS_PAGE_SIZE } from '../../../../globals';
import { Alert as AntAlert, Button, Card, Table, Tag } from 'antd';
import type { Alert, Product } from '../../types';
import type { AlertsDataState } from '../alerts/types';
import styles from './AlertsTable.module.scss';

type Props = {
  state: AlertsDataState;
  products: Product[];
  page: number;
  onPageChange: (page: number) => void;
};

export function AlertsTable({ state, products, page, onPageChange }: Props) {
  const { t } = useTranslation('shopSettingsPage');
  const DEFAULT_TRANSLATE = 'settings.tabs.alerts';
  const DEFAULT_TRANSLATE_FORM = `${DEFAULT_TRANSLATE}.form`;
  const DEFAULT_TRANSLATE_TABLE = `${DEFAULT_TRANSLATE}.table`;

  const productsByID = useMemo(() => {
    return new Map(products.map((p) => [p.id, p] as const));
  }, [products]);

  const renderProductNames = (productId: unknown) => {
    if (productId == null) {
      return t(`${DEFAULT_TRANSLATE_TABLE}.allProducts`);
    }

    const ids = Array.isArray(productId) ? productId : [productId];
    const normalizedIDs = ids
      .map((v) => (typeof v === 'number' ? v : Number(v)))
      .filter((v) => Number.isFinite(v));

    if (normalizedIDs.length === 0) {
      return String(productId);
    }

    return (
      <div className={styles.productsWrap}>
        {normalizedIDs.map((id) => (
          <div key={id} className={styles.productLine}>
            {productsByID.get(id)?.title ?? id}
          </div>
        ))}
      </div>
    );
  };

  return (
    <Card title={t(`${DEFAULT_TRANSLATE_FORM}.listTitle`)}>
      {state.error ? (
        <AntAlert
          type="error"
          showIcon
          message={t(`${DEFAULT_TRANSLATE}.error.title`)}
          description={state.error}
          className={styles.mb12}
        />
      ) : null}

      <Table<Alert>
        rowKey={(a) => a.id}
        loading={state.loading}
        dataSource={state.items}
        locale={{
          emptyText: t(`${DEFAULT_TRANSLATE}.empty`),
        }}
        pagination={{
          current: page + 1,
          pageSize: ALERTS_PAGE_SIZE,
          total: state.total,
          onChange: (p) => onPageChange(p - 1),
          showSizeChanger: false,
        }}
        columns={[
          {
            title: t(`${DEFAULT_TRANSLATE_TABLE}.productName`),
            key: 'productId',
            render: (_: unknown, alert) => renderProductNames(alert.productId),
          },
          {
            title: t(`${DEFAULT_TRANSLATE_TABLE}.productMessage`),
            dataIndex: 'message',
            key: 'message',
          },
          {
            title: t(`${DEFAULT_TRANSLATE_TABLE}.status`),
            dataIndex: 'status',
            key: 'status',
            render: (status: Alert['status']) => (
              <Tag>{t(`${DEFAULT_TRANSLATE_TABLE}.statusValue.${status}`)}</Tag>
            ),
          },
          {
            title: t(`${DEFAULT_TRANSLATE_TABLE}.type`),
            dataIndex: 'type',
            key: 'type',
            render: (type: Alert['type']) =>
              t(`${DEFAULT_TRANSLATE_FORM}.alertTypes.${type}`),
          },
          {
            title: t(`${DEFAULT_TRANSLATE_TABLE}.actions`),
            key: 'actions',
            align: 'right',
            render: () => (
              <Button
                onClick={() => {
                  // Placeholder until "modify" flow is implemented
                }}
              >
                {t(`${DEFAULT_TRANSLATE_TABLE}.modify`)}
              </Button>
            ),
          },
        ]}
      />
    </Card>
  );
}
