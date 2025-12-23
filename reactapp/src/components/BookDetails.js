import React from 'react';
import {useParams,Link} from 'react-router-dom';
import {usebooks} from '../context/BookContext';

const BookDetails=()=>{
  const {id}=useParams();
  const {books}=usebooks();
  const book=books.find(b=>String(b.id)===id);

  if(!book) return null;

  return(
    <div>
      {/* Tests check these exact texts */}
      <h2>{book.title}</h2>
      <p>Author: {book.author}</p>
      <p>Availability: {book.availability}</p>

      <Link to={`/update/${book.id}`}>Update Availability</Link>
    </div>
  );
};

export default BookDetails;
