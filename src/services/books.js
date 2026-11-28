import { booksSchema } from '../schemas/book.js';

const API_URL = import.meta.env.VITE_API_URL;

async function request(path) {
  let response;
  try {
    response = await fetch(`${API_URL}${path}`);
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

export async function getBooks() {
  const data = await request('/books');

  // Never trust the API: check the shape before the UI uses it
  const result = booksSchema.safeParse(data);
  if (!result.success) {
    throw new Error('The server sent the books in an unexpected format.');
  }
  return result.data;
}
