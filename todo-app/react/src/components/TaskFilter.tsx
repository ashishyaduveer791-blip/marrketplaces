import React from 'react';
import { FilterType } from '../types';
import './TaskFilter.css';

interface TaskFilterProps {
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  search: string;
  onSearchChange: (search: string) => void;
}

export const TaskFilter: React.FC<TaskFilterProps> = ({
  filter,
  onFilterChange,
  search,
  onSearchChange,
}) => {
  return (
    <div className="filter-section">
      <div className="filter-group">
        {(['all', 'active', 'completed'] as const).map((f) => (
          <button
            key={f}
            className={`filter-btn ${filter === f ? 'active' : ''}`}
            onClick={() => onFilterChange(f)}
            aria-pressed={filter === f}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>
      <div className="search-group">
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search tasks..."
          className="search-input"
        />
      </div>
    </div>
  );
};