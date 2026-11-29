import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Trash2 } from 'lucide-react';
import { STATUSES, STATUS_LABELS } from '../schemas/book.js';
import { deleteBook, updateBookStatus } from '../services/books.js';
import BookCover from './BookCover.jsx';
import '../styles/BookCard.css';

function BookCard({ book, onDeleted }) {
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
    onSuccess: () => {
      onDeleted(book);
      return queryClient.invalidateQueries({ queryKey: ['books'] });
    },
  });

  function handleDelete() {
    if (window.confirm(`Delete "${book.title}" from your shelf?`)) {
      deleteMutation.mutate(book.id);
    }
  }

  return (
    <li className="book-card">
      <BookCover isbn={book.isbn} />
      <div className="book-info">
        {/* title: the full text on hover, since long ones are cut with "…" */}
        <h3 title={book.title}>{book.title}</h3>
        <p className="book-author" title={book.author}>
          {book.author}
        </p>
        <p className="book-isbn">ISBN {book.isbn}</p>

        <div className="book-actions">
          <div className="book-status">
            {/* Decorative: the select already says the status in words */}
            <span className="status-dot" data-status={status} aria-hidden="true" />
            <div className="select-wrap">
              {/* No visible label: the select already shows the status */}
              <select
                aria-label={`Status of ${book.title}`}
                value={status}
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
          </div>

          <button
            type="button"
            className="delete-button"
            onClick={handleDelete}
            disabled={deleteMutation.isPending}
            aria-label={`Delete ${book.title}`}
            title="Delete"
          >
            {/* Lucide icons are aria-hidden: the button name comes from aria-label */}
            <Trash2 size={18} />
          </button>
        </div>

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
      </div>
    </li>
  );
}

export default BookCard;
