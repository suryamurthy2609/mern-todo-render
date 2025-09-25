import React, { useState } from 'react';

export default function TodoForm({ onAdd }){
  const [title, setTitle] = useState('');
  const submit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd(title.trim());
    setTitle('');
  };
  return (
    <form onSubmit={submit} style={{ marginBottom: '1rem' }}>
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="New todo" style={{ padding: '.5rem', width: '70%' }} />
      <button style={{ padding: '.5rem', marginLeft: '.5rem' }}>Add</button>
    </form>
  );
}
