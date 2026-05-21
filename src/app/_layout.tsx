import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: 'Início',
          headerStyle: {
            backgroundColor: '#0E7490',
          },
          headerTintColor: '#fff',
        }}
      />

      <Stack.Screen
        name="lugares"
        options={{
          title: 'Lugares',
          headerStyle: {
            backgroundColor: '#0E7490',
          },
          headerTintColor: '#fff',
        }}
      />

      <Stack.Screen
        name="contato"
        options={{
          title: 'Contato',
          headerStyle: {
            backgroundColor: '#0E7490',
          },
          headerTintColor: '#fff',
        }}
      />

      <Stack.Screen
        name="sobre"
        options={{
          title: 'Sobre',
          headerStyle: {
            backgroundColor: '#0E7490',
          },
          headerTintColor: '#fff',
        }}
      />

      <Stack.Screen
        name="detalhes/[id]"
        options={{
          title: 'Detalhes',
          headerStyle: {
            backgroundColor: '#0E7490',
          },
          headerTintColor: '#fff',
        }}
      />
    </Stack>
  );
}