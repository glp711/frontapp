import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';

interface PontosCardProps {
  pontos: number;
  nome?: string;
}

export const PontosCard: React.FC<PontosCardProps> = ({ pontos }) => {
  return (
    <View style={styles.container}>
      <Image
        source={require('../../assets/patternpontos.png')}
        style={styles.patternImage}
        resizeMode="cover"
      />
      
      <View style={styles.content}>
        <View style={styles.textContainer}>
          <Text style={styles.label}>SALDO DISPONÍVEL</Text>
          <View style={styles.pointsRow}>
            <Text style={styles.points}>{pontos.toLocaleString('pt-BR')}</Text>
            <Text style={styles.pointsUnit}></Text>
          </View>
          <Text style={styles.subtitle}>PONTOS ACUMULADOS</Text>
        </View>

        <Ionicons 
          name="chevron-forward" 
          size={24} 
          color="rgba(255, 255, 255, 0.5)" 
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginTop: -15,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: Colors.primary,
    minHeight: 140,
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 10,
  },
  patternImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
    opacity: 1,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 24,
    position: 'relative',
    zIndex: 10,
  },
  textContainer: {
    flex: 1,
  },
  label: {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.8)',
    fontWeight: '600',
    letterSpacing: 1.2,
    marginBottom: 8,
  },
  pointsRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 4,
  },
  points: {
    fontSize: 48,
    fontWeight: '700',
    color: '#D4AF37',
    letterSpacing: -1.5,
    lineHeight: 52,
  },
  pointsUnit: {
    fontSize: 20,
    color: '#D4AF37',
    fontWeight: '600',
    marginLeft: 4,
  },
  subtitle: {
    fontSize: 13,
    color: '#FFFFFF',
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});

export default PontosCard;
