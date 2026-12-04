import { memo, useCallback } from "react";
import { COLUMNS } from "../constants/board";

function formatDueDate(dateStr) {
  if (!dateStr) return "";
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function TaskCard({ task, columnIndex, onMove, onEdit, onDelete }) {
  const prevColumn = columnIndex > 0 ? COLUMNS[columnIndex - 1] : null;
  const nextColumn =
    columnIndex < COLUMNS.length - 1 ? COLUMNS[columnIndex + 1] : null;

  const handleDragStart = useCallback(
    (e) => {
      e.dataTransfer.setData("text/plain", task.id);
      e.dataTransfer.effectAllowed = "move";
    },
    [task.id]
  );

  const priorityClass = `priority-badge priority-badge--${task.priority.toLowerCase()}`;

  return (
    <article
      className="task-card"
      draggable
      onDragStart={handleDragStart}
      aria-label={`Task: ${task.title}`}
    >
      <div className="task-card-top">
        <span className={priorityClass}>{task.priority}</span>
        {task.dueDate && (
          <time className="task-due" dateTime={task.dueDate}>
            Due {formatDueDate(task.dueDate)}
          </time>
        )}
      </div>

      <h3 className="task-title">{task.title}</h3>

      {task.description && (
        <p className="task-description">{task.description}</p>
      )}

      <div className="task-actions">
        <div className="move-controls" role="group" aria-label={`Move ${task.title}`}>
          {prevColumn && (
            <button
              type="button"
              className="btn-icon"
              onClick={() => onMove(task.id, prevColumn.id)}
              aria-label={`Move "${task.title}" to ${prevColumn.title}`}
              title={`Move to ${prevColumn.title}`}
            >
              ← {prevColumn.title}
            </button>
          )}
          {nextColumn && (
            <button
              type="button"
              className="btn-icon"
              onClick={() => onMove(task.id, nextColumn.id)}
              aria-label={`Move "${task.title}" to ${nextColumn.title}`}
              title={`Move to ${nextColumn.title}`}
            >
              {nextColumn.title} →
            </button>
          )}
        </div>

        <div className="card-crud-controls">
          <button
            type="button"
            className="btn-text"
            onClick={() => onEdit(task)}
            aria-label={`Edit "${task.title}"`}
          >
            Edit
          </button>
          <button
            type="button"
            className="btn-text btn-text--danger"
            onClick={() => onDelete(task.id)}
            aria-label={`Delete "${task.title}"`}
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}

export default memo(TaskCard);
