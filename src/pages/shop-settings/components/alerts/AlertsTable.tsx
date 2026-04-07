import { useTranslation } from 'react-i18next';
import { useMemo } from 'react';
import { ALERTS_PAGE_SIZE } from '../../../../globals';
import { PaginatedTable } from '../../../../components/paginated-table/PaginatedTable';
import type { Alert, Product } from '../../types';
import type { AlertsDataState } from './types';
import { styles } from '../../styles';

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
      <div className={styles.alerts.productNamesScroll}>
        {normalizedIDs.map((id) => (
          <div key={id} className={styles.alerts.productNamesItem}>
            {productsByID.get(id)?.title ?? id}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className={styles.alerts.listSection}>
      <h3 className={styles.alerts.listSectionTitle}>
        {t(`${DEFAULT_TRANSLATE_FORM}.listTitle`)}
      </h3>

      <PaginatedTable<Alert>
        items={state.items}
        loading={state.loading}
        error={state.error}
        page={page}
        total={state.total}
        pageSize={ALERTS_PAGE_SIZE}
        onPageChange={onPageChange}
        getKey={(alert) => alert.id}
        renderHeader={() => (
          <tr>
            <th className={styles.alerts.th} scope="col">
              {t(`${DEFAULT_TRANSLATE_TABLE}.productName`)}
            </th>
            <th className={styles.alerts.th} scope="col">
              {t(`${DEFAULT_TRANSLATE_TABLE}.productMessage`)}
            </th>
            <th className={styles.alerts.th} scope="col">
              {t(`${DEFAULT_TRANSLATE_TABLE}.status`)}
            </th>
            <th className={styles.alerts.th} scope="col">
              {t(`${DEFAULT_TRANSLATE_TABLE}.type`)}
            </th>
            <th className={styles.alerts.th} scope="col">
              {t(`${DEFAULT_TRANSLATE_TABLE}.actions`)}
            </th>
          </tr>
        )}
        renderRow={(alert) => (
          <>
            <td className={styles.alerts.td}>
              {renderProductNames((alert as any).productId)}
            </td>
            <td className={styles.alerts.td}>{alert.message}</td>
            <td className={styles.alerts.td}>
              {t(`${DEFAULT_TRANSLATE_TABLE}.statusValue.${alert.status}`)}
            </td>
            <td className={styles.alerts.td}>
              {t(`${DEFAULT_TRANSLATE_FORM}.alertTypes.${alert.type}`)}
            </td>
            <td className={styles.alerts.td}>
              <button
                type="button"
                className={styles.alerts.modifyBtn}
                onClick={() => {
                  // Placeholder until "modify" flow is implemented
                }}
              >
                {t(`${DEFAULT_TRANSLATE_TABLE}.modify`)}
              </button>
            </td>
          </>
        )}
        texts={{
          loading: t(`${DEFAULT_TRANSLATE}.loading`),
          errorTitle: t(`${DEFAULT_TRANSLATE}.error.title`),
          empty: t(`${DEFAULT_TRANSLATE}.empty`),
          pageOf: ({ page: currentPage, totalPages }) =>
            t(`${DEFAULT_TRANSLATE}.pagination.pageOf`, {
              page: currentPage,
              totalPages,
            }),
          prev: t(`${DEFAULT_TRANSLATE}.pagination.prev`),
          next: t(`${DEFAULT_TRANSLATE}.pagination.next`),
        }}
      />
    </div>
  );
}
