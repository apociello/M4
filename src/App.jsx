import { useState } from 'react';
import AddBookDialog from './components/AddBookDialog.jsx';
import BookList from './components/BookList.jsx';
import StatusFilter from './components/StatusFilter.jsx';
import './styles/App.css';

function App() {
  // Lives here so the filter can sit in the same row as "Add book"
  const [filter, setFilter] = useState('all');

  return (
    <main className="app">
      <header className="app-header">
        <h1>My books</h1>
        <div className="app-actions">
          <StatusFilter value={filter} onChange={setFilter} />
          <AddBookDialog />
        </div>
      </header>

      <BookList filter={filter} />
    </main>
  );
}

export default App;
