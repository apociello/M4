import { useState } from 'react';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { getBooks } from '../services/books.js';
import BookCard from './BookCard.jsx';
import StatusFilter from './StatusFilter.jsx';
import '../styles/BookList.css';

function BookList() {
  const [filter, setFilter] = useState('all');

  const {
    data: books,
    isPending,
    isError,
    error,
    isFetching,
  } = useQuery({
    queryKey: ['books', filter],
    queryFn: () => getBooks(filter),
    placeholderData: keepPreviousData,
  });

  let content;
  if (isPending) {
    content = <p role="status">Loading your books…</p>;
  } else if (isError) {
    content = <p role="alert" className="error">{error.message}</p>;
  } else if (books.length === 0) {
    content = (
      <p>
        {filter === 'all'
          ? 'Your shelf is empty. Add your first book!'
          : 'No books with this status.'}
      </p>
    );
  } else {
    content = (
      <ul className="book-list">
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </ul>
    );
  }

  return (
    <>
      <StatusFilter value={filter} onChange={setFilter} />
      {/* isFetching: there is data on screen, but a newer version is on its way */}
      {isFetching && !isPending && <p className="updating">Updating…</p>}
      {content}
    </>
  );
}

export default BookList;
