import React from 'react';

const Bookdetails = ({ book }) => {
  if (!book) return <p>Select a book</p>;

  return (
    <div>
      <h3>{book.title}</h3>
      <p>Author: {book.author}</p>
      <p>Category: {book.category}</p>
      <p>ISBN: {book.isbn}</p>
      <p>Status: {book.available ? 'Available' : 'Issued'}</p>
    </div>
  );
};

export default Bookdetails;

