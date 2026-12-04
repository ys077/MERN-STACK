import { memo } from "react";
import { PRIORITIES } from "../constants/board";
import { useBoard } from "../hooks/useBoard";

function Toolbar({ onNewTask }) {
  const {
    searchQuery,
    setSearchQuery,
    priorityFilter,
    setPriorityFilter,
    clearFilters,
    tasks,
    filteredTasks,
  } = useBoard();

  const hasActiveFilters = searchQuery.trim() !== "" || priorityFilter !== "All";

  return (
    <header className="toolbar">
      <div className="toolbar-brand">
        <div>
          <h1 className="board-title">Kanban Board</h1>
          <p className="board-subtitle">
            Showing {filteredTasks.length} of {tasks.length}{" "}
            {tasks.length === 1 ? "task" : "tasks"}
          </p>
        </div>
      </div>

      <div className="toolbar-controls">
        <div className="control-group">
          <label htmlFor="board-search" className="sr-only">
            Search tasks
          </label>
          <input
            id="board-search"
            type="search"
            placeholder="Search title or description..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="toolbar-input"
          />
        </div>

        <div className="control-group">
          <label htmlFor="priority-filter" className="sr-only">
            Filter by priority
          </label>
          <select
            id="priority-filter"
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="toolbar-select"
          >
            <option value="All">All Priorities</option>
            {PRIORITIES.map((priority) => (
              <option key={priority} value={priority}>
                {priority} Priority
              </option>
            ))}
          </select>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            className="btn btn-ghost"
            onClick={clearFilters}
          >
            Reset
          </button>
        )}

        <button
          type="button"
          className="btn btn-primary"
          onClick={onNewTask}
        >
          + New Task
        </button>
      </div>
    </header>
  );
}

export default memo(Toolbar);
