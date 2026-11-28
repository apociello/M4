import { useQuery } from '@tanstack/react-query';
import { getBooks } from '../services/books.js';
import BookCard from './BookCard.jsx';
import '../styles/BookList.css';

function BookList() {
  const { data: books, isPending, isError, error } = useQuery({
    queryKey: ['books'],
    queryFn: getBooks,
  });

  if (isPending) return <p role="status">Loading your books…</p>;
  if (isError) return <p role="alert" className="error">{error.message}</p>;
  if (books.length === 0) return <p>Your shelf is empty. Add your first book!</p>;

  return (
    <ul className="book-list">
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </ul>
  );
}

export default BookList;
