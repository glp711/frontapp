import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Usuario } from '../types';  // ✅ IMPORTAR DO TYPES

interface AuthState {
  token: string | null;
  usuario: Usuario | null;
  _hasHydrated: boolean;
  setAuth: (token: string, usuario: Usuario) => void;
  logout: () => void;
  atualizarPontos: (pontos: number) => void;
  setHasHydrated: (state: boolean) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      usuario: null,
      _hasHydrated: false,
      setAuth: (token: string, usuario: Usuario) => {
        set({
          token,
          usuario,
        });
      },
      logout: () => {
        set({
          token: null,
          usuario: null,
        });
      },
      setHasHydrated: (state: boolean) => {
        set({
          _hasHydrated: state,
        });
      },
      atualizarPontos: (pontos: number) => {
        set((state) => ({
          usuario: state.usuario
            ? {
                ...state.usuario,
                pontos,
              }
            : null,
        }));
      },
    }),
    {
      name: '@shopping:auth',
      storage: createJSONStorage(() => AsyncStorage),
      onRehydrateStorage: () => {
        return (state, error) => {
          if (error) {
            console.log('Erro ao reidratar:', error);
          }
          if (state) {
            state.setHasHydrated(true);
          }
        };
      },
    }
  )
);

// Selector para isAuthenticated baseado no token
export const useIsAuthenticated = () => {
  const token = useAuthStore((state) => state.token);
  return !!token;
};