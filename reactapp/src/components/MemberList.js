import React, { useContext, useState } from 'react';
import { LibraryContext } from '../context/LibraryContext';

const MemberList = () => {
  const { state, dispatch } = useContext(LibraryContext);
  const [name, setName] = useState('');

  const addMember = e => {
    e.preventDefault();
    dispatch({
      type: 'ADD_MEMBER',
      payload: { id: Date.now().toString(), name }
    });
    setName('');
  };

  return (
    <div>
      <h2>Members</h2>

      <form onSubmit={addMember}>
        <input
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Member Name"
          required
        />
        <button>Add Member</button>
      </form>

      <ul>
        {state.members.map(member => (
          <li key={member.id}>{member.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default MemberList;

