import { useTranslation } from 'react-i18next';
import {
  memo,
  type FormEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Icon } from '../../../shared/ui/icon';
import { fetchShopAlerts } from '../services';
import {
  ALERT_TYPES,
  type Alert,
  type AlertType,
  type Product,
} from '../types';
import { styles } from '../styles';
import { alertComponentStyles } from './styles';

const ALERTS_PAGE_SIZE = 10;

type AlertsProps = {
  shopId?: string;
  products: Product[];
  productsLoading: boolean;
  productsError: string | null;
};

type AlertsDataState = {
  loading: boolean;
  error: string | null;
  items: Alert[];
  total: number;
};

export const Alerts = memo(function Alerts({
  shopId,
  products,
  productsLoading,
  productsError,
}: AlertsProps) {
  const { t } = useTranslation('shopSettingsPage');
  const [alertType, setAlertType] = useState<AlertType | ''>('');
  const [selectedProductIDs, setSelectedProductIDs] = useState<Set<number>>(
    () => new Set()
  );
  const [productQuery, setProductQuery] = useState('');
  const [productListOpen, setProductListOpen] = useState(false);
  const productPickerRef = useRef<HTMLDivElement>(null);

  const [alertsState, setAlertsState] = useState<AlertsDataState>({
    loading: true,
    error: null,
    items: [],
    total: 0,
  });

  const [page, setPage] = useState(0);

  useEffect(() => {
    async function load() {
      if (!shopId) {
        setAlertsState({
          loading: false,
          error: null,
          items: [],
          total: 0,
        });
        return;
      }

      setAlertsState((prev) => ({
        ...prev,
        loading: true,
        error: null,
      }));

      try {
        const limit = ALERTS_PAGE_SIZE;
        const offset = page * ALERTS_PAGE_SIZE;
        const data = await fetchShopAlerts({ shopId, limit, offset });
        setAlertsState({
          loading: false,
          error: null,
          items: Array.isArray(data.alerts) ? data.alerts : [],
          total: typeof data.total === 'number' ? data.total : 0,
        });
      } catch (e) {
        setAlertsState({
          loading: false,
          error: e instanceof Error ? e.message : 'Error',
          items: [],
          total: 0,
        });
      }
    }

    void load();
  }, [page, shopId]);

  useEffect(() => {
    function onDocPointerDown(e: MouseEvent) {
      if (productPickerRef.current?.contains(e.target as Node)) {
        return;
      }
      setProductListOpen(false);
    }

    document.addEventListener('mousedown', onDocPointerDown);
    return () => document.removeEventListener('mousedown', onDocPointerDown);
  }, []);

  const totalPages = Math.max(
    1,
    Math.ceil(alertsState.total / ALERTS_PAGE_SIZE)
  );
  const canPrev = page > 0;
  const canNext = page + 1 < totalPages;

  const selectedProducts = useMemo(() => {
    const byID = new Map(products.map((p) => [p.id, p]));
    return [...selectedProductIDs]
      .map((ID) => byID.get(ID))
      .filter((p): p is Product => p != null);
  }, [products, selectedProductIDs]);

  const addableProducts = useMemo(() => {
    const q = productQuery.trim().toLowerCase();
    return products.filter((p) => {
      if (selectedProductIDs.has(p.id)) {
        return false;
      }
      if (!q) {
        return true;
      }
      return (
        p.title.toLowerCase().includes(q) ||
        String(p.id).includes(q) ||
        (p.externalId && p.externalId.toLowerCase().includes(q))
      );
    });
  }, [products, productQuery, selectedProductIDs]);

  const productPickerEmptyMessage = useMemo(() => {
    if (addableProducts.length > 0) {
      return null;
    }
    const hasUnselected = products.some((p) => !selectedProductIDs.has(p.id));
    if (!hasUnselected) {
      return t('settings.tabs.alerts.form.productsAllSelected');
    }
    return t('settings.tabs.alerts.form.productsNoMatches');
  }, [addableProducts.length, products, selectedProductIDs, t]);

  const addProduct = (productID: number) => {
    setSelectedProductIDs((prev) => {
      const next = new Set(prev);
      next.add(productID);
      return next;
    });
    setProductQuery('');
  };

  const removeProduct = (productID: number) => {
    setSelectedProductIDs((prev) => {
      const next = new Set(prev);
      next.delete(productID);
      return next;
    });
  };

  const formDisabled = !shopId || productsLoading;
  const canSubmit =
    Boolean(shopId) &&
    !productsLoading &&
    Boolean(alertType) &&
    selectedProductIDs.size > 0;

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!canSubmit || !alertType) {
      return;
    }

    const payload = {
      alertType,
      productIDs: [...selectedProductIDs],
    };

    // Wire to API when the endpoint is available.
    console.log('Submit alert rule', payload);
  }

  return (
    <div className={styles.alerts.container}>
      <form
        className={styles.alerts.formSection}
        onSubmit={handleSubmit}
        aria-disabled={formDisabled}
      >
        <h2 className={styles.alerts.formTitle}>
          {t('settings.tabs.alerts.form.title')}
        </h2>

        {!shopId && (
          <p className={alertComponentStyles.noShopText}>
            {t('settings.tabs.alerts.form.noShop')}
          </p>
        )}

        <div className={styles.alerts.formFields}>
          {/* Alert Types */}
          <div className={styles.alerts.formField}>
            <label htmlFor="alert-type" className={styles.alerts.formLabel}>
              {t('settings.tabs.alerts.form.alertTypeLabel')}
            </label>
            <select
              id="alert-type"
              className={styles.alerts.formSelect}
              value={alertType}
              onChange={(e) =>
                setAlertType((e.target.value || '') as AlertType | '')
              }
              disabled={formDisabled}
            >
              <option value="" disabled>
                {t('settings.tabs.alerts.form.alertTypePlaceholder')}
              </option>
              {ALERT_TYPES.map((key) => (
                <option key={key} value={key}>
                  {t(`settings.tabs.alerts.form.alertTypes.${key}`)}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.alerts.formField}>
            <span className={styles.alerts.formLabel}>
              {t('settings.tabs.alerts.form.productsLabel')}
            </span>
            <p className={styles.alerts.formHint}>
              {t('settings.tabs.alerts.form.productsHint')}
            </p>

            {productsLoading && (
              <div className={alertComponentStyles.productsLoadingText}>
                {t('settings.tabs.alerts.form.productsLoading')}
              </div>
            )}

            {!productsLoading && productsError && (
              <div
                className={alertComponentStyles.productsErrorBox}
                role="alert"
              >
                {productsError}
              </div>
            )}

            {!productsLoading && !productsError && products.length === 0 && (
              <div className={alertComponentStyles.productsEmptyText}>
                {t('settings.tabs.alerts.form.productsEmpty')}
              </div>
            )}

            {/* List of selected products */}
            {!productsLoading && !productsError && products.length > 0 && (
              <div
                ref={productPickerRef}
                className={styles.alerts.productPickerWrap}
              >
                {selectedProducts.length > 0 && (
                  <ul
                    className={styles.alerts.productChips}
                    aria-label={t('settings.tabs.alerts.form.productsLabel')}
                  >
                    {selectedProducts.map((product) => (
                      <li
                        key={product.id}
                        className={styles.alerts.productChip}
                      >
                        {
                          <a
                            href={product.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`${styles.alerts.productChipText} ${alertComponentStyles.productChipLink}`}
                            title={product.title}
                          >
                            {product.title}
                          </a>
                        }
                        <button
                          type="button"
                          className={styles.alerts.productChipRemove}
                          onClick={() => removeProduct(product.id)}
                          disabled={formDisabled}
                          aria-label={t(
                            'settings.tabs.alerts.form.removeProductAria',
                            { title: product.title }
                          )}
                        >
                          <Icon
                            name="X"
                            className={alertComponentStyles.chipRemoveIcon}
                            aria-hidden
                          />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}

                <input
                  id="alert-products-search"
                  type="text"
                  role="combobox"
                  aria-expanded={productListOpen}
                  aria-controls="alert-products-listbox"
                  aria-autocomplete="list"
                  autoComplete="off"
                  className={styles.alerts.productPickerInput}
                  placeholder={t(
                    'settings.tabs.alerts.form.productsSearchPlaceholder'
                  )}
                  value={productQuery}
                  onChange={(e) => {
                    setProductQuery(e.target.value);
                    setProductListOpen(true);
                  }}
                  onFocus={() => setProductListOpen(true)}
                  disabled={formDisabled}
                />

                {productListOpen && !formDisabled && (
                  <div
                    id="alert-products-listbox"
                    role="listbox"
                    aria-multiselectable
                    className={styles.alerts.productPickerList}
                  >
                    {addableProducts.length === 0 ? (
                      <div className={styles.alerts.productPickerEmpty}>
                        {productPickerEmptyMessage}
                      </div>
                    ) : (
                      addableProducts.map((product) => (
                        <button
                          key={product.id}
                          type="button"
                          role="option"
                          aria-selected={false}
                          className={styles.alerts.productPickerOption}
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => addProduct(product.id)}
                        >
                          <div
                            className={styles.alerts.productPickerOptionTitle}
                          >
                            {product.title}
                          </div>
                          <div
                            className={styles.alerts.productPickerOptionMeta}
                          >
                            ID: {product.externalId || null}
                          </div>
                        </button>
                      ))
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          <div className={styles.alerts.formSubmitRow}>
            <button
              type="submit"
              className={styles.alerts.formSubmit}
              disabled={!canSubmit}
            >
              {t('settings.tabs.alerts.form.submit')}
            </button>
          </div>
        </div>
      </form>

      <div className={styles.alerts.listSection}>
        <h3 className={styles.alerts.listSectionTitle}>
          {t('settings.tabs.alerts.form.listTitle')}
        </h3>

        {alertsState.loading && (
          <div className={styles.alerts.loadingText}>
            {t('settings.tabs.alerts.loading')}
          </div>
        )}

        {!alertsState.loading && alertsState.error && (
          <div className={styles.alerts.errorBox} role="alert">
            <div className={styles.alerts.errorTitle}>
              {t('settings.tabs.alerts.error.title')}
            </div>
            <div className={styles.alerts.errorText}>{alertsState.error}</div>
          </div>
        )}

        {!alertsState.loading && !alertsState.error && (
          <>
            {alertsState.items.length === 0 ? (
              <div className={styles.alerts.emptyText}>
                {t('settings.tabs.alerts.empty')}
              </div>
            ) : (
              <div className={styles.alerts.tableWrap}>
                <table className={styles.alerts.table}>
                  <thead className={styles.alerts.thead}>
                    <tr>
                      <th className={styles.alerts.th} scope="col">
                        {t('settings.tabs.alerts.table.productID')}
                      </th>
                      <th className={styles.alerts.th} scope="col">
                        {t('settings.tabs.alerts.table.productSizeID')}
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
                    {alertsState.items.map((alert) => (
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
    </div>
  );
});
