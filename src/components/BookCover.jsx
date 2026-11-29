import { useState } from 'react';
import { BookOpen } from 'lucide-react';

// Open Library serves covers by ISBN. With default=false it answers 404 when
// there is no cover, so the <img> fails and we can show a placeholder instead
const COVERS_URL = 'https://covers.openlibrary.org/b/isbn';

function BookCover({ isbn }) {
  const [hasFailed, setHasFailed] = useState(false);

  if (hasFailed) {
    return (
      <div className="book-cover book-cover-empty" aria-hidden="true">
        <BookOpen size={24} />
      </div>
    );
  }

  return (
    <img
      className="book-cover"
      src={`${COVERS_URL}/${isbn}-M.jpg?default=false`}
      // Decorative: the title is already in the heading next to it
      alt=""
      loading="lazy"
      onError={() => setHasFailed(true)}
    />
  );
}

export default BookCover;
