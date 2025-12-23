import React,{useState} from 'react';
import {usebooks} from '../context/BookContext';
import {useNavigate} from 'react-router-dom';

const AddBook=()=>{
const [title,settitle]=useState('');
const [author,setauthor]=useState('');
const {addbook}=usebooks();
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