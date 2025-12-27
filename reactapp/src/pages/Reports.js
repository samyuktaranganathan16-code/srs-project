import React, { useContext } from 'react';
import { LibraryContext } from '../context/LibraryContext';

export default function Reports() {
  const { state } = useContext(LibraryContext);

  return (
    <div>
      <h2>Reports</h2>
      <p>Total Books: {state.books.length}</p>
      <p>Issued Books: {state.issuedBooks.length}</p>
      <p>Total Fines Collected: ₹{state.fines.reduce((s, f) => s + f.amount, 0)}</p>
    </div>
  );
}

