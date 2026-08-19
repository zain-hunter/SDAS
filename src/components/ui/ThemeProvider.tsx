import { createContext, useContext, type ReactNode } from 'react';
import { useTheme } from '@/hooks/useTheme';

type ThemeCtx = { theme: 'light' | 'dark'; toggle: () => void };
const Ctx = createContext<ThemeCtx>({ theme: 'dark', toggle: () => {} });

export function ThemeProvider({ children }: { children: ReactNode }) {
  const { theme, toggle } = useTheme();
  return <Ctx.Provider value={{ theme, toggle }}>{children}</Ctx.Provider>;
}

export function useThemeContext() {
  return useContext(Ctx);
}
