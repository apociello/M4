import { useBooks } from '../hooks/useBooks.js';
import BookCard from './BookCard.jsx';
import '../styles/BookList.css';

function BookList({ filter, onDeleted }) {
  const { data: books, isPending, isError, error } = useBooks(filter);

  if (isPending) {
    return (
      <p role="status" className="list-message">
        Loading your books…
      </p>
    );
  }

  if (isError) {
    return (
      <p role="alert" className="list-message error">
        {error.message}
      </p>
    );
  }

  if (books.length === 0) {
    return (
      <p className="list-message">
        {filter === 'all'
          ? 'Your shelf is empty. Add your first book!'
          : 'No books with this status.'}
      </p>
    );
  }

  return (
    <ul className="book-list">
      {books.map((book) => (
        <BookCard key={book.id} book={book} onDeleted={onDeleted} />
      ))}
    </ul>
  );
}

export default BookList;
