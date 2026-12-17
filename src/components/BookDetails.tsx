import { useQuery } from '@tanstack/react-query'
import { getErrorMessage } from '../api/errors'
import { bookQueries } from '../queries/books'

// Завдання 3 (після лекції про мутації). Кнопки:
//   • книга доступна  → «Взяти книгу»   (useBorrowBook);
//   • книга у вас     → «Повернути книгу» (useReturnBook);
//   • поки мутація виконується — кнопка вимкнена з текстом «Оформлення…»;
//   • помилка мутації → <p className="error">…</p>.
export function BookDetails({ id }: { id: number }) {
  const {
    data: book,
    isPending,
    isError,
    error,
  } = useQuery(bookQueries.detail(id))

  if (isPending) return <p className="hint">Завантаження…</p>
  if (isError) return <p className="error">{getErrorMessage(error)}</p>

  const status = book.borrowedByMe
    ? 'видана вам'
    : book.available
      ? 'доступна'
      : 'видана'

  return (
    <>
      <h3 className="text-lg font-semibold">{book.title}</h3>
      <p>
        {book.author}, {book.year}
      </p>
      <p>Статус: {status}</p>
    </>
  )
}
