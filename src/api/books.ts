import { api } from "./http";
import type { BookDto, NewBookDto } from "./types";

const todo = (what: string): never => {
  throw new Error(`TODO: ${what}`);
};

export async function fetchBooks(search = ""): Promise<BookDto[]> {
  const res = await api.get<BookDto[]>("/books", { params: { q: search } });
  return res.data;
}

// GET '/books/:id'
export async function fetchBook(id: number): Promise<BookDto> {
  const res = await api.get<BookDto>(`/books/${id}`);
  return res.data;
}

// ---------- Завдання 3 (після лекції про мутації) ----------

// POST '/books/:id/borrow' → BookDto
export async function borrowBook(id: number): Promise<BookDto> {
  return todo(`borrowBook(${id})`);
}

// POST '/books/:id/return' → BookDto
export async function returnBook(id: number): Promise<BookDto> {
  return todo(`returnBook(${id})`);
}

// POST '/books' { title, author, year } → BookDto
export async function createBook(book: NewBookDto): Promise<BookDto> {
  return todo(`createBook('${book.title}')`);
}
