// ISBN-13: digits weighted 1, 3, 1, 3… The total must be a multiple of 10
function isValidIsbn13(isbn) {
  const total = [...isbn].reduce(
    (sum, digit, i) => sum + Number(digit) * (i % 2 === 0 ? 1 : 3),
    0,
  );
  return total % 10 === 0;
}

// ISBN-10: digits weighted 10, 9, 8… 1 ('X' counts as 10). The total must be a multiple of 11
function isValidIsbn10(isbn) {
  const total = [...isbn].reduce(
    (sum, char, i) => sum + (char === 'X' ? 10 : Number(char)) * (10 - i),
    0,
  );
  return total % 11 === 0;
}

export function isValidIsbn(isbn) {
  if (isbn.length === 13) return isValidIsbn13(isbn);
  if (isbn.length === 10) return isValidIsbn10(isbn);
  return false;
}
