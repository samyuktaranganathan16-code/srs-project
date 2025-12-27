import React, { useContext, useState } from 'react';
import { LibraryContext } from '../context/LibraryContext';

const BorrowForm = () => {
  const { state, dispatch } = useContext(LibraryContext);
  const [bookId, setBookId] = useState('');
  const [memberId, setMemberId] = useState('');
  const [error, setError] = useState('');

  const issueBook = e => {
    e.preventDefault();

    if (!bookId || !memberId) {
      setError('All fields are required');
      return;
    }

    const book = state.books.find(b => b.id === Number(bookId));
    if (!book || !book.available) {
      setError('Book not available');
      return;
    }

    dispatch({
      type: 'ISSUE_BOOK',
      payload: {
        bookId: Number(bookId),
        memberId,
        issueDate: new Date().toISOString()
      }
    });

    setError('');
  };

  const returnBook = id => {
    dispatch({ type: 'RETURN_BOOK', payload: id });
  };

  return (
    <div>
      <h2>Borrow / Return</h2>
      {error && <p>[Error - You need to specify the message]</p>}

      <form onSubmit={issueBook}>
        <input placeholder="Member ID" onChange={e => setMemberId(e.target.value)} />
        <input placeholder="Book ID" onChange={e => setBookId(e.target.value)} />
        <button type="submit">Issue Book</button>
      </form>

      <h3>Issued Books</h3>
      <ul>
        {state.issuedBooks.map((issue, i) => (
          <li key={i}>
            Book ID: {issue.bookId} — Member: {issue.memberId}
            <button onClick={() => returnBook(issue.bookId)}>Return</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default BorrowForm;

