import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { Colors } from '../constants/colors';

/**
 * 🎯 TAB BAR MODERNA COM FAB CENTRAL
 * 
 * Design minimalista inspirado em apps modernos
 * Background claro, ícones espaçados, FAB integrado
 */

interface CustomTabBarFABProps extends BottomTabBarProps {
  onFABPress: () => void;
}

export const CustomTabBarFAB: React.FC<CustomTabBarFABProps> = ({
  state,
  descriptors,
  navigation,
  onFABPress,
}) => {
  const getIcon = (routeName: string, focused: boolean) => {
    const iconMap: Record<string, any> = {
      index: focused ? 'home' : 'home-outline',
      beneficios: focused ? 'gift' : 'gift-outline',
      sorteios: focused ? 'trophy' : 'trophy-outline',
      perfil: focused ? 'person' : 'person-outline',
    };
    return iconMap[routeName] || 'help-circle-outline';
  };

  const getLabel = (routeName: string) => {
    const labelMap: Record<string, string> = {
      index: 'Home',
      beneficios: 'Cupons',
      sorteios: 'Sorteios',
      perfil: 'Perfil',
    };
    return labelMap[routeName] || routeName;
  };

  // Filtrar apenas as 4 tabs principais
  const visibleRoutes = ['index', 'beneficios', 'sorteios', 'perfil'];
  const mainTabs = state.routes.filter((route) =>
    visibleRoutes.includes(route.name)
  );

  return (
    <View style={styles.container}>
      {/* Background da tab bar */}
      <View style={styles.tabBar}>
        {mainTabs.map((route) => {
          const routeIndex = state.routes.findIndex((r) => r.key === route.key);
          const { options } = descriptors[route.key];
          const isFocused = state.index === routeIndex;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          return (
            <TouchableOpacity
              key={route.key}
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              accessibilityLabel={options.tabBarAccessibilityLabel}
              testID={options.tabBarTestID}
              onPress={onPress}
              style={styles.tab}
              activeOpacity={0.7}
            >
              <View style={styles.tabContent}>
                <Ionicons
                  name={getIcon(route.name, isFocused)}
                  size={22}
                  color={isFocused ? Colors.primary : '#94A3B8'}
                />
                <Text
                  style={[
                    styles.label,
                    { color: isFocused ? Colors.primary : '#94A3B8' },
                  ]}
                >
                  {getLabel(route.name)}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* FAB - Floating Action Button (versão integrada) */}
      <View style={styles.fabContainer}>
        <TouchableOpacity
          style={styles.fab}
          onPress={onFABPress}
          activeOpacity={0.8}
        >
          <View style={styles.fabGradient}>
            <Ionicons name="receipt" size={26} color="#FFF" />
          </View>
        </TouchableOpacity>
        <Text style={styles.fabLabel}>Scan</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    backgroundColor: 'transparent',
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(10px)',
    height: Platform.OS === 'ios' ? 65 : 55,
    paddingBottom: Platform.OS === 'ios' ? 18 : 6,
    paddingTop: 4,
    borderTopWidth: 0,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -1 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 8,
  },
  tab: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabContent: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 9,
    marginTop: 1,
    fontWeight: '500',
    letterSpacing: 0,
  },

  // FAB Container
  fabContainer: {
    position: 'absolute',
    top: -16,
    left: '50%',
    marginLeft: -26,
    alignItems: 'center',
  },
  fab: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 6,
  },
  fabGradient: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fabLabel: {
    fontSize: 9,
    fontWeight: '500',
    color: Colors.primary,
    marginTop: 1,
    letterSpacing: 0,
  },
});

export default CustomTabBarFAB;