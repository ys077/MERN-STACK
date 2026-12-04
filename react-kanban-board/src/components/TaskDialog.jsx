import { memo, useEffect, useRef, useState } from "react";
import { COLUMNS, PRIORITIES } from "../constants/board";

function TaskDialogContent({ initialTask, defaultStatus, onClose, onSave }) {
  const isEditing = Boolean(initialTask);
  const [title, setTitle] = useState(initialTask ? initialTask.title : "");
  const [description, setDescription] = useState(
    initialTask ? initialTask.description || "" : ""
  );
  const [priority, setPriority] = useState(
    initialTask ? initialTask.priority || "Medium" : "Medium"
  );
  const [dueDate, setDueDate] = useState(
    initialTask ? initialTask.dueDate || "" : ""
  );
  const [status, setStatus] = useState(
    initialTask ? initialTask.status || "todo" : defaultStatus || "todo"
  );
  const [titleError, setTitleError] = useState("");

  const titleInputRef = useRef(null);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      titleInputRef.current?.focus();
    });

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setTitleError("Task title is required.");
      titleInputRef.current?.focus();
      return;
    }

    onSave({
      title: title.trim(),
      description: description.trim(),
      priority,
      dueDate,
      status,
    });
  };

  return (
    <div
      className="dialog-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="dialog-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="task-dialog-title"
      >
        <div className="dialog-header">
          <h2 id="task-dialog-title" className="dialog-title">
            {isEditing ? "Edit Task" : "Create New Task"}
          </h2>
          <button
            type="button"
            className="dialog-close"
            onClick={onClose}
            aria-label="Close dialog"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="dialog-form">
          <div className="dialog-field">
            <label htmlFor="task-title-input" className="dialog-label">
              Title <span className="required-mark" aria-hidden="true">*</span>
            </label>
            <input
              ref={titleInputRef}
              id="task-title-input"
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (titleError && e.target.value.trim()) {
                  setTitleError("");
                }
              }}
              placeholder="e.g., Implement unit tests"
              aria-required="true"
              aria-invalid={Boolean(titleError)}
              aria-describedby={titleError ? "task-title-error" : undefined}
              className={`dialog-input ${titleError ? "dialog-input--error" : ""}`}
            />
            {titleError && (
              <p id="task-title-error" className="dialog-error" role="alert">
                {titleError}
              </p>
            )}
          </div>

          <div className="dialog-field">
            <label htmlFor="task-desc-input" className="dialog-label">
              Description
            </label>
            <textarea
              id="task-desc-input"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add helpful context or acceptance criteria..."
              className="dialog-input dialog-textarea"
            />
          </div>

          <div className="dialog-row">
            <div className="dialog-field">
              <label htmlFor="task-priority-input" className="dialog-label">
                Priority
              </label>
              <select
                id="task-priority-input"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="dialog-input"
              >
                {PRIORITIES.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            <div className="dialog-field">
              <label htmlFor="task-status-input" className="dialog-label">
                Column
              </label>
              <select
                id="task-status-input"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="dialog-input"
              >
                {COLUMNS.map((col) => (
                  <option key={col.id} value={col.id}>
                    {col.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="dialog-field">
            <label htmlFor="task-due-input" className="dialog-label">
              Due Date
            </label>
            <input
              id="task-due-input"
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="dialog-input"
            />
          </div>

          <div className="dialog-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {isEditing ? "Save Changes" : "Create Task"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function TaskDialog({ isOpen, initialTask, defaultStatus, onClose, onSave }) {
  if (!isOpen) return null;

  const dialogKey = initialTask
    ? `edit-${initialTask.id}`
    : `new-${defaultStatus || "todo"}`;

  return (
    <TaskDialogContent
      key={dialogKey}
      initialTask={initialTask}
      defaultStatus={defaultStatus}
      onClose={onClose}
      onSave={onSave}
    />
  );
}

export default memo(TaskDialog);
