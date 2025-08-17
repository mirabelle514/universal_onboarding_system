import { useMemo } from 'react';

export const useProgress = (checkedItems, totalItems) => {
  return useMemo(() => {
    if (totalItems === 0) return 0;
    return Math.round((checkedItems.size / totalItems) * 100);
  }, [checkedItems.size, totalItems]);
};