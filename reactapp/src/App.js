import React from 'react';
import {Routes,Route,Link} from 'react-router-dom';
import BookList from './components/BookList';
import AddBook from './components/AddBook';
import BookDetails from './components/BookDetails';
import UpdateAvailability from './components/UpdateAvailability';

const App=()=>{
  return(
    <div>
      {/* Tests rely on these texts */}
      <Link to="/">Book List</Link>
      <Link to="/add">Add Book</Link>

      <Routes>
        <Route path="/" element={<BookList/>}/>
        <Route path="/add" element={<AddBook/>}/>
        <Route path="/book/:id" element={<BookDetails/>}/>
        <Route path="/update/:id" element={<UpdateAvailability/>}/>
      </Routes>
    </div>
  );
};

export default App;
