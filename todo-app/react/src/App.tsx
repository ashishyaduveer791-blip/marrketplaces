import React, { useState } from 'react';
import { Header } from './components/Header';
import { TaskForm } from './components/TaskForm';
import { TaskFilter } from './components/TaskFilter';
import { TaskStats } from './components/TaskStats';
import { TaskList } from './components/TaskList';
import { EditModal } from './components/EditModal';
import { useTasks } from './hooks/useTasks';
import { useTheme } from './hooks/useTheme';
import { Task } from './types';
import './App.css';

function App() {
  const tasks = useTasks();
  const { theme, toggleTheme } = useTheme();
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const handleAddTask = (task: Omit<Task, 'id' | 'createdAt'>) => {
    tasks.addTask(task);
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
  };

  const handleSaveEdit = (updatedTask: Task) => {
    tasks.updateTask(updatedTask.id, updatedTask);
    setEditingTask(null);
  };

  const handleClearCompleted = () => {
    if (confirm('Delete all completed tasks?')) {
      tasks.clearCompleted();
    }
  };

  const filteredTasks = tasks.getFilteredTasks();
  const stats = tasks.getStats();

  return (
    <div className="app-container">
      <Header theme={theme} onThemeToggle={toggleTheme} />
      <main className="app-main">
        <section className="input-section">
          <TaskForm onSubmit={handleAddTask} />
        </section>

        <section className="filter-section">
          <TaskFilter
            filter={tasks.filter}
            onFilterChange={tasks.setFilter}
            search={tasks.search}
            onSearchChange={tasks.setSearch}
          />
        </section>

        <section className="stats-section">
          <TaskStats stats={stats} />
        </section>

        <section className="tasks-section">
          <TaskList
            tasks={filteredTasks}
            onToggle={tasks.toggleTask}
            onEdit={handleEditTask}
            onDelete={tasks.deleteTask}
          />
        </section>

        <section className="actions-section">
          <button
            onClick={handleClearCompleted}
            className="action-btn secondary"
          >
            Clear Completed
          </button>
          <button
            onClick={() => {
              if (confirm('Delete all tasks? This cannot be undone.')) {
                window.location.reload();
              }
            }}
            className="action-btn danger"
          >
            Clear All
          </button>
        </section>
      </main>

      <EditModal
        isOpen={editingTask !== null}
        task={editingTask}
        onClose={() => setEditingTask(null)}
        onSave={handleSaveEdit}
      />
    </div>
  );
}

export default App;