import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

// Layout raiz: cada arquivo da pasta app/ vira uma tela da pilha de navegação
export default function Layout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: '#1f2a44' },
          headerTintColor: '#fff',
          contentStyle: { backgroundColor: '#f4f6f9' },
        }}
      >
        <Stack.Screen name="index" options={{ title: 'Chamados' }} />
        <Stack.Screen name="chamado/[id]" options={{ title: 'Detalhes do chamado' }} />
      </Stack>
    </>
  );
}
