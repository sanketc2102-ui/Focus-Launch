/**
 * App
 *
 * Root component. Provider order matters:
 *   ThemeProvider  → injects CSS vars, must wrap everything
 *   FocusProvider  → ritual state, scoped to app
 *   AppRouter      → all routing + pages
 */

import { ThemeProvider } from './contexts/ThemeContext';
import { FocusProvider } from './contexts/FocusContext';
import AppRouter from './router/AppRouter';

export default function App() {
  return (
    <ThemeProvider>
      <FocusProvider>
        <AppRouter />
      </FocusProvider>
    </ThemeProvider>
  );
}
