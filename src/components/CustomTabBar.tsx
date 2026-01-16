import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';

interface TabBarProps {
  state: any;
  descriptors: any;
  navigation: any;
}

export default function CustomTabBar({ state, descriptors, navigation }: TabBarProps) {
  return (
    <View style={styles.container}>
      {state.routes.map((route: any, index: number) => {
        const { options } = descriptors[route.key];
        const isFocused = state.index === index;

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

        let iconName: any = 'home';
        let label = '';

        switch (route.name) {
          case 'index':
            iconName = 'home';
            label = 'Início';
            break;
          case 'sorteios':
            iconName = 'gift';
            label = 'Sorteios';
            break;
          case 'notas':
            iconName = 'receipt';
            label = 'Notas';
            break;
          case 'minhas-participacoes':
            iconName = 'ticket';
            label = 'Participações';
            break;
          case 'perfil':
            iconName = 'person';
            label = 'Perfil';
            break;
          default:
            return null;
        }

        return (
          <TouchableOpacity
            key={route.key}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            testID={options.tabBarTestID}
            onPress={onPress}
            style={styles.tab}
          >
            <View style={styles.tabContent}>
              <Ionicons
                name={iconName}
                size={24}
                color={isFocused ? '#FFFFFF' : 'rgba(255, 255, 255, 0.5)'}
              />

              <Text
                style={[
                  styles.label,
                  {
                    color: isFocused ? '#FFFFFF' : 'rgba(255, 255, 255, 0.5)',
                    fontWeight: isFocused ? '700' : '600',
                  },
                ]}
              >
                {label}
              </Text>
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: Colors.primary,
    height: 60,
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 8,
  },
  tab: {
    flex: 1,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabContent: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 11,
    marginTop: 4,
    textAlign: 'center',
  },
});