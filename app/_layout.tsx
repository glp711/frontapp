import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator, Text } from 'react-native';
import { Stack, useRouter, useSegments } from 'expo-router';
import { useAuthStore, useIsAuthenticated } from '../src/stores/authStore';
import { Colors } from '../src/constants/colors';

export default function RootLayout() {
  const segments = useSegments();
  const router = useRouter();
  const hasHydrated = useAuthStore((state) => state._hasHydrated);
  const isAuthenticated = useIsAuthenticated();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Força a hidratação se ainda não aconteceu
    if (!hasHydrated) {
      const timer = setTimeout(() => {
        useAuthStore.getState().setHasHydrated(true);
      }, 100);
      return () => clearTimeout(timer);
    }

    setIsReady(true);
  }, [hasHydrated]);

  useEffect(() => {
    if (!isReady || !hasHydrated) return;

    const inAuthGroup = segments[0] === '(auth)';
    const inTabsGroup = segments[0] === '(tabs)';

    if (!isAuthenticated && !inAuthGroup) {
      // Não autenticado e não está na rota de auth → redireciona para login
      router.replace('/(auth)/login');
    } else if (isAuthenticated && inAuthGroup) {
      // Autenticado mas está na rota de auth → redireciona para tabs
      router.replace('/(tabs)');
    } else if (isAuthenticated && !inTabsGroup && !inAuthGroup) {
      // Se autenticado e não está em nenhum grupo, vai para tabs
      router.replace('/(tabs)');
    }
  }, [isReady, hasHydrated, isAuthenticated, segments, router]);

  // Mostra loading enquanto hidrata
  if (!hasHydrated || !isReady) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.white }}>
        <ActivityIndicator size="large" color={Colors.primary} />
        <Text style={{ marginTop: 10, color: Colors.text.secondary }}>Carregando...</Text>
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="(auth)" />
      <Stack.Screen name="(tabs)" />
    </Stack>
  );
}
