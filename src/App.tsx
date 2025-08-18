import React from 'react';
import { ThemeProvider } from './ThemeContext';
import Dashboard from './components/Dashboard';

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-secondary-light dark:bg-secondary-dark transition-colors duration-300">
        <Dashboard />
      </div>
    </ThemeProvider>
  );
}

export default App;