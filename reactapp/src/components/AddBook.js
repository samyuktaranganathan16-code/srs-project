import React,{useState} from 'react';
import {useBooks} from '../context/BookContext';
import {useNavigate} from 'react-router-dom';

const AddBook=()=>{
const [title,settitle]=useState('');
const [author,setauthor]=useState('');
const {addbook}=useBooks();
const nav=useNavigate();

const submit=()=>{
addbook({title,author});
nav('/');
};

return(
<div>
<input
placeholder="Book Title"
value={title}
onChange={e=>settitle(e.target.value)}
/>
<input
placeholder="Author"
value={author}
onChange={e=>setauthor(e.target.value)}
/>
<button onClick={submit}>Submit</button>
</div>
);
};

export default AddBook;