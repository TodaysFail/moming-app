import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { StatusBar } from 'expo-status-bar';
import { Text, View } from 'react-native';
import { create } from 'zustand';

const useStore = create<{ count: number; inc: () => void; dec: () => void }>((set) => ({
  count: 0,
  inc: () => set((state) => ({ count: state.count + 1 })),
  dec: () => set((state) => ({ count: state.count - 1 })),
}));

const queryClient = new QueryClient();

function AppContent() {
  const { count, inc } = useStore();
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-xl">Open up App.tsx to start working on your app!</Text>
      <Text className="text-lg mt-2">Zustand count: {count}</Text>
      <View className="flex-row mt-4">
        <Text className="text-blue-500 pr-4" onPress={inc}>Increment</Text>
      </View>
      <StatusBar style="auto" />
    </View>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
    </QueryClientProvider>
  );
}
