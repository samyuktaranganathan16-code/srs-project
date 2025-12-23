import React from "react";

const Navbar = ({ setPage }) => {
  return (
    <div>
      <button onClick={() => setPage("list")}>Book List</button>
      <button onClick={() => setPage("add")}>Add Book</button>
    </div>
  );
};

export default Navbar;
