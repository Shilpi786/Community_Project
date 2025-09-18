import React, { createContext, useContext, useMemo, useState } from 'react';

type Mode = 'light' | 'dark';

type ThemeContextValue = { mode: Mode; setMode: (m: Mode) => void };

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function ThemeProviderLocal({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<Mode>('dark');
  const value = useMemo(() => ({ mode, setMode }), [mode]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useThemeMode() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useThemeMode must be used within ThemeProviderLocal');
  return ctx;
}


