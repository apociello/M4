// Error message under a field, announced by screen readers as soon as it appears
function FieldError({ id, error }) {
  if (!error) return null;

  return (
    <p id={id} role="alert" className="error">
      {error.message}
    </p>
  );
}

export default FieldError;
