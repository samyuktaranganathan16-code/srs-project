import React, { useContext, useState } from 'react';
import { LibraryContext } from '../context/LibraryContext';

const Booklist = () => {
  const { state, dispatch } = useContext(LibraryContext);
  const [search, setSearch] = useState('');

  return (
    <div>
      <h2>Book List</h2>

      <input
        type="text"
        placeholder="Search by title"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <ul>
        {state.books
          .filter(book =>
            book.title.toLowerCase().includes(search.toLowerCase())
          )
          .map(book => (
            <li key={book.id}>
              {book.title} ({book.category}) -{' '}
              {book.available ? 'Available' : 'Issued'}

              {state.user.role === 'librarian' && (
                <button
                  onClick={() =>
                    dispatch({ type: 'REMOVE_BOOK', payload: book.id })
                  }
                >
                  Remove
                </button>
              )}
            </li>
          ))}
      </ul>
    </div>
  );
};

export default Booklist;

