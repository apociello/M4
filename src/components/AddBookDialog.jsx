import { useRef, useState } from 'react';
import { Plus } from 'lucide-react';
import BookForm from './BookForm.jsx';
import '../styles/AddBookDialog.css';

function AddBookDialog({ onAdded }) {
  const dialogRef = useRef(null);
  // A new key remounts the form, so it opens empty every time
  const [formKey, setFormKey] = useState(0);

  function open() {
    // showModal: focus moves inside, Esc closes and the page behind is inert
    dialogRef.current.showModal();
  }

  function close() {
    dialogRef.current.close();
  }

  function handleAdded(book) {
    close();
    onAdded(book);
  }

  // A click on the dialog element itself (not its content) is a click on the backdrop
  function handleClick(event) {
    if (event.target === dialogRef.current) close();
  }

  return (
    <>
      <button type="button" className="button-primary" onClick={open}>
        <Plus size={18} />
        Add book
      </button>

      <dialog
        ref={dialogRef}
        className="add-dialog"
        aria-labelledby="add-title"
        onClose={() => setFormKey((key) => key + 1)}
        onClick={handleClick}
      >
        <div className="dialog-content">
          <h2 id="add-title">Add a book</h2>
          <BookForm key={formKey} onAdded={handleAdded} onCancel={close} />
        </div>
      </dialog>
    </>
  );
}

export default AddBookDialog;
