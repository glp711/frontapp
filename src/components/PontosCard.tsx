import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';

interface PontosCardProps {
  pontos: number;
  nome: string;
}

/**
 * 💳 PONTOS CARD - Layout Minimalista com Pattern
 * 
 * Design clean e horizontal com pattern de fundo:
 * - Nome do cliente no topo
 * - "Cliente Green" como subtítulo
 * - Saldo atual à direita
 * - Ícone de info
 * - Pattern image de fundo
 */

export const PontosCard: React.FC<PontosCardProps> = ({ pontos, nome }) => {
  return (
    <View style={styles.container}>
      {/* Pattern Background */}
      <Image
        source={require('../../assets/patternpontos.png')}
        style={styles.patternImage}
        resizeMode="cover"
      />
      
      {/* Overlay sutil */}
      <View style={styles.overlay} />

      {/* Content */}
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.userInfo}>
            <Text style={styles.userName}>{nome}</Text>
            <Text style={styles.userTier}>Cliente Green</Text>
          </View>
          
          <Ionicons 
            name="information-circle-outline" 
            size={24} 
            color="rgba(255, 255, 255, 0.7)" 
          />
        </View>

        {/* Saldo */}
        <View style={styles.saldoContainer}>
          <Text style={styles.saldoLabel}>Saldo Atual</Text>
          <View style={styles.pontosContainer}>
            <Text style={styles.pontosValue}>{pontos.toLocaleString('pt-BR')}</Text>
            <Text style={styles.pontosUnit}>pt</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.primary, // Verde escuro
    marginHorizontal: 16,
    marginTop: -15,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
    position: 'relative',
  },

  // Pattern
  patternImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
    opacity: 0.3,
  },
  
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
  },

  // Content
  content: {
    padding: 20,
    position: 'relative',
    zIndex: 10,
  },

  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 2,
  },
  userTier: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.7)',
    fontWeight: '500',
  },

  // Saldo
  saldoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  saldoLabel: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    fontWeight: '500',
  },
  pontosContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
  },
  pontosValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  pontosUnit: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    fontWeight: '500',
  },
});

export default PontosCard;