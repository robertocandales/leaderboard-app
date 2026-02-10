import React from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useTheme } from '@/shared/theme';
import { HeaderRightActions } from './HeaderRightActions';

export function ThemedLayout() {
  const { colors, resolved } = useTheme();

  return (
    <>
      <StatusBar style={resolved === 'dark' ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.surface },
          headerTintColor: colors.textPrimary,
          headerTitleStyle: { fontSize: 17, fontWeight: '600' },
          headerShadowVisible: false,
          headerBackButtonDisplayMode: 'minimal',
          contentStyle: { backgroundColor: colors.background },
          animation: 'default',
        }}
      >
        <Stack.Screen
          name="index"
          options={{
            title: 'Leaderboard',
            headerRight: () => <HeaderRightActions />,
            headerLargeTitle: false,
          }}
        />
        <Stack.Screen name="submit-score" options={{ title: 'Submit score' }} />
        <Stack.Screen name="user-profile/[userId]" options={{ title: 'Profile' }} />
      </Stack>
    </>
  );
}
