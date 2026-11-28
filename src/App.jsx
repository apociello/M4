import BookList from './components/BookList.jsx';

function App() {
  return (
    <main className="app">
      <h1>📚 Bookshelf</h1>
      <section aria-labelledby="shelf-title">
        <h2 id="shelf-title">My books</h2>
        <BookList />
      </section>
    </main>
  );
}

export default App;
