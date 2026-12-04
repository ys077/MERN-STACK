import { useState } from 'react';

function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const trimmed = title.trim();

    if (!trimmed) {
      setError('Please enter a task title.');
      return;
    }

    onAddTask(trimmed);
    setTitle('');
    setError('');
  }

  function handleChange(event) {
    setTitle(event.target.value);
    if (error) {
      setError('');
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit} noValidate>
      <div className="task-form-row">
        <input
          type="text"
          className="task-input"
          placeholder="What needs to be done?"
          aria-label="New task title"
          value={title}
          onChange={handleChange}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'task-form-error' : undefined}
        />
        <button type="submit" className="add-btn">
          Add Task
        </button>
      </div>
      {error && (
        <p id="task-form-error" className="form-error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}

export default TaskForm;
