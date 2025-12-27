import React, { useContext } from 'react';
import { LibraryContext } from '../context/LibraryContext';

const FineDashboard = () => {
  const { state } = useContext(LibraryContext);

  return (
    <div>
      <h2>Fine Dashboard</h2>
      {state.fines.length === 0 && <p>No fines</p>}
      <ul>
        {state.fines.map((fine, i) => (
          <li key={i}>
            Member: {fine.memberId} – Amount: ₹{fine.amount}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FineDashboard;

