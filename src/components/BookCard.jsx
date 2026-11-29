import { useMutation, useQueryClient } from '@tanstack/react-query';
import { STATUSES, STATUS_LABELS } from '../schemas/book.js';
import { deleteBook, updateBookStatus } from '../services/books.js';

function BookCard({ book }) {
  const queryClient = useQueryClient();
  const statusMutation = useMutation({
    mutationFn: updateBookStatus,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['books'] }),
  });

  // While saving, show the status the user picked instead of the old one
  const status = statusMutation.isPending
    ? statusMutation.variables.status
    : book.status;

  const deleteMutation = useMutation({
    mutationFn: deleteBook,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['books'] }),
  });

  function handleDelete() {
    if (window.confirm(`Delete "${book.title}" from your shelf?`)) {
      deleteMutation.mutate(book.id);
    }
  }

  const selectId = `status-${book.id}`;

  return (
    <li className="book-card">
      <h3>{book.title}</h3>
      <p className="book-author">{book.author}</p>

      <div className="book-status">
        <label htmlFor={selectId}>Status</label>
        <select
          id={selectId}
          className={`status-${status}`}
          value={status}
          disabled={statusMutation.isPending}
          onChange={(event) =>
            statusMutation.mutate({ id: book.id, status: event.target.value })
          }
        >
          {STATUSES.map((option) => (
            <option key={option} value={option}>
              {STATUS_LABELS[option]}
            </option>
          ))}
        </select>
      </div>

      <button
        type="button"
        className="delete-button"
        onClick={handleDelete}
        disabled={deleteMutation.isPending}
        aria-label={`Delete ${book.title}`}
      >
        {deleteMutation.isPending ? 'Deleting…' : 'Delete'}
      </button>

      {statusMutation.isError && (
        <p role="alert" className="error">
          {statusMutation.error.message}
        </p>
      )}
      {deleteMutation.isError && (
        <p role="alert" className="error">
          {deleteMutation.error.message}
        </p>
      )}
    </li>
  );
}

export default BookCard;
