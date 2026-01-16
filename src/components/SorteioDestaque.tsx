import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';
import { useRouter } from 'expo-router';

/**
 * 🎲 SORTEIO EM DESTAQUE - Versão Melhorada
 * 
 * Card grande com sorteio ativo em destaque
 */

interface SorteioDestaqueProps {
  sorteio: {
    id: string;
    titulo: string;
    premio: string;
    pontos_custo: number;
    data_sorteio: string;
    ativo: boolean;
  };
  onParticipar: () => void;
}

export const SorteioDestaque: React.FC<SorteioDestaqueProps> = ({
  sorteio,
  onParticipar,
}) => {
  const router = useRouter();

  const formatarData = (data: string) => {
    const date = new Date(data);
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
    });
  };

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => router.push(`/(tabs)/sorteio-detalhes/${sorteio.id}`)}
      activeOpacity={0.9}
    >
      {/* Badge de Status */}
      <View style={styles.badge}>
        <View style={styles.badgeDot} />
        <Text style={styles.badgeText}>ABERTO</Text>
      </View>

      {/* Ícone do prêmio */}
      <View style={styles.iconContainer}>
        <Ionicons name="gift" size={48} color={Colors.primary} />
      </View>

      {/* Título e Prêmio */}
      <Text style={styles.titulo}>{sorteio.titulo}</Text>
      <View style={styles.premioContainer}>
        <Ionicons name="sparkles" size={16} color="#D4AF37" />
        <Text style={styles.premio}>{sorteio.premio}</Text>
        <Ionicons name="sparkles" size={16} color="#D4AF37" />
      </View>

      {/* Informações */}
      <View style={styles.infoRow}>
        <View style={styles.infoItem}>
          <Ionicons name="trophy-outline" size={20} color={Colors.primary} />
          <Text style={styles.infoText}>
            {sorteio.pontos_custo} pontos
          </Text>
        </View>
        <View style={styles.infoDivider} />
        <View style={styles.infoItem}>
          <Ionicons name="calendar-outline" size={20} color={Colors.primary} />
          <Text style={styles.infoText}>
            {formatarData(sorteio.data_sorteio)}
          </Text>
        </View>
      </View>

      {/* Botão de Participar */}
      <TouchableOpacity
        style={styles.button}
        onPress={(e) => {
          e.stopPropagation();
          onParticipar();
        }}
      >
        <Text style={styles.buttonText}>Participar do Sorteio</Text>
        <Ionicons name="arrow-forward" size={20} color="#FFF" />
      </TouchableOpacity>

      {/* Decorações */}
      <View style={styles.decorationTop} />
      <View style={styles.decorationBottom} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginVertical: 12,
    backgroundColor: '#FFF',
    borderRadius: 24,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
    overflow: 'hidden',
  },
  badge: {
    position: 'absolute',
    top: 16,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#10B981',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    gap: 6,
  },
  badgeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#FFF',
  },
  badgeText: {
    color: '#FFF',
    fontSize: 11,
    fontWeight: 'bold',
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: `${Colors.primary}15`,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: 16,
  },
  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 8,
  },
  premioContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 20,
  },
  premio: {
    fontSize: 16,
    fontWeight: '600',
    color: '#D4AF37',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    paddingVertical: 12,
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  infoDivider: {
    width: 1,
    height: 20,
    backgroundColor: '#E5E7EB',
    marginHorizontal: 16,
  },
  infoText: {
    fontSize: 13,
    color: '#6B7280',
    fontWeight: '600',
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
    paddingVertical: 16,
    borderRadius: 16,
    gap: 8,
  },
  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  decorationTop: {
    position: 'absolute',
    top: -50,
    right: -50,
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: `${Colors.primary}08`,
  },
  decorationBottom: {
    position: 'absolute',
    bottom: -30,
    left: -30,
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#D4AF3708',
  },
});

export default SorteioDestaque;