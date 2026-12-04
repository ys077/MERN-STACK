import { useCallback, useMemo, useState } from "react";
import { BoardContext } from "./BoardContext";
import { COLUMNS, INITIAL_TASKS } from "../constants/board";
import { useLocalStorage } from "../hooks/useLocalStorage";

function createTaskId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `task-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export default function BoardProvider({ children }) {
  const [tasks, setTasks] = useLocalStorage("kanban-board-tasks", INITIAL_TASKS);
  const [searchQuery, setSearchQuery] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("All");

  const addTask = useCallback(
    (taskData) => {
      const newTask = {
        id: createTaskId(),
        title: taskData.title.trim(),
        description: taskData.description.trim(),
        priority: taskData.priority || "Medium",
        dueDate: taskData.dueDate || "",
        status: taskData.status || "todo",
      };
      setTasks((prev) => [newTask, ...prev]);
    },
    [setTasks]
  );

  const updateTask = useCallback(
    (taskId, updates) => {
      setTasks((prev) =>
        prev.map((task) =>
          task.id === taskId
            ? {
                ...task,
                ...updates,
                title: updates.title !== undefined ? updates.title.trim() : task.title,
                description:
                  updates.description !== undefined
                    ? updates.description.trim()
                    : task.description,
              }
            : task
        )
      );
    },
    [setTasks]
  );

  const deleteTask = useCallback(
    (taskId) => {
      setTasks((prev) => prev.filter((task) => task.id !== taskId));
    },
    [setTasks]
  );

  const moveTask = useCallback(
    (taskId, targetStatus) => {
      setTasks((prev) => {
        const target = prev.find((t) => t.id === taskId);
        if (!target || target.status === targetStatus) return prev;
        return prev.map((task) =>
          task.id === taskId ? { ...task, status: targetStatus } : task
        );
      });
    },
    [setTasks]
  );

  const clearFilters = useCallback(() => {
    setSearchQuery("");
    setPriorityFilter("All");
  }, []);

  const filteredTasks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return tasks.filter((task) => {
      const matchesPriority =
        priorityFilter === "All" || task.priority === priorityFilter;
      if (!matchesPriority) return false;
      if (!query) return true;
      return (
        task.title.toLowerCase().includes(query) ||
        task.description.toLowerCase().includes(query)
      );
    });
  }, [tasks, searchQuery, priorityFilter]);

  const tasksByColumn = useMemo(() => {
    const grouped = {};
    for (const col of COLUMNS) {
      grouped[col.id] = [];
    }
    for (const task of filteredTasks) {
      if (grouped[task.status]) {
        grouped[task.status].push(task);
      }
    }
    return grouped;
  }, [filteredTasks]);

  const totalCountsByColumn = useMemo(() => {
    const counts = {};
    for (const col of COLUMNS) {
      counts[col.id] = 0;
    }
    for (const task of tasks) {
      if (counts[task.status] !== undefined) {
        counts[task.status] += 1;
      }
    }
    return counts;
  }, [tasks]);

  const value = useMemo(
    () => ({
      tasks,
      filteredTasks,
      tasksByColumn,
      totalCountsByColumn,
      searchQuery,
      setSearchQuery,
      priorityFilter,
      setPriorityFilter,
      addTask,
      updateTask,
      deleteTask,
      moveTask,
      clearFilters,
    }),
    [
      tasks,
      filteredTasks,
      tasksByColumn,
      totalCountsByColumn,
      searchQuery,
      priorityFilter,
      addTask,
      updateTask,
      deleteTask,
      moveTask,
      clearFilters,
    ]
  );

  return (
    <BoardContext.Provider value={value}>{children}</BoardContext.Provider>
  );
}
