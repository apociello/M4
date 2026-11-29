import BookForm from './components/BookForm.jsx';
import BookList from './components/BookList.jsx';
import './styles/App.css';

function App() {
  return (
    <main className="app">
      <h1>📚 Bookshelf</h1>
      <section aria-labelledby="add-title">
        <h2 id="add-title">Add a book</h2>
        <BookForm />
      </section>
      <section aria-labelledby="shelf-title">
        <h2 id="shelf-title">My books</h2>
        <BookList />
      </section>
    </main>
  );
}

export default App;
