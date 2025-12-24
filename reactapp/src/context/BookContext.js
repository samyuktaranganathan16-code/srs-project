import React,{createContext,useContext,useState} from 'react';

const BookContext=createContext();

export const BookProvider=({children})=>{
  const [books,setbooks]=useState([]);

  const addbook=(book)=>{
    setbooks([...books,{
      ...book,
      id:Date.now(),
      availability:'Available'
    }]);
  };

  const updateavailability=(id,status)=>{
    setbooks(books.map(b=>
      b.id===id?{...b,availability:status}:b
    ));
  };

  return(
    <BookContext.Provider value={{books,addbook,updateavailability}}>
      {children}
    </BookContext.Provider>
  );
};

export const useBooks=()=>useContext(BookContext);
