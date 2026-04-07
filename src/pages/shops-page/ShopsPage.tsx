import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Cog6ToothIcon,
  InformationCircleIcon,
} from '@heroicons/react/20/solid';
import { Header } from '../../components';
import { SelectInput, TextInput } from '../../components';
import { PaginatedTable } from '../../components/paginated-table/PaginatedTable';
import { createShop, fetchShops } from './services';
import { SHOPS_PAGE_SIZE } from '../../globals';
import type { Shop, CreateShopPayload } from './types';
import { styles as commonStyles } from '../styles';
import { styles } from './styles';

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
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof CreateShopPayload, string>>
  >({});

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

  const validate = () => {
    const next: Partial<Record<keyof CreateShopPayload, string>> = {};
    if (!form.apiToken.trim()) next.apiToken = t('form.required');
    if (!form.marketplace.trim()) next.marketplace = t('form.required');
    if (!form.name.trim()) next.name = t('form.required');
    setFieldErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!validate()) return;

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
            </p>
          </div>
        </div>

        <div className={styles.content}>
          <section className={styles.formCard}>
            <div className={styles.formHeader}>
              <h2 className={styles.formTitle}>{t('table.title')}</h2>
            </div>

            <PaginatedTable
              items={visibleShops}
              loading={loading}
              error={error}
              page={page}
              total={shops.length}
              pageSize={SHOPS_PAGE_SIZE}
              onPageChange={setPage}
              getKey={(shop) => shop.id}
              renderHeader={() => (
                <tr>
                  <th className={styles.th} scope="col">
                    {t('table.name')}
                  </th>
                  <th className={styles.th} scope="col">
                    {t('table.marketplace')}
                  </th>
                  <th className={styles.th} scope="col">
                    {t('table.active')}
                  </th>
                  <th className={styles.th} scope="col">
                    <span className="sr-only">{t('table.settings')}</span>
                  </th>
                </tr>
              )}
              renderRow={(shop) => (
                <>
                  <td className={styles.td}>{shop.name}</td>
                  <td className={styles.td}>{shop.marketplace}</td>
                  <td className={styles.td}>
                    <span
                      className={
                        shop.isActive
                          ? styles.badgeActive
                          : styles.badgeInactive
                      }
                    >
                      {shop.isActive
                        ? t('table.statusActive')
                        : t('table.statusInactive')}
                    </span>
                  </td>
                  <td className={styles.td}>
                    <button
                      type="button"
                      className={styles.settingsBtn}
                      aria-label={t('table.settings')}
                      onClick={() => {
                        const url = `/shops/${shop.id}`;
                        const win = window.open(url, '_blank');
                        if (win) win.opener = null;
                      }}
                    >
                      <Cog6ToothIcon
                        className={styles.settingsIcon}
                        aria-hidden
                      />
                      {t('table.settingsButton')}
                    </button>
                  </td>
                </>
              )}
              texts={{
                loading: 'Loading...',
                errorTitle: 'Error',
                empty: t('table.empty'),
                pageOf: ({ page: currentPage, totalPages }) =>
                  `${currentPage} / ${totalPages}`,
                prev: 'Prev',
                next: 'Next',
              }}
            />
          </section>
        </div>

        <div className={styles.content}>
          <section className={styles.formCard}>
            <div className={styles.formHeader}>
              <h2 className={styles.formTitle}>{t('form.title')}</h2>
              <p className={styles.formSubtitle}>{t('form.subtitle')}</p>
            </div>

            {loading && <div className={styles.loading}>Loading...</div>}

            {!loading && error && (
              <div className={styles.errorBox} role="alert">
                <div className={styles.errorTitle}>Error</div>
                <div className={styles.errorText}>{error}</div>
              </div>
            )}
            <form className={styles.form} onSubmit={handleSubmit}>
              {formError && (
                <div className={styles.errorBox} role="alert">
                  <div className={styles.errorTitle}>
                    {t('form.errorTitle')}
                  </div>
                  <div className={styles.errorText}>{formError}</div>
                </div>
              )}

              <TextInput
                id="create-shop-apiToken"
                className={styles.input}
                classNames={{
                  wrapper: styles.field,
                  label: styles.label,
                  error: styles.fieldError,
                }}
                label={
                  <>
                    <span className={styles.labelText}>
                      {t('form.apiToken.label')}
                    </span>
                    <span className={`${styles.infoWrap} group`}>
                      <InformationCircleIcon className={styles.infoIcon} />
                      <span className={styles.tooltip}>
                        {t('form.apiToken.help')}
                      </span>
                    </span>
                  </>
                }
                value={form.apiToken}
                onChange={(e) =>
                  setForm((p) => ({ ...p, apiToken: e.target.value }))
                }
                placeholder={t('form.apiToken.placeholder')}
                required
                error={fieldErrors.apiToken}
              />

              <SelectInput
                id="create-shop-marketplace"
                className={styles.select}
                classNames={{
                  wrapper: styles.field,
                  label: styles.label,
                  error: styles.fieldError,
                }}
                label={
                  <>
                    <span className={styles.labelText}>
                      {t('form.marketplace.label')}
                    </span>
                    <span className={`${styles.infoWrap} group`}>
                      <InformationCircleIcon className={styles.infoIcon} />
                      <span className={styles.tooltip}>
                        {t('form.marketplace.help')}
                      </span>
                    </span>
                  </>
                }
                value={form.marketplace}
                onChange={(e) =>
                  setForm((p) => ({
                    ...p,
                    marketplace: e.target.value as 'wildberries',
                  }))
                }
                required
                error={fieldErrors.marketplace}
              >
                <option value="wildberries">wildberries</option>
              </SelectInput>

              <TextInput
                id="create-shop-name"
                className={styles.input}
                classNames={{
                  wrapper: styles.field,
                  label: styles.label,
                  error: styles.fieldError,
                }}
                label={
                  <>
                    <span className={styles.labelText}>
                      {t('form.name.label')}
                    </span>
                    <span className={`${styles.infoWrap} group`}>
                      <InformationCircleIcon className={styles.infoIcon} />
                      <span className={styles.tooltip}>
                        {t('form.name.help')}
                      </span>
                    </span>
                  </>
                }
                value={form.name}
                onChange={(e) =>
                  setForm((p) => ({ ...p, name: e.target.value }))
                }
                placeholder={t('form.name.placeholder')}
                required
                error={fieldErrors.name}
              />

              <div className={styles.formActions}>
                <button
                  type="submit"
                  className={styles.submitBtn}
                  disabled={submitting}
                >
                  {submitting ? t('form.submitting') : t('form.submit')}
                </button>
              </div>
            </form>
          </section>
        </div>
      </div>
    </div>
  );
}
