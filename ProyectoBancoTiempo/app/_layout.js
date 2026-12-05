import { useEffect } from 'react';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { DataProvider, useData } from '../src/context/DataContext';

SplashScreen.preventAutoHideAsync().catch(() => {});

function AppNavigator() {
  const { dbLista } = useData();

  useEffect(() => {
    if (dbLista) {
      SplashScreen.hideAsync().catch(() => {});
    }
  }, [dbLista]);

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="iniciar-sesion" />
      <Stack.Screen name="registro" />
      <Stack.Screen name="recuperar" />

      <Stack.Screen name="(usuario)" />
      <Stack.Screen name="(admin)" />

      <Stack.Screen name="editar-perfil" />
      <Stack.Screen name="favoritos" />
      <Stack.Screen name="servicios" />
      <Stack.Screen name="servicio-detalle" />
      <Stack.Screen name="servicio-form" />
      <Stack.Screen name="solicitud-detalle" />
      <Stack.Screen name="solicitud-form" />
      <Stack.Screen name="intercambios" />
      <Stack.Screen name="intercambio-detalle" />
      <Stack.Screen name="credito-form" />
      <Stack.Screen name="calificaciones" />
      <Stack.Screen name="calificacion-form" />

      <Stack.Screen name="usuario-detalle" />
      <Stack.Screen name="usuario-form" />
      <Stack.Screen name="categoria-detalle" />
      <Stack.Screen name="categoria-form" />
      <Stack.Screen name="habilidades" />
      <Stack.Screen name="habilidad-detalle" />
      <Stack.Screen name="habilidad-form" />
      <Stack.Screen name="reporte-detalle" />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <DataProvider>
        <AppNavigator />
      </DataProvider>
    </SafeAreaProvider>
  );
}
