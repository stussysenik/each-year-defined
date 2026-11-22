import { Stack } from 'expo-router/stack';
import { StatusBar } from 'expo-status-bar';
import { ink } from '@/src/theme';

export default function Layout() {
  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          contentStyle: { backgroundColor: ink.paper },
          headerStyle: { backgroundColor: ink.paper },
          headerTintColor: ink.ink,
          headerShadowVisible: false,
          headerBackTitle: 'Index',
        }}
      >
        <Stack.Screen name="index" options={{ title: 'Each Year Defined' }} />
        <Stack.Screen name="[year]" options={{ title: 'Excavation' }} />
      </Stack>
    </>
  );
}
