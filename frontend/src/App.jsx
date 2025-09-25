import React, { useEffect, useState } from "react";
import { api } from "./api";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

export default function App() {
  const [todos, setTodos] = useState([]);
  useEffect(() => {
    fetchTodos();
  }, []);
  async function fetchTodos() {
    const r = await api.get("/todos");
    setTodos(r.data);
  }
  async function addTodo(title) {
    const r = await api.post("/todos", { title });
    setTodos((s) => [r.data, ...s]);
  }
  async function toggle(id, completed) {
    const r = await api.patch(`/todos/${id}`, { completed: !completed });
    setTodos((s) => s.map((t) => (t._id === id ? r.data : t)));
  }
  async function remove(id) {
    await api.delete(`/todos/${id}`);
    setTodos((s) => s.filter((t) => t._id !== id));
  }
  async function edit(id, title) {
    const r = await api.patch(`/todos/${id}`, { title });
    setTodos((s) => s.map((t) => (t._id === id ? r.data : t)));
  }
  return (
    <div style={{ maxWidth: 700, margin: "2rem auto" }}>
      <h1>MERN Todo</h1>
      <TodoForm onAdd={addTodo} />
      <TodoList
        todos={todos}
        onToggle={toggle}
        onDelete={remove}
        onEdit={edit}
      />
    </div>
  );
}
