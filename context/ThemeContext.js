import React, { createContext, useContext, useState } from 'react';

const ThemeContext = createContext(null);

const colors = {
  light: { background: '#ffffff', text: '#1a1a1a' },
  dark: { background: '#121212', text: '#f5f5f5' },
};

export function ThemeProvider({ children }) {
  const [dark, setDark] = useState(false);
  const toggleTheme = () => setDark(d => !d);
  const theme = dark ? colors.dark : colors.light;

  return (
    <ThemeContext.Provider value={{ dark, theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
