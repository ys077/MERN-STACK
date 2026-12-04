import { memo, useCallback, useState } from "react";
import TaskCard from "./TaskCard";

function Column({
  column,
  columnIndex,
  tasks,
  totalCount,
  onMoveTask,
  onEditTask,
  onDeleteTask,
  onAddTaskInColumn,
}) {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setIsDragOver(false);
    }
  }, []);

  const handleDrop = useCallback(
    (e) => {
      e.preventDefault();
      setIsDragOver(false);
      const taskId = e.dataTransfer.getData("text/plain");
      if (taskId) {
        onMoveTask(taskId, column.id);
      }
    },
    [column.id, onMoveTask]
  );

  const countLabel =
    tasks.length === totalCount
      ? `${totalCount}`
      : `${tasks.length} / ${totalCount}`;

  return (
    <section
      className={`kanban-column ${isDragOver ? "kanban-column--drag-over" : ""}`}
      aria-labelledby={`col-heading-${column.id}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <div className="column-header">
        <div className="column-title-group">
          <h2 id={`col-heading-${column.id}`} className="column-title">
            {column.title}
          </h2>
          <span className="column-count" aria-label={`${tasks.length} visible tasks`}>
            {countLabel}
          </span>
        </div>

        <button
          type="button"
          className="btn-add-inline"
          onClick={() => onAddTaskInColumn(column.id)}
          aria-label={`Add task to ${column.title}`}
        >
          + Add
        </button>
      </div>

      <div className="column-body">
        {tasks.length === 0 ? (
          <p className="column-empty">
            No tasks here. Drag a card or click + Add.
          </p>
        ) : (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              columnIndex={columnIndex}
              onMove={onMoveTask}
              onEdit={onEditTask}
              onDelete={onDeleteTask}
            />
          ))
        )}
      </div>
    </section>
  );
}

export default memo(Column);
