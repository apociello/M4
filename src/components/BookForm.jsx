import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { bookFormSchema, STATUSES, STATUS_LABELS } from '../schemas/book.js';
import { createBook } from '../services/books.js';
import FieldError from './FieldError.jsx';
import '../styles/BookForm.css';

const DEFAULT_VALUES = { title: '', author: '', isbn: '', status: 'pending' };

function BookForm({ onAdded, onCancel }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(bookFormSchema),
    defaultValues: DEFAULT_VALUES,
  });

  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: createBook,
    onSuccess: (book) => {
      // The cached list is now outdated: mark it stale so it is fetched again
      queryClient.invalidateQueries({ queryKey: ['books'] });
      reset();
      onAdded(book);
    },
  });

  function onSubmit(book) {
    mutation.mutate(book);
  }

  return (
    <form
      className="book-form"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      autoComplete="off"
    >
      <div className="field">
        <label htmlFor="title">Title</label>
        <input
          id="title"
          {...register('title')}
          aria-invalid={!!errors.title}
          aria-describedby={errors.title ? 'title-error' : undefined}
        />
        <FieldError id="title-error" error={errors.title} />
      </div>

      <div className="field">
        <label htmlFor="author">Author</label>
        <input
          id="author"
          {...register('author')}
          aria-invalid={!!errors.author}
          aria-describedby={errors.author ? 'author-error' : undefined}
        />
        <FieldError id="author-error" error={errors.author} />
      </div>

      <div className="field">
        {/* The format hint is part of the label, so screen readers read it too */}
        <label htmlFor="isbn">
          ISBN <span className="label-hint">(10 or 13 digits)</span>
        </label>
        <input
          id="isbn"
          inputMode="numeric"
          placeholder="978-0-451-52493-5"
          {...register('isbn')}
          aria-invalid={!!errors.isbn}
          aria-describedby={errors.isbn ? 'isbn-error' : undefined}
        />
        <FieldError id="isbn-error" error={errors.isbn} />
      </div>

      <div className="field">
        <label htmlFor="status">Status</label>
        <div className="select-wrap">
          <select
            id="status"
            {...register('status')}
            aria-invalid={!!errors.status}
            aria-describedby={errors.status ? 'status-error' : undefined}
          >
            {STATUSES.map((status) => (
              <option key={status} value={status}>
                {STATUS_LABELS[status]}
              </option>
            ))}
          </select>
        </div>
        <FieldError id="status-error" error={errors.status} />
      </div>

      {mutation.isError && (
        <p role="alert" className="error form-error">
          {mutation.error.message}
        </p>
      )}

      <div className="form-footer">
        <button type="button" className="button-secondary" onClick={onCancel}>
          Cancel
        </button>
        <button
          type="submit"
          className="button-primary"
          disabled={mutation.isPending}
        >
          {mutation.isPending ? 'Adding…' : 'Add book'}
        </button>
      </div>
    </form>
  );
}

export default BookForm;
