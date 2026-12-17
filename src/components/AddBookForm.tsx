import { useForm } from 'react-hook-form'
import type { NewBookDto } from '../api/types'

// Завдання 3 (після лекції про мутації). Додавання книги через useAddBook():
//   • під час збереження кнопка вимкнена з текстом «Збереження…»;
//   • після успіху форма очищується (reset) — каталог оновлюється сам (інвалідація);
//   • помилка (напр., 403 для читача) → <p className="error">{getErrorMessage(…)}</p>.
export function AddBookForm() {
  const { register, handleSubmit } = useForm<NewBookDto>()

  function onSubmit(book: NewBookDto) {
    console.log('TODO: зберегти книгу', book)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-2">
      <input {...register('title', { required: true })} placeholder="Назва" />
      <input {...register('author', { required: true })} placeholder="Автор" />
      <input type="number" placeholder="Рік"
             {...register('year', { required: true, valueAsNumber: true })} />
      <button className="btn">Додати книгу</button>
    </form>
  )
}
