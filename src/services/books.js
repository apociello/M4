import { bookSchema, booksSchema } from '../schemas/book.js';

const API_URL = import.meta.env.VITE_API_URL;

async function request(path, options) {
  let response;
  try {
    response = await fetch(`${API_URL}${path}`, options);
  } catch {
    // fetch only rejects when there is no connection at all
    throw new Error('Could not connect to the server. Is the API running?');
  }

  // A 404 or 500 does not reject: it has to be checked by hand
  if (!response.ok) {
    throw new Error(`The server answered with an error (${response.status}).`);
  }
  return response.json();
}

// Never trust the API: check the shape before the UI uses it
function validate(schema, data) {
  const result = schema.safeParse(data);
  if (!result.success) {
    throw new Error('The server sent the books in an unexpected format.');
  }
  return result.data;
}

// status: 'all' or one of STATUSES (json-server filters with ?status=…)
export async function getBooks(status) {
  const path = status === 'all' ? '/books' : `/books?status=${status}`;
  const data = await request(path);
  return validate(booksSchema, data);
}

export async function createBook(book) {
  const data = await request('/books', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(book),
  });
  return validate(bookSchema, data);
}

export async function updateBookStatus({ id, status }) {
  const data = await request(`/books/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status }),
  });
  return validate(bookSchema, data);
}

export async function deleteBook(id) {
  // json-server answers with the deleted book
  const data = await request(`/books/${id}`, { method: 'DELETE' });
  return validate(bookSchema, data);
}
