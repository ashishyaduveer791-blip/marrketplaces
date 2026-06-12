import React from 'react';
import { Task } from '../types';
import './TaskItem.css';

interface TaskItemProps {
  task: Task;
  onToggle: (id: number) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: number) => void;
}

export const TaskItem: React.FC<TaskItemProps> = ({
  task,
  onToggle,
  onEdit,
  onDelete,
}) => {
  const formatDate = (dateString?: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const getPriorityEmoji = (priority: Task['priority']) => {
    const emojis = { high: '🔴', medium: '🟡', low: '🟢' };
    return emojis[priority];
  };

  const getCategoryEmoji = (category: Task['category']) => {
    const emojis = {
      work: '💼',
      personal: '👤',
      shopping: '🛒',
      health: '❤️',
    };
    return emojis[category];
  };

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this task?')) {
      onDelete(task.id);
    }
  };

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
        className="task-checkbox"
        aria-label={`Mark "${task.text}" as ${task.completed ? 'incomplete' : 'complete'}`}
      />
      <div className="task-content">
        <div className="task-text">{task.text}</div>
        <div className="task-meta-info">
          <span className="task-badge badge-category">
            {getCategoryEmoji(task.category)} {task.category}
          </span>
          <span className={`task-badge badge-priority badge-priority-${task.priority}`}>
            {getPriorityEmoji(task.priority)} {task.priority}
          </span>
          {task.dueDate && (
            <span className="task-badge badge-date">
              📅 {formatDate(task.dueDate)}
            </span>
          )}
        </div>
      </div>
      <div className="task-actions">
        <button
          onClick={() => onEdit(task)}
          className="task-btn edit"
          aria-label={`Edit "${task.text}"`}
        >
          Edit
        </button>
        <button
          onClick={handleDelete}
          className="task-btn delete"
          aria-label={`Delete "${task.text}"`}
        >
          Delete
        </button>
      </div>
    </div>
  );
};