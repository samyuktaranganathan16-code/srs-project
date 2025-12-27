import React, { useContext } from 'react';
import { LibraryContext } from '../context/LibraryContext';

const LibraryDashboard = () => {
  const { state } = useContext(LibraryContext);

  return (
    <div>
      <h1>Library Dashboard</h1>
      <p>Total Books: {state.books.length}</p>
      <p>Issued Books: {state.issuedBooks.length}</p>
      <p>Total Members: {state.members.length}</p>
    </div>
  );
};

export default LibraryDashboard;

