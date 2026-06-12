import React from 'react';
import { TaskStats as Stats } from '../types';
import './TaskStats.css';

interface TaskStatsProps {
  stats: Stats;
}

export const TaskStats: React.FC<TaskStatsProps> = ({ stats }) => {
  return (
    <div className="stats-section">
      <div className="stat">
        <span className="stat-label">Total</span>
        <span className="stat-value">{stats.total}</span>
      </div>
      <div className="stat">
        <span className="stat-label">Active</span>
        <span className="stat-value">{stats.active}</span>
      </div>
      <div className="stat">
        <span className="stat-label">Completed</span>
        <span className="stat-value">{stats.completed}</span>
      </div>
      <div className="stat">
        <span className="stat-label">Progress</span>
        <span className="stat-value">{stats.completionRate}%</span>
      </div>
    </div>
  );
};