import { useEffect, useState } from 'react';
import TaskForm from './components/TaskForm';
import FilterBar from './components/FilterBar';
import TaskList from './components/TaskList';
import TaskSummary from './components/TaskSummary';
import './App.css';

const STORAGE_KEY = 'react-todo-manager-tasks-v1';

function loadSavedTasks() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function App() {
  const [tasks, setTasks] = useState(loadSavedTasks);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // Ignore storage quota or private mode errors
    }
  }, [tasks]);

  function handleAddTask(title) {
    const newTask = {
      id: crypto.randomUUID(),
      title,
      completed: false,
    };
    setTasks((prev) => [newTask, ...prev]);
  }

  function handleToggleTask(id) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  }

  function handleEditTask(id, nextTitle) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, title: nextTitle } : task,
      ),
    );
  }

  function handleDeleteTask(id) {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }

  function handleClearCompleted() {
    setTasks((prev) => prev.filter((task) => !task.completed));
  }

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const pendingCount = tasks.filter((task) => !task.completed).length;
  const completedCount = tasks.length - pendingCount;

  return (
    <main className="todo-page">
      <div className="todo-container">
        <header className="todo-header">
          <p className="todo-eyebrow">Productivity</p>
          <h1 className="todo-title">Task Manager</h1>
          <p className="todo-subtitle">
            Organize daily tasks with instant persistence.
          </p>
        </header>

        <section className="todo-card" aria-label="Todo manager">
          <TaskForm onAddTask={handleAddTask} />
          <FilterBar currentFilter={filter} onFilterChange={setFilter} />
          <TaskList
            tasks={filteredTasks}
            filter={filter}
            onToggle={handleToggleTask}
            onEdit={handleEditTask}
            onDelete={handleDeleteTask}
          />
          <TaskSummary
            pendingCount={pendingCount}
            completedCount={completedCount}
            onClearCompleted={handleClearCompleted}
          />
        </section>
      </div>
    </main>
  );
}

export default App;
