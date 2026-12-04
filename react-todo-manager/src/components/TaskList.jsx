import TaskItem from './TaskItem';

function TaskList({ tasks, filter, onToggle, onEdit, onDelete }) {
  if (tasks.length === 0) {
    const emptyMessages = {
      all: 'No tasks yet. Add one above to get started!',
      active: 'No active tasks. Everything is caught up!',
      completed: 'No completed tasks yet.',
    };

    return (
      <div className="empty-state" role="status">
        <p>{emptyMessages[filter] || emptyMessages.all}</p>
      </div>
    );
  }

  return (
    <ul className="task-list" aria-label="Task list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}

export default TaskList;
