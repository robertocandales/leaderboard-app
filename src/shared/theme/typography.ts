import { Platform } from 'react-native';

const fontFamily = Platform.select({
  ios: 'System',
  android: 'Roboto',
  default: 'System',
});

export const typography = {
  title: {
    fontSize: 28,
    fontWeight: '700' as const,
    fontFamily,
  },
  heading: {
    fontSize: 20,
    fontWeight: '600' as const,
    fontFamily,
  },
  body: {
    fontSize: 16,
    fontWeight: '400' as const,
    fontFamily,
  },
  caption: {
    fontSize: 14,
    fontWeight: '400' as const,
    fontFamily,
  },
  label: {
    fontSize: 12,
    fontWeight: '600' as const,
    fontFamily,
  },
} as const;
