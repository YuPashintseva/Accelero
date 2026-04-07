import { useMemo, useRef, useState } from 'react';
import { useClickOutside } from './hooks/useClickOutside';
import type { Product } from '../../types';
import { styles } from '../../styles';
import { alertComponentStyles } from './styles';
import { Icon } from '../../../../shared/ui/icon';
import { TextInput } from '../../../../components';

type Props = {
  products: Product[];
  selectedProductIDs: Set<number>;
  disabled: boolean;
  productsLoading: boolean;
  productsError: string | null;
  label: string;
  hint: string;
  loadingText: string;
  emptyText: string;
  allSelectedText: string;
  noMatchesText: string;
  removeAriaLabel: (title: string) => string;
  searchPlaceholder: string;
  onAdd: (productID: number) => void;
  onRemove: (productID: number) => void;
};

export function ProductPicker({
  products,
  selectedProductIDs,
  disabled,
  productsLoading,
  productsError,
  label,
  hint,
  loadingText,
  emptyText,
  allSelectedText,
  noMatchesText,
  removeAriaLabel,
  searchPlaceholder,
  onAdd,
  onRemove,
}: Props) {
  const [productQuery, setProductQuery] = useState('');
  const [productListOpen, setProductListOpen] = useState(false);
  const productPickerRef = useRef<HTMLDivElement>(null);

  useClickOutside(productPickerRef, () => setProductListOpen(false));

  const selectedProducts = useMemo(() => {
    const byID = new Map(products.map((p) => [p.id, p] as const));
    return [...selectedProductIDs]
      .map((ID) => byID.get(ID))
      .filter((p): p is Product => p != null);
  }, [products, selectedProductIDs]);

  const addableProducts = useMemo(() => {
    if (selectedProductIDs.has(0)) return [];
    const q = productQuery.trim().toLowerCase();
    return products.filter((p) => {
      if (selectedProductIDs.has(p.id)) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        String(p.id).includes(q) ||
        (p.externalId && p.externalId.toLowerCase().includes(q))
      );
    });
  }, [products, productQuery, selectedProductIDs]);

  const emptyMessage = useMemo(() => {
    if (addableProducts.length > 0) return null;
    const hasUnselected = products.some((p) => !selectedProductIDs.has(p.id));
    if (!hasUnselected) return allSelectedText;
    return noMatchesText;
  }, [addableProducts.length, allSelectedText, noMatchesText, products, selectedProductIDs]);

  return (
    <div className={styles.alerts.formField}>
      <span className={styles.alerts.formLabel}>{label}</span>
      <p className={styles.alerts.formHint}>{hint}</p>

      {productsLoading && (
        <div className={alertComponentStyles.productsLoadingText}>{loadingText}</div>
      )}

      {!productsLoading && productsError && (
        <div className={alertComponentStyles.productsErrorBox} role="alert">
          {productsError}
        </div>
      )}

      {!productsLoading && !productsError && products.length === 0 && (
        <div className={alertComponentStyles.productsEmptyText}>{emptyText}</div>
      )}

      {!productsLoading && !productsError && products.length > 0 && (
        <div ref={productPickerRef} className={styles.alerts.productPickerWrap}>
          {selectedProducts.length > 0 && (
            <ul className={styles.alerts.productChips} aria-label={label}>
              {selectedProducts.map((product) => (
                <li key={product.id} className={styles.alerts.productChip}>
                  <a
                    href={product.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${styles.alerts.productChipText} ${alertComponentStyles.productChipLink}`}
                    title={product.title}
                  >
                    {product.title}
                  </a>
                  <button
                    type="button"
                    className={styles.alerts.productChipRemove}
                    onClick={() => onRemove(product.id)}
                    disabled={disabled}
                    aria-label={removeAriaLabel(product.title)}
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

          <TextInput
            id="alert-products-search"
            type="text"
            role="combobox"
            aria-expanded={productListOpen}
            aria-controls="alert-products-listbox"
            aria-autocomplete="list"
            autoComplete="off"
            className={styles.alerts.productPickerInput}
            placeholder={searchPlaceholder}
            value={productQuery}
            onChange={(e) => {
              setProductQuery(e.target.value);
              setProductListOpen(true);
            }}
            onFocus={() => setProductListOpen(true)}
            disabled={disabled}
          />

          {productListOpen && !disabled && (
            <div
              id="alert-products-listbox"
              role="listbox"
              aria-multiselectable
              className={styles.alerts.productPickerList}
            >
              {addableProducts.length === 0 ? (
                <div className={styles.alerts.productPickerEmpty}>{emptyMessage}</div>
              ) : (
                addableProducts.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    role="option"
                    aria-selected={false}
                    className={styles.alerts.productPickerOption}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => {
                      onAdd(product.id);
                      setProductQuery('');
                    }}
                  >
                    <div className={styles.alerts.productPickerOptionTitle}>{product.title}</div>
                    <div className={styles.alerts.productPickerOptionMeta}>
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
  );
}

