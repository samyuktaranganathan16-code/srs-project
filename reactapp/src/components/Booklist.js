import React, { useContext, useState } from 'react';
import { LibraryContext } from '../context/LibraryContext';

const Booklist = () => {
  const { state, dispatch } = useContext(LibraryContext);

  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [category, setCategory] = useState('');
  const [search, setSearch] = useState('');

  const addBook = e => {
    e.preventDefault();

    if (!title || !author || !category) return;

    dispatch({
      type: 'ADD_BOOK',
      payload: {
        id: Date.now(),
        title,
        author,
        category,
        available: true
      }
    });

    setTitle('');
    setAuthor('');
    setCategory('');
  };

  return (
    <div>
      <h2>Book Catalogue</h2>

      {/* Search */}
      <input
        placeholder="Search by title"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      {/* Add Book (Librarian only) */}
      {state.user.role === 'librarian' && (
        <form onSubmit={addBook}>
          <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
          <input placeholder="Author" value={author} onChange={e => setAuthor(e.target.value)} />
          <input placeholder="Category" value={category} onChange={e => setCategory(e.target.value)} />
          <button type="submit">Add Book</button>
        </form>
      )}

      <ul>
        {state.books
          .filter(b => b.title.toLowerCase().includes(search.toLowerCase()))
          .map(book => (
            <li key={book.id}>
              {book.title} - {book.author} ({book.category}) — {book.available ? 'Available' : 'Issued'}
            </li>
          ))}
      </ul>
    </div>
  );
};

export default Booklist;

