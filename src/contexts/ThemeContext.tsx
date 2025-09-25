import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { ThemeProvider } from 'styled-components';
import { classicTheme, darkTheme } from '../style/theme';

type ThemeName = 'classic' | 'dark';

interface IThemeContext {
  themeName: ThemeName;
  toggleTheme: () => void;
}

const ThemeContext = createContext<IThemeContext | undefined>(undefined);

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
};

export const AppThemeProvider = ({ children }: { children: ReactNode }) => {
  const [themeName, setThemeName] = useState<ThemeName>(() => {
    const saved = localStorage.getItem('theme');
    return (saved as ThemeName) ?? 'classic';
  });

  useEffect(() => {
    localStorage.setItem('theme', themeName);
  }, [themeName]);

  const toggleTheme = () => setThemeName(t => (t === 'classic' ? 'dark' : 'classic'));

  const theme = themeName === 'classic' ? classicTheme : darkTheme;

  return (
    <ThemeContext.Provider value={{ themeName, toggleTheme }}>
      <ThemeProvider theme={theme}>{children}</ThemeProvider>
    </ThemeContext.Provider>
  );
};
