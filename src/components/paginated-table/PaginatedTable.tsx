import styles from './styles.module.scss';
import type { PaginatedTableProps } from './types';

export function PaginatedTable<T>({
  items,
  loading,
  error,
  page,
  total,
  pageSize,
  onPageChange,
  getKey,
  renderHeader,
  renderRow,
  texts,
}: PaginatedTableProps<T>) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const canPrev = page > 0;
  const canNext = page + 1 < totalPages;

  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.loadingText}>{texts.loading}</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.container}>
        <div className={styles.errorBox} role="alert">
          <div className={styles.errorTitle}>{texts.errorTitle}</div>
          <div className={styles.errorText}>{error}</div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.emptyText}>{texts.empty}</div>
        <div className={styles.paginationRow}>
          <div className={styles.paginationInfo}>
            {texts.pageOf({ page: page + 1, totalPages })}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead className={styles.thead}>{renderHeader()}</thead>
          <tbody className={styles.tbody}>
            {items.map((item) => (
              <tr key={getKey(item)}>{renderRow(item)}</tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className={styles.paginationRow}>
        <div className={styles.paginationInfo}>
          {texts.pageOf({ page: page + 1, totalPages })}
        </div>

        <div className={styles.paginationButtonsWrap}>
          <button
            type="button"
            className={styles.paginationBtn}
            onClick={() => onPageChange(Math.max(0, page - 1))}
            disabled={!canPrev}
          >
            {texts.prev}
          </button>

          <button
            type="button"
            className={styles.paginationBtn}
            onClick={() => onPageChange(page + 1)}
            disabled={!canNext}
          >
            {texts.next}
          </button>
        </div>
      </div>
    </div>
  );
}
