/**
 * ThemeContext
 *
 * Manages two orthogonal concerns:
 *   1. Active theme (cream | blue | aurora) — controls the visual identity.
 *   2. Dark mode (boolean) — overlays the dark palette on top of the theme.
 *
 * CSS custom properties are injected onto <html> so every component
 * can consume them without importing JS values directly.
 */

import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { THEMES, DARK_OVERRIDES, DEFAULT_THEME } from '../themes/themes';

const ThemeContext = createContext(null);

const STORAGE_THEME = 'fl:theme';
const STORAGE_DARK  = 'fl:dark';

export function ThemeProvider({ children }) {
  const [themeId, setThemeId] = useState(
    () => localStorage.getItem(STORAGE_THEME) ?? DEFAULT_THEME
  );
  const [isDark, setIsDark] = useState(
    () => localStorage.getItem(STORAGE_DARK) === 'true'
  );

  // Apply CSS vars to <html> whenever theme or dark-mode changes
  useEffect(() => {
    const root = document.documentElement;
    const theme = THEMES[themeId] ?? THEMES[DEFAULT_THEME];

    // 1. Write all theme vars
    Object.entries(theme.vars).forEach(([k, v]) => root.style.setProperty(k, v));

    // 2. Overlay dark mode vars (only non-background overrides for aurora
    //    since its bg is a gradient that should collapse to a dark fill)
    if (isDark) {
      Object.entries(DARK_OVERRIDES).forEach(([k, v]) => root.style.setProperty(k, v));
      root.classList.add('dark');
    } else {
      Object.keys(DARK_OVERRIDES).forEach((k) => root.style.removeProperty(k));
      // Re-apply theme vars that dark mode may have overwritten
      Object.entries(theme.vars).forEach(([k, v]) => root.style.setProperty(k, v));
      root.classList.remove('dark');
    }

    localStorage.setItem(STORAGE_THEME, themeId);
    localStorage.setItem(STORAGE_DARK, String(isDark));
  }, [themeId, isDark]);

  const setTheme = useCallback((id) => {
    if (THEMES[id]) setThemeId(id);
  }, []);

  const toggleDark = useCallback(() => setIsDark((d) => !d), []);

  return (
    <ThemeContext.Provider value={{ themeId, setTheme, isDark, toggleDark, themes: THEMES }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside <ThemeProvider>');
  return ctx;
}
