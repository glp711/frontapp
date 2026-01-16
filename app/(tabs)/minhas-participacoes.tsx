import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { listarSorteios, listarParticipacoes } from '../../src/api/sorteios';
import { useAuthStore } from '../../src/stores/authStore';
import { Sorteio, Participacao } from '../../src/types';
import { Colors } from '../../src/constants/colors';

interface MinhaParticipacao {
  sorteio: Sorteio;
  participacao: Participacao;
}

export default function MinhasParticipacoesScreen() {
  const router = useRouter();
  const usuario = useAuthStore((state) => state.usuario);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [minhasParticipacoes, setMinhasParticipacoes] = useState<MinhaParticipacao[]>([]);

  useEffect(() => {
    carregarParticipacoes();
  }, []);

  const carregarParticipacoes = async () => {
    try {
      // Buscar todos os sorteios
      const sorteios = await listarSorteios();

      // Para cada sorteio, buscar participações e filtrar as minhas
      const promises = sorteios.map(async (sorteio) => {
        try {
          const participacoes = await listarParticipacoes(sorteio.id);
          const minhaParticipacao = participacoes.find(
            (p) => p.usuario_id === usuario?.id.toString()
          );

          if (minhaParticipacao) {
            return {
              sorteio,
              participacao: minhaParticipacao,
            };
          }
          return null;
        } catch (error) {
          return null;
        }
      });

      const resultados = await Promise.all(promises);
      const participacoesValidas = resultados.filter(
        (item): item is MinhaParticipacao => item !== null
      );

      // Ordenar por data de inscrição (mais recente primeiro)
      participacoesValidas.sort(
        (a, b) =>
          new Date(b.participacao.data_participacao).getTime() -
          new Date(a.participacao.data_participacao).getTime()
      );

      setMinhasParticipacoes(participacoesValidas);
    } catch (error) {
      console.error('Erro ao carregar participações:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await carregarParticipacoes();
    setRefreshing(false);
  };

  const formatarData = (dataString: string) => {
    const data = new Date(dataString);
    return data.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'aberto':
        return Colors.sorteio.aberto;
      case 'encerrado':
        return '#FF9500';
      case 'realizado':
        return '#8E8E93';
      default:
        return '#8E8E93';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'aberto':
        return 'Aguardando sorteio';
      case 'encerrado':
        return 'Encerrado';
      case 'realizado':
        return 'Sorteio realizado';
      default:
        return status;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'aberto':
        return 'hourglass-outline';
      case 'encerrado':
        return 'time-outline';
      case 'realizado':
        return 'checkmark-circle-outline';
      default:
        return 'help-circle-outline';
    }
  };

  const renderParticipacao = ({ item }: { item: MinhaParticipacao }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => router.push(`/(tabs)/sorteio-detalhes/${item.sorteio.id}`)}
    >
      {/* Status Badge */}
      <View
        style={[styles.statusBadge, { backgroundColor: getStatusColor(item.sorteio.status) }]}
      >
        <Ionicons
          name={getStatusIcon(item.sorteio.status) as any}
          size={14}
          color={Colors.white}
        />
        <Text style={styles.statusText}>{getStatusText(item.sorteio.status)}</Text>
      </View>

      {/* Conteúdo */}
      <View style={styles.cardContent}>
        <Text style={styles.cardTitle}>{item.sorteio.titulo}</Text>

        {/* Prêmio */}
        <View style={styles.premioContainer}>
          <Ionicons name="gift" size={20} color="#FF9500" />
          <Text style={styles.premioText}>{item.sorteio.premio}</Text>
        </View>

        {/* Número da Sorte */}
        <View style={styles.numeroSorteContainer}>
          <View style={styles.numeroSorteBox}>
            <Text style={styles.numeroSorteLabel}>Seu número da sorte</Text>
            <Text style={styles.numeroSorteValue}>{item.participacao.numero_sorte}</Text>
          </View>
        </View>

        {/* Informações */}
        <View style={styles.infoRow}>
          <View style={styles.infoItem}>
            <Ionicons name="calendar-outline" size={16} color={Colors.text.secondary} />
            <Text style={styles.infoText}>
              Sorteio: {formatarData(item.sorteio.data_sorteio)}
            </Text>
          </View>
        </View>

        <View style={styles.infoRow}>
          <View style={styles.infoItem}>
            <Ionicons name="time-outline" size={16} color={Colors.text.secondary} />
            <Text style={styles.infoText}>
              Participando desde {formatarData(item.participacao.data_participacao)}
            </Text>
          </View>
        </View>

        {/* Botão Ver Detalhes */}
        <TouchableOpacity
          style={styles.detalhesButton}
          onPress={() => router.push(`/(tabs)/sorteio-detalhes/${item.sorteio.id}`)}
        >
          <Text style={styles.detalhesButtonText}>Ver Detalhes</Text>
          <Ionicons name="chevron-forward" size={20} color={Colors.primary} />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.primary} />
        <Text style={styles.loadingText}>Carregando participações...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Minhas Participações</Text>
        <Text style={styles.headerSubtext}>Seus números da sorte</Text>
      </View>

      {/* Contador */}
      <View style={styles.contadorCard}>
        <Ionicons name="ticket" size={32} color={Colors.primary} />
        <View style={styles.contadorContent}>
          <Text style={styles.contadorLabel}>Total de Participações</Text>
          <Text style={styles.contadorValue}>{minhasParticipacoes.length}</Text>
        </View>
      </View>

      {/* Lista de Participações */}
      {minhasParticipacoes.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Ionicons name="ticket-outline" size={64} color="#ccc" />
          <Text style={styles.emptyText}>Nenhuma participação ainda</Text>
          <Text style={styles.emptySubtext}>
            Participe de sorteios e acompanhe aqui seus números da sorte!
          </Text>
          <TouchableOpacity
            style={styles.verSorteiosButton}
            onPress={() => router.push('/(tabs)/sorteios')}
          >
            <Text style={styles.verSorteiosButtonText}>Ver Sorteios Disponíveis</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={minhasParticipacoes}
          renderItem={renderParticipacao}
          keyExtractor={(item) => item.participacao.id}
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.secondary,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background.secondary,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: Colors.text.secondary,
  },
  header: {
    backgroundColor: Colors.primary,
    padding: 20,
    paddingTop: 60,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.white,
    marginBottom: 4,
  },
  headerSubtext: {
    fontSize: 14,
    color: Colors.white,
    opacity: 0.9,
  },
  contadorCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    margin: 20,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  contadorContent: {
    marginLeft: 16,
  },
  contadorLabel: {
    fontSize: 14,
    color: Colors.text.secondary,
    marginBottom: 4,
  },
  contadorValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  listContent: {
    padding: 20,
    paddingTop: 0,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 16,
    gap: 6,
  },
  statusText: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  cardContent: {
    padding: 20,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.text.primary,
    marginBottom: 12,
  },
  premioContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF9E6',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  premioText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FF9500',
    marginLeft: 8,
    flex: 1,
  },
  numeroSorteContainer: {
    marginBottom: 16,
  },
  numeroSorteBox: {
    backgroundColor: '#E8F5E9',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.sorteio.aberto,
  },
  numeroSorteLabel: {
    fontSize: 12,
    color: Colors.text.secondary,
    marginBottom: 4,
  },
  numeroSorteValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.sorteio.aberto,
  },
  infoRow: {
    marginBottom: 8,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoText: {
    fontSize: 13,
    color: Colors.text.secondary,
    marginLeft: 6,
  },
  detalhesButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  detalhesButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.primary,
    marginRight: 4,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text.secondary,
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    color: Colors.text.tertiary,
    marginTop: 8,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  verSorteiosButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 24,
  },
  verSorteiosButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
});