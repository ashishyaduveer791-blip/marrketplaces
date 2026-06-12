import React, { useState, useEffect } from 'react';
import { Task } from '../types';
import './EditModal.css';

interface EditModalProps {
  isOpen: boolean;
  task: Task | null;
  onClose: () => void;
  onSave: (task: Task) => void;
}

export const EditModal: React.FC<EditModalProps> = ({
  isOpen,
  task,
  onClose,
  onSave,
}) => {
  const [text, setText] = useState('');
  const [category, setCategory] = useState<Task['category']>('work');
  const [priority, setPriority] = useState<Task['priority']>('medium');
  const [dueDate, setDueDate] = useState('');

  useEffect(() => {
    if (task) {
      setText(task.text);
      setCategory(task.category);
      setPriority(task.priority);
      setDueDate(task.dueDate || '');
    }
  }, [task]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (task) {
      onSave({
        ...task,
        text: text.trim(),
        category,
        priority,
        dueDate,
      });
    }
  };

  if (!isOpen || !task) return null;

  return (
    <div className="modal active" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Edit Task</h2>
          <button className="modal-close" onClick={onClose} aria-label="Close modal">
            ×
          </button>
        </div>
        <form className="modal-body" onSubmit={handleSubmit}>
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Task description"
            className="task-input"
            autoFocus
          />
          <div className="form-meta">
            <div className="meta-field">
              <label htmlFor="edit-category">Category</label>
              <select
                id="edit-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as Task['category'])}
                className="meta-select"
              >
                <option value="work">Work</option>
                <option value="personal">Personal</option>
                <option value="shopping">Shopping</option>
                <option value="health">Health</option>
              </select>
            </div>
            <div className="meta-field">
              <label htmlFor="edit-priority">Priority</label>
              <select
                id="edit-priority"
                value={priority}
                onChange={(e) => setPriority(e.target.value as Task['priority'])}
                className="meta-select"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
            <div className="meta-field">
              <label htmlFor="edit-date">Due Date</label>
              <input
                id="edit-date"
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="meta-input"
              />
            </div>
          </div>
          <div className="modal-footer">
            <button
              type="button"
              onClick={onClose}
              className="action-btn secondary"
            >
              Cancel
            </button>
            <button type="submit" className="action-btn primary">
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};