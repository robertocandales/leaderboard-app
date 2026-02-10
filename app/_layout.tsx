import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemedLayout } from '@/shared/components';
import { ThemeProvider } from '@/shared/theme';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: 1 },
  },
});

export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <SafeAreaProvider>
        <ThemeProvider>
          <ThemedLayout />
        </ThemeProvider>
      </SafeAreaProvider>
    </QueryClientProvider>
  );
}
