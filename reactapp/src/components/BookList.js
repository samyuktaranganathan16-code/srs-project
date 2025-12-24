import React from 'react';
import {useBooks} from '../context/BookContext';
import {Link} from 'react-router-dom';

const BookList=()=>{
  const {books}=useBooks();

  return(
    <div>
      {books.map(b=>(
        <div key={b.id}>
          {/* Tests click book title */}
          <Link to={`/book/${b.id}`}>{b.title}</Link>
        </div>
      ))}
    </div>
  );
};

export default BookList;
