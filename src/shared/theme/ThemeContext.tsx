import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colorsDark } from './colorsDark';
import { colorsLight, type ColorPalette } from './colorsLight';
import { spacing } from './spacing';
import { typography } from './typography';

const THEME_STORAGE_KEY = '@app/colorScheme';

export type ColorSchemePreference = 'light' | 'dark' | 'system';
export type ResolvedColorScheme = 'light' | 'dark';

interface ThemeContextValue {
  preference: ColorSchemePreference;
  setPreference: (preference: ColorSchemePreference) => void;
  resolved: ResolvedColorScheme;
  colors: ColorPalette;
  spacing: typeof spacing;
  typography: typeof typography;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const palettes: Record<ResolvedColorScheme, ColorPalette> = {
  light: colorsLight,
  dark: colorsDark,
};

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const systemScheme = useColorScheme();
  const [preference, setPreferenceState] = useState<ColorSchemePreference>('system');
  const [hydrated, setHydrated] = useState(false);

  const resolved: ResolvedColorScheme = useMemo(() => {
    if (preference === 'system') return systemScheme === 'dark' ? 'dark' : 'light';
    return preference;
  }, [preference, systemScheme]);

  const colors = palettes[resolved];

  useEffect(() => {
    AsyncStorage.getItem(THEME_STORAGE_KEY).then((stored) => {
      if (stored === 'light' || stored === 'dark' || stored === 'system') {
        setPreferenceState(stored);
      }
      setHydrated(true);
    });
  }, []);

  const setPreference = useCallback((next: ColorSchemePreference) => {
    setPreferenceState(next);
    AsyncStorage.setItem(THEME_STORAGE_KEY, next);
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({
      preference,
      setPreference,
      resolved,
      colors,
      spacing,
      typography,
    }),
    [preference, setPreference, resolved, colors]
  );

  if (!hydrated) {
    return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
  }

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
