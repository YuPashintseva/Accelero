import { useCallback, useEffect, useState } from 'react';
import { ALERTS_PAGE_SIZE } from '../../../../../globals';
import { fetchShopAlerts } from '../../../services';
import type { AlertsDataState } from '../types';

export function useAlertsData(shopId: string | undefined) {
  const [page, setPage] = useState(0);
  const [state, setState] = useState<AlertsDataState>({
    loading: true,
    error: null,
    items: [],
    total: 0,
  });

  const reload = useCallback(
    async (nextPage = page) => {
      if (!shopId) {
        setState({
          loading: false,
          error: null,
          items: [],
          total: 0,
        });
        return;
      }

      setState((prev) => ({ ...prev, loading: true, error: null }));

      try {
        const limit = ALERTS_PAGE_SIZE;
        const offset = nextPage * ALERTS_PAGE_SIZE;
        const data = await fetchShopAlerts({ shopId, limit, offset });
        setState({
          loading: false,
          error: null,
          items: Array.isArray(data.alerts) ? data.alerts : [],
          total: typeof data.total === 'number' ? data.total : 0,
        });
      } catch (e) {
        setState({
          loading: false,
          error: e instanceof Error ? e.message : 'Error',
          items: [],
          total: 0,
        });
      }
    },
    [page, shopId]
  );

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void reload(page);
  }, [page, shopId, reload]);

  const resetToFirstPageAndReload = useCallback(async () => {
    setPage(0);
    await reload(0);
  }, [reload]);

  return {
    page,
    setPage,
    state,
    reload,
    resetToFirstPageAndReload,
  };
}

