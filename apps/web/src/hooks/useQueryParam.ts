import { useSearchParams } from 'react-router-dom';
import { useCallback } from 'react';

/**
 * A simple hook for reading and writing a single query parameter,
 * while preserving all the others.
 *
 * @param key The name of the query param (e.g. 'root' or 'mode').
 * @param defaultValue The fallback if the param is not yet set.
 */
export const useQueryParam = (
  key: string,
  defaultValue = ''
): [string, (value: string) => void] => {

  const [searchParams, setSearchParams] = useSearchParams();
  const value = searchParams.get(key) ?? defaultValue;

  const setValue = useCallback(
    (newVal: string) => {
      const params = new URLSearchParams(searchParams);
      params.set(key, newVal);
      setSearchParams(params);
    },
    [key, searchParams, setSearchParams]
  );

  return [value, setValue];
}
