import React, { useState } from 'react';

function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(todo.title);

  const save = () => {
    if (!value.trim()) return;
    onEdit(todo._id, value.trim());
    setEditing(false);
  };

  return (
    <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '.5rem 0', borderBottom: '1px solid #eee' }}>
      <input type="checkbox" checked={todo.completed} onChange={() => onToggle(todo._id, todo.completed)} />
      {editing ? (
        <>
          <input value={value} onChange={e => setValue(e.target.value)} />
          <button onClick={save}>Save</button>
          <button onClick={() => { setEditing(false); setValue(todo.title); }}>Cancel</button>
        </>
      ) : (
        <>
          <span style={{ textDecoration: todo.completed ? 'line-through' : 'none', flex: 1 }}>{todo.title}</span>
          <button onClick={() => setEditing(true)}>Edit</button>
          <button onClick={() => onDelete(todo._id)}>Delete</button>
        </>
      )}
    </li>
  );
}

export default function TodoList({ todos, onToggle, onDelete, onEdit }){
  if (!todos.length) return <p>No todos yet.</p>;
  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {todos.map(t => <TodoItem key={t._id} todo={t} onToggle={onToggle} onDelete={onDelete} onEdit={onEdit} />)}
    </ul>
  );
}
