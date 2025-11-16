import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className={`relative flex items-center justify-center w-10 h-10 rounded-lg border backdrop-blur-md transition-all duration-300 hover:scale-105 group ${
        theme === 'dark' 
          ? 'border-white/30 bg-white/10 hover:bg-white/20 text-white' 
          : 'border-slate-200/50 bg-white/80 hover:bg-white/90 text-slate-800'
      }`}
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
    >
      <div className="relative w-5 h-5">
        <Sun 
          className={`absolute inset-0 w-5 h-5 transition-all duration-300 ${
            theme === 'light' 
              ? 'text-yellow-500 opacity-100 rotate-0 scale-100' 
              : 'text-yellow-300 opacity-0 rotate-90 scale-75'
          }`} 
        />
        <Moon 
          className={`absolute inset-0 w-5 h-5 transition-all duration-300 ${
            theme === 'dark' 
              ? 'text-cyan-300 opacity-100 rotate-0 scale-100' 
              : 'text-slate-600 opacity-0 -rotate-90 scale-75'
          }`} 
        />
      </div>
      
      {/* Subtle glow effect */}
      <div className={`absolute inset-0 rounded-lg transition-opacity duration-300 ${
        theme === 'light' 
          ? 'bg-gradient-to-br from-yellow-400/10 to-orange-400/10 opacity-0 group-hover:opacity-100' 
          : 'bg-gradient-to-br from-blue-400/10 to-purple-400/10 opacity-0 group-hover:opacity-100'
      }`} />
    </button>
  );
};

export default ThemeToggle;
