import React, { createContext, useReducer } from 'react';
import libraryReducer from './libraryReducer';

const initialState = {
  user: { role: 'librarian' },
  books: [
    {
      id: 1,
      title: 'React Basics',
      author: 'Dan Abramov',
      category: 'Programming',
      isbn: '111',
      available: true
    }
  ],
  members: [],
  issuedBooks: [],
  fines: []
};

export const LibraryContext = createContext();

export const LibraryProvider = ({ children }) => {
  const [state, dispatch] = useReducer(libraryReducer, initialState);

  return (
    <LibraryContext.Provider value={{ state, dispatch }}>
      {children}
    </LibraryContext.Provider>
  );
};

