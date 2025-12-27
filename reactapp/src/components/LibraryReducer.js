const libraryReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_BOOK':
      return { ...state, books: [...state.books, action.payload] };

    case 'ADD_MEMBER':
      return { ...state, members: [...state.members, action.payload] };

    case 'ISSUE_BOOK':
      return {
        ...state,
        books: state.books.map(b =>
          b.id === action.payload.bookId ? { ...b, available: false } : b
        ),
        issuedBooks: [...state.issuedBooks, action.payload]
      };

    case 'RETURN_BOOK': {
      const issued = state.issuedBooks.find(i => i.bookId === action.payload);
      const daysLate =
        issued &&
        Math.floor(
          (new Date() - new Date(issued.issueDate)) / (1000 * 60 * 60 * 24)
        ) - 7;

      return {
        ...state,
        books: state.books.map(b =>
          b.id === action.payload ? { ...b, available: true } : b
        ),
        issuedBooks: state.issuedBooks.filter(i => i.bookId !== action.payload),
        fines:
          daysLate > 0
            ? [...state.fines, { memberId: issued.memberId, amount: daysLate * 5 }]
            : state.fines
      };
    }

    default:
      return state;
  }
};

export default libraryReducer;

