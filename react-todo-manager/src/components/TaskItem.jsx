import { useEffect, useRef, useState } from 'react';

function TaskItem({ task, onToggle, onEdit, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(task.title);
  const cancelledRef = useRef(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  function startEditing() {
    cancelledRef.current = false;
    setDraftTitle(task.title);
    setIsEditing(true);
  }

  function commitEdit() {
    if (cancelledRef.current) {
      cancelledRef.current = false;
      return;
    }

    const trimmed = draftTitle.trim();
    if (trimmed && trimmed !== task.title) {
      onEdit(task.id, trimmed);
    }
    setIsEditing(false);
  }

  function cancelEdit() {
    cancelledRef.current = true;
    setDraftTitle(task.title);
    setIsEditing(false);
  }

  function handleKeyDown(event) {
    if (event.key === 'Enter') {
      event.preventDefault();
      commitEdit();
    } else if (event.key === 'Escape') {
      event.preventDefault();
      cancelEdit();
    }
  }

  return (
    <li className="task-item">
      <div className="task-main">
        <input
          type="checkbox"
          className="task-checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          aria-label={`Mark "${task.title}" as ${task.completed ? 'active' : 'completed'}`}
        />

        {isEditing ? (
          <input
            ref={inputRef}
            type="text"
            className="task-edit-input"
            aria-label={`Edit task "${task.title}"`}
            value={draftTitle}
            onChange={(e) => setDraftTitle(e.target.value)}
            onBlur={commitEdit}
            onKeyDown={handleKeyDown}
          />
        ) : (
          <span
            className={`task-title ${task.completed ? 'completed' : ''}`}
            onDoubleClick={startEditing}
            title="Double-click to edit"
          >
            {task.title}
          </span>
        )}
      </div>

      <div className="task-actions">
        <button
          type="button"
          className="delete-btn"
          onClick={() => onDelete(task.id)}
          aria-label={`Delete "${task.title}"`}
        >
          Delete
        </button>
      </div>
    </li>
  );
}

export default TaskItem;
