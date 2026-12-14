import React, { useCallback, useMemo, useRef, useState } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';

const TASKS_KEY = 'linkvalue_tasks';

export default function StudyTodo() {
  const [tasks, setTasks] = useLocalStorage(TASKS_KEY, []);
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const inputRef = useRef(null);

  const remaining = useMemo(() => tasks.filter((task) => !task.done).length, [tasks]);

  const toggleTask = useCallback(
    (id) =>
      setTasks((prev) => prev.map((task) => (task.id === id ? { ...task, done: !task.done } : task))),
    [setTasks]
  );

  const deleteTask = useCallback(
    (id) => setTasks((prev) => prev.filter((task) => task.id !== id)),
    [setTasks]
  );

  const addTask = (event) => {
    event.preventDefault();
    const clean = text.trim();
    if (!clean) {
      setError('Type a task first.');
      inputRef.current?.focus();
      return;
    }
    setTasks((prev) => [{ id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, text: clean, done: false }, ...prev]);
    setText('');
    setError('');
    inputRef.current?.focus();
  };

  const clearCompleted = () => setTasks((prev) => prev.filter((task) => !task.done));

  return (
    <section className="study-card" aria-labelledby="todo-title">
      <h2 id="todo-title">Study tasks</h2>
      <p className="study-muted">{remaining} left to do</p>

      <form onSubmit={addTask} className="study-form">
        <label htmlFor="task-input" className="visually-hidden">New task</label>
        <input
          id="task-input"
          ref={inputRef}
          type="text"
          value={text}
          onChange={(event) => {
            setText(event.target.value);
            if (error) setError('');
          }}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'task-error' : undefined}
        />
        <button type="submit" className="study-btn">Add</button>
      </form>
      {error && <p id="task-error" className="study-error" role="alert">{error}</p>}

      {tasks.length === 0 ? (
        <p className="study-muted">No tasks yet. Add your first one above.</p>
      ) : (
        <ul className="task-list">
          {tasks.map((task) => (
            <li key={task.id} className={task.done ? 'task-done' : ''}>
              <label>
                <input type="checkbox" checked={task.done} onChange={() => toggleTask(task.id)} />
                <span>{task.text}</span>
              </label>
              <button
                type="button"
                className="task-delete"
                onClick={() => deleteTask(task.id)}
                aria-label={`Delete task: ${task.text}`}
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}

      {tasks.some((task) => task.done) && (
        <button type="button" className="study-link" onClick={clearCompleted}>
          Clear completed
        </button>
      )}
    </section>
  );
}
