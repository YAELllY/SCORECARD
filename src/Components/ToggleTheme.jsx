import React from 'react';
import { useTheme } from '../Context/ThemeContext';
import { Sun, Moon } from 'lucide-react';
import './ToggleTheme.css';

const ToggleTheme = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={`Cambiar a tema ${theme === 'light' ? 'oscuro' : 'claro'}`}
    >
      {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
    </button>
  );
};

export default ToggleTheme;