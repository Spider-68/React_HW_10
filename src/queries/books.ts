import { queryOptions } from '@tanstack/react-query'
import { fetchBook, fetchBooks } from '../api/books'

// ---------- Завдання 2.1 ----------
export const bookKeys = {
  all: ['books'] as const,
  lists: () => [...bookKeys.all, 'list'] as const,
  list: (search: string) => [...bookKeys.lists(), { search }] as const,
  detail: (id: number) => [...bookKeys.all, 'detail', id] as const,
}

export const bookQueries = {
  list: (search: string) =>
    queryOptions({
      queryKey: bookKeys.list(search),
      queryFn: () => fetchBooks(search),
      staleTime: 30_000,
    }),
  detail: (id: number) =>
    queryOptions({
      queryKey: bookKeys.detail(id),
      queryFn: () => fetchBook(id),
    }),
}

// ---------- Завдання 3 (після лекції про мутації) ----------
// useBorrowBook, useReturnBook — useMutation + інвалідація bookKeys.all
// useAddBook — useMutation + інвалідація bookKeys.lists()
