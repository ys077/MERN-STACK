function TaskSummary({
  pendingCount,
  completedCount,
  onClearCompleted,
}) {
  const itemLabel = pendingCount === 1 ? 'task' : 'tasks';

  return (
    <footer className="task-summary">
      <span>
        <strong>{pendingCount}</strong> pending {itemLabel}
      </span>

      <button
        type="button"
        className="clear-btn"
        onClick={onClearCompleted}
        disabled={completedCount === 0}
      >
        Clear Completed ({completedCount})
      </button>
    </footer>
  );
}

export default TaskSummary;
