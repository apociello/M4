import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { getBooks } from '../services/books.js';

// Shared by the list and the counter: same key, so TanStack Query makes
// a single request and both read the same cached data
export function useBooks(filter) {
  return useQuery({
    // The filter is part of the key: each filter has its own cache entry
    queryKey: ['books', filter],
    queryFn: () => getBooks(filter),
    // Keep showing the previous list while the new filter loads
    placeholderData: keepPreviousData,
  });
}
