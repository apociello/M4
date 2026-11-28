import { z } from 'zod';
import { isValidIsbn } from '../utils/isbn.js';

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

// Rules for the "Add a book" form
export const bookFormSchema = z.object({
  title: z.string().trim().min(1, 'The title is required'),
  author: z.string().trim().min(1, 'The author is required'),
  isbn: z
    .string()
    .trim()
    .min(1, 'The ISBN is required')
    // Users often type hyphens or spaces: keep only digits and the X
    .transform((value) => value.replace(/[-\s]/g, '').toUpperCase())
    .refine((value) => /^(\d{9}[\dX]|\d{13})$/.test(value), {
      error: 'An ISBN has 10 or 13 digits',
      abort: true, // no point checking the digit if the format is wrong
    })
    .refine(isValidIsbn, 'This ISBN is not valid. Check for typos'),
  status: z.enum(STATUSES, { error: 'Choose a status' }),
});
