import React,{useState,useEffect} from 'react';
import {useParams,useNavigate} from 'react-router-dom';
import {usebooks} from '../context/BookContext';

const UpdateAvailability=()=>{
  const {id}=useParams();
  const {books,updateavailability}=usebooks();
  const nav=useNavigate();

  const book=books.find(b=>String(b.id)===id);

  const [status,setstatus]=useState('Available');

  useEffect(()=>{
    if(book){
      setstatus(book.availability);
    }
  },[book]);

  if(!book){
    return null;
  }

  const update=()=>{
    updateavailability(book.id,status);
    nav(`/book/${book.id}`);
  };

  return(
    <div>
      <h2>{book.title}</h2>

      <select value={status} onChange={e=>setstatus(e.target.value)}>
        <option>Available</option>
        <option>Checked Out</option>
      </select>

      <button onClick={update}>Update Availability</button>
    </div>
  );
};

export default UpdateAvailability;
