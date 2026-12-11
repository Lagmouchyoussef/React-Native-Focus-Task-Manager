import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import TasksScreen from './components/TasksScreen';

export default function App() {
  return (
    <ThemeProvider>
      <TasksScreen />
    </ThemeProvider>
  );
}
