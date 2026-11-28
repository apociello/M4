import { STATUS_LABELS } from '../schemas/book.js';

function BookCard({ book }) {
  return (
    <li className="book-card">
      <h3>{book.title}</h3>
      <p className="book-author">{book.author}</p>
      <span className={`book-status status-${book.status}`}>
        {STATUS_LABELS[book.status]}
      </span>
    </li>
  );
}

export default BookCard;
