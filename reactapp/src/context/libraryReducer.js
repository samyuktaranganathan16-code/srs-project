const libraryReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_BOOK':
      return {
        ...state,
        books: [...state.books, action.payload]
      };

    case 'REMOVE_BOOK':
      return {
        ...state,
        books: state.books.filter(b => b.id !== action.payload)
      };

    case 'ADD_MEMBER':
      return {
        ...state,
        members: [...state.members, action.payload]
      };

    case 'ISSUE_BOOK':
      return {
        ...state,
        books: state.books.map(book =>
          book.id === action.payload.bookId
            ? { ...book, available: false }
            : book
        ),
        issuedBooks: [...state.issuedBooks, action.payload]
      };

    case 'RETURN_BOOK':
      return {
        ...state,
        books: state.books.map(book =>
          book.id === action.payload
            ? { ...book, available: true }
            : book
        ),
        issuedBooks: state.issuedBooks.filter(
          issue => issue.bookId !== action.payload
        )
      };

    case 'ADD_FINE':
      return {
        ...state,
        fines: [...state.fines, action.payload]
      };

    default:
      return state;
  }
};

export default libraryReducer;

