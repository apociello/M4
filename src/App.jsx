import { useEffect, useState } from 'react';
import AddBookDialog from './components/AddBookDialog.jsx';
import BookList from './components/BookList.jsx';
import StatusFilter from './components/StatusFilter.jsx';
import './styles/App.css';

const TOAST_DURATION_MS = 4000;

function App() {
  // Lives here so the filter can sit in the same row as "Add book"
  const [filter, setFilter] = useState('all');
  // An object (new every time), so the same message twice in a row restarts the timer
  const [toast, setToast] = useState(null);

  function showToast(text) {
    setToast({ text });
  }

  // Hide the message after a few seconds
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), TOAST_DURATION_MS);
    // Cleanup: if another message comes first, cancel the old timer
    return () => clearTimeout(timer);
  }, [toast]);

  return (
    <main className="app">
      <header className="app-header">
        <h1>My books</h1>
        <div className="app-actions">
          <StatusFilter value={filter} onChange={setFilter} />
          <AddBookDialog
            onAdded={(book) => showToast(`"${book.title}" added to your shelf.`)}
          />
        </div>
      </header>

      <BookList
        filter={filter}
        onDeleted={(book) => showToast(`"${book.title}" removed from your shelf.`)}
      />

      {/* Always rendered, so screen readers announce the message as soon as it appears */}
      <div role="status" className="toast-region">
        {toast && <p className="toast">{toast.text}</p>}
      </div>
    </main>
  );
}

export default App;
