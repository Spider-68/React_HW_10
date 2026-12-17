import { isAxiosError } from 'axios'
import type { ErrorDto } from './types'

// Завдання 1.2. Текст помилки для інтерфейсу
export function getErrorMessage(error: unknown): string {
  if (isAxiosError<ErrorDto>(error)) {
    return error.response?.data?.message ?? error.message
  }
  if (error instanceof Error) return error.message
  return 'Невідома помилка'
}
