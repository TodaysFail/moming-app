import { QueryClientProvider } from '@tanstack/react-query';
import RootNavigator from '@/core/navigation/RootNavigator';
import { queryClient } from '@/core/query/queryClient';

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RootNavigator />
    </QueryClientProvider>
  );
}