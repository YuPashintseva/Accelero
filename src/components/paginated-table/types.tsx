import { type ReactNode } from 'react';

type PageOfLabelFn = (args: { page: number; totalPages: number }) => string;

type PaginatedTableTexts = {
  loading: string;
  errorTitle: string;
  empty: string;
  pageOf: PageOfLabelFn;
  prev: string;
  next: string;
};

export type PaginatedTableProps<T> = {
  items: T[];
  loading: boolean;
  error: string | null;
  page: number;
  total: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  getKey: (item: T) => string | number;
  renderHeader: () => ReactNode;
  renderRow: (item: T) => ReactNode;
  texts: PaginatedTableTexts;
};
