// src/components/SistemaPontosCard.tsx
import React from 'react';
import { View, StyleSheet, Image, TouchableOpacity } from 'react-native';

export const SistemaPontosCard: React.FC = () => {
  return (
    <TouchableOpacity style={styles.container} activeOpacity={0.95}>
      <Image
        source={require('../../assets/regraspontos.png')}
        style={styles.image}
        resizeMode="cover"
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 8,
  },
  image: {
    width: '100%',
    height: 220,
  },
});

export default SistemaPontosCard;
