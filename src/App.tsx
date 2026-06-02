import { useMemo, useState } from "react";
import "./App.css";

type Todo = {
  id: number;
  text: string;
  done: boolean;
};

function App() {
  const [input, setInput] = useState("");
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: "Learn Git basics", done: false },
    { id: 2, text: "Create first commit", done: true },
  ]);

  const totalTodos = todos.length;
  const completedTodos = useMemo(
    () => todos.filter((todo) => todo.done).length,
    [todos]
  );

  const handleAddTodo = (e: React.FormEvent) => {
    e.preventDefault();

    const value = input.trim();
    if (!value) return;

    const newTodo: Todo = {
      id: Date.now(),
      text: value,
      done: false,
    };

    setTodos((prev) => [newTodo, ...prev]);
    setInput("");
  };

  const toggleTodo = (id: number) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    );
  };

  const deleteTodo = (id: number) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  return (
    <div className="app">
      <div className="todo-card">
        <h1>Git Practice Todo App</h1>
        <p className="subtitle">
          Total: {totalTodos} | Completed: {completedTodos}
        </p>

        <form onSubmit={handleAddTodo} className="todo-form">
          <input
            type="text"
            placeholder="Enter a task..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="submit">Add</button>
        </form>

        <ul className="todo-list">
          {todos.map((todo) => (
            <li key={todo.id} className={todo.done ? "done" : ""}>
              <span onClick={() => toggleTodo(todo.id)}>{todo.text}</span>
              <div className="actions">
                <button type="button" onClick={() => toggleTodo(todo.id)}>
                  {todo.done ? "Undo" : "Done"}
                </button>
                <button
                  type="button"
                  className="delete"
                  onClick={() => deleteTodo(todo.id)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>

        {todos.length === 0 && <p className="empty">No todos left.</p>}
      </div>
    </div>
  );
}

export default App;