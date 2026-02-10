import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { useTheme } from '@/shared/theme';
import type { ColorSchemePreference } from '@/shared/theme';

const ORDER: ColorSchemePreference[] = ['light', 'dark', 'system'];
const ICONS: Record<ColorSchemePreference, string> = {
  light: '☀️',
  dark: '🌙',
  system: '◐',
};

export function ThemeToggle() {
  const { preference, setPreference } = useTheme();

  const cycle = () => {
    const i = ORDER.indexOf(preference);
    setPreference(ORDER[(i + 1) % ORDER.length]);
  };

  return (
    <Pressable
      onPress={cycle}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      hitSlop={8}
      accessibilityRole="button"
      accessibilityLabel={`Theme: ${preference}. Tap to cycle.`}
    >
      <Text style={styles.icon}>{ICONS[preference]}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 4,
  },
  pressed: { opacity: 0.7 },
  icon: { fontSize: 18 },
});
