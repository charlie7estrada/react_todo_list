import React, { useState } from "react";
import './App.css';

export default function App() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");

  const handleInputChange = (e) => {
  setNewTodo(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = newTodo.trim();
    if (!text) return;

    const todo = { id: Date.now(), text, completed: false };

    setTodos(prev => [...prev, todo]);

    setNewTodo("");
  };

  const toggleTodo = (id) => {
    setTodos(prev =>
      prev.map(t => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  return (
  <div className="app">
      <h1>My Todo List</h1>

      {/* form section */}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={newTodo}
          onChange={handleInputChange}
          placeholder="Add a new to-do item..."
        />
        <button type="submit" disabled={!newTodo.trim()}>
          Add
        </button>
      </form>

      {/* to do list or empty message */}
      {todos.length === 0 ? (
        <div className="no-todos">No todos yet...</div>
      ) : (
        <ul className="todo-list">
          {todos.map((todo) => (
            <li key={todo.id} className="todo-item">
              <div className="todo-left">
                <button
                  className={`todo-text-btn ${todo.completed ? "completed" : ""}`}
                  onClick={() => toggleTodo(todo.id)}
                >
                  {todo.text}
                </button>
              </div>
              <button
                className="delete-btn"
                onClick={() => deleteTodo(todo.id)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}