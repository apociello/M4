import { z } from 'zod';

export const STATUSES = ['pending', 'reading', 'read'];

export const STATUS_LABELS = {
  pending: 'Pending',
  reading: 'Reading',
  read: 'Read',
};

// Shape of a book as the API returns it
export const bookSchema = z.object({
  id: z.string(),
  title: z.string(),
  author: z.string(),
  isbn: z.string(),
  status: z.enum(STATUSES),
});

export const booksSchema = z.array(bookSchema);
