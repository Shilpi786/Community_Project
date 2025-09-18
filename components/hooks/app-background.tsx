import React, { createContext, useContext, useMemo, useState } from 'react';

type GradientColors = {
  primary: string;
  secondary: string;
  tertiary: string;
};

type AppBackgroundContextValue = {
  backgroundColor: string;
  setBackgroundColor: (color: string) => void;
  gradientColors: GradientColors;
  setGradientColors: (colors: GradientColors) => void;
};

const AppBackgroundContext = createContext<AppBackgroundContextValue | undefined>(undefined);

const defaultGradients = {
  darkNavy: {
    primary: '#0f172a',
    secondary: '#1e293b',
    tertiary: '#334155'
  },
  charcoal: {
    primary: '#111827',
    secondary: '#1f2937',
    tertiary: '#374151'
  },
  black: {
    primary: '#000000',
    secondary: '#1a1a1a',
    tertiary: '#2d2d2d'
  },
  forest: {
    primary: '#0d1b2a',
    secondary: '#1b263b',
    tertiary: '#415a77'
  },
  ocean: {
    primary: '#0c4a6e',
    secondary: '#075985',
    tertiary: '#0369a1'
  },
  sunset: {
    primary: '#7c2d12',
    secondary: '#dc2626',
    tertiary: '#ea580c'
  }
};

export function AppBackgroundProvider({ children }: { children: React.ReactNode }) {
  const [backgroundColor, setBackgroundColor] = useState<string>('#0f172a');
  const [gradientColors, setGradientColors] = useState<GradientColors>(defaultGradients.darkNavy);
  
  const value = useMemo(() => ({ 
    backgroundColor, 
    setBackgroundColor, 
    gradientColors, 
    setGradientColors 
  }), [backgroundColor, gradientColors]);
  
  return <AppBackgroundContext.Provider value={value}>{children}</AppBackgroundContext.Provider>;
}

export function useAppBackground() {
  const ctx = useContext(AppBackgroundContext);
  if (!ctx) throw new Error('useAppBackground must be used within AppBackgroundProvider');
  return ctx;
}


