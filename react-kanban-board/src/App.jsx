import { useCallback, useState } from "react";
import Toolbar from "./components/Toolbar";
import Board from "./components/Board";
import TaskDialog from "./components/TaskDialog";
import { useBoard } from "./hooks/useBoard";
import "./App.css";

export default function App() {
  const { addTask, updateTask } = useBoard();
  const [dialogState, setDialogState] = useState({
    isOpen: false,
    task: null,
    defaultStatus: "todo",
  });

  const handleOpenNewTask = useCallback(() => {
    setDialogState({
      isOpen: true,
      task: null,
      defaultStatus: "todo",
    });
  }, []);

  const handleAddTaskInColumn = useCallback((columnId) => {
    setDialogState({
      isOpen: true,
      task: null,
      defaultStatus: columnId,
    });
  }, []);

  const handleEditTask = useCallback((task) => {
    setDialogState({
      isOpen: true,
      task,
      defaultStatus: task.status,
    });
  }, []);

  const handleCloseDialog = useCallback(() => {
    setDialogState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  const handleSaveTask = useCallback(
    (taskData) => {
      if (dialogState.task) {
        updateTask(dialogState.task.id, taskData);
      } else {
        addTask(taskData);
      }
      setDialogState((prev) => ({ ...prev, isOpen: false }));
    },
    [dialogState.task, addTask, updateTask]
  );

  return (
    <div className="app-shell">
      <Toolbar onNewTask={handleOpenNewTask} />
      <Board
        onEditTask={handleEditTask}
        onAddTaskInColumn={handleAddTaskInColumn}
      />
      <TaskDialog
        isOpen={dialogState.isOpen}
        initialTask={dialogState.task}
        defaultStatus={dialogState.defaultStatus}
        onClose={handleCloseDialog}
        onSave={handleSaveTask}
      />
    </div>
  );
}
