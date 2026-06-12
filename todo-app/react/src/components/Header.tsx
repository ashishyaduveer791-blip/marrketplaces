import React from 'react';
import './Header.css';

interface HeaderProps {
  theme: 'light' | 'dark';
  onThemeToggle: () => void;
}

export const Header: React.FC<HeaderProps> = ({ theme, onThemeToggle }) => {
  return (
    <header className="app-header">
      <div className="header-content">
        <h1>📝 My Tasks</h1>
        <button
          className="theme-toggle"
          onClick={onThemeToggle}
          aria-label="Toggle dark mode"
        >
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
      </div>
    </header>
  );
};