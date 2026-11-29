import { useMutation, useQueryClient } from '@tanstack/react-query';
import { STATUSES, STATUS_LABELS } from '../schemas/book.js';
import { updateBookStatus } from '../services/books.js';

function BookCard({ book }) {
  const queryClient = useQueryClient();
  const statusMutation = useMutation({
    mutationFn: updateBookStatus,
    // Returning the promise keeps the mutation pending until the list is fetched again
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['books'] }),
  });

  // While saving, show the status the user picked instead of the old one
  const status = statusMutation.isPending
    ? statusMutation.variables.status
    : book.status;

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

      {statusMutation.isError && (
        <p role="alert" className="error">
          {statusMutation.error.message}
        </p>
      )}
    </li>
  );
}

export default BookCard;
