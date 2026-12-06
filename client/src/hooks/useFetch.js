import { useCallback, useEffect, useState } from 'react';

/**
 * Reusable async data-fetching hook with loading, error, and manual refetch support.
 */
export function useFetch(fetcher, initialData = []) {
  const [data, setData] = useState(initialData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const execute = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetcher();
      const items = Array.isArray(response) ? response : response?.data ?? initialData;
      setData(items);
    } catch (err) {
      setError(err.message || 'Unable to load data from server.');
    } finally {
      setLoading(false);
    }
  }, [fetcher]);

  useEffect(() => {
    execute();
  }, [execute]);

  return { data, setData, loading, error, refetch: execute };
}
