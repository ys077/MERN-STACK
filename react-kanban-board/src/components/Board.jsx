import { memo } from "react";
import { COLUMNS } from "../constants/board";
import { useBoard } from "../hooks/useBoard";
import Column from "./Column";

function Board({ onEditTask, onAddTaskInColumn }) {
  const { tasksByColumn, totalCountsByColumn, moveTask, deleteTask } = useBoard();

  return (
    <main className="board-grid" aria-label="Kanban columns">
      {COLUMNS.map((column, index) => (
        <Column
          key={column.id}
          column={column}
          columnIndex={index}
          tasks={tasksByColumn[column.id]}
          totalCount={totalCountsByColumn[column.id]}
          onMoveTask={moveTask}
          onEditTask={onEditTask}
          onDeleteTask={deleteTask}
          onAddTaskInColumn={onAddTaskInColumn}
        />
      ))}
    </main>
  );
}

export default memo(Board);
