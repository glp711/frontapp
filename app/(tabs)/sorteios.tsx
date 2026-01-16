import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Colors } from '../../src/constants/colors';
import LoadingState from '../../src/components/LoadingState';
import { EmptyStates } from '../../src/components/EmptyState';
import { showToast } from '../../src/components/Toast';
import { listarSorteios, participarSorteio } from '../../src/api/sorteios';
import { getFriendlyErrorMessage, getSuccessMessage } from '../../src/utils/errorMessages';

/**
 * 🎲 SORTEIOS COM ABAS
 * 
 * Duas abas:
 * - Todos os Sorteios
 * - Minhas Participações
 */

type Tab = 'sorteios' | 'participacoes';

export default function SorteiosScreen() {
  const router = useRouter();
  const [tabAtiva, setTabAtiva] = useState<Tab>('sorteios');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [sorteios, setSorteios] = useState<any[]>([]);
  const [participacoes, setParticipacoes] = useState<any[]>([]);

  useEffect(() => {
    carregarDados();
  }, []);

  const carregarDados = async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);

    try {
      const data = await listarSorteios();
      setSorteios(data);

      // TODO: Carregar participações do backend
      // const minhasParticipacoes = await listarMinhasParticipacoes();
      // setParticipacoes(minhasParticipacoes);
    } catch (error) {
      const errorMsg = getFriendlyErrorMessage(error);
      showToast(errorMsg.message, 'error');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleParticipar = async (sorteioId: string) => {
    try {
      const response = await participarSorteio(sorteioId);
      showToast(getSuccessMessage('PARTICIPACAO'), 'success');
      setTimeout(() => {
        showToast(`Seu número da sorte: ${response.numero_sorte}`, 'info', 4000);
      }, 1500);
      carregarDados();
    } catch (error) {
      const errorMsg = getFriendlyErrorMessage(error);
      showToast(errorMsg.message, 'error');
    }
  };

  const formatarData = (data: string) => {
    const date = new Date(data);
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
    });
  };

  const getStatusColor = (ativo: boolean) => {
    return ativo ? '#10B981' : '#6B7280';
  };

  const getStatusText = (ativo: boolean) => {
    return ativo ? 'ABERTO' : 'ENCERRADO';
  };

  if (loading) {
    return <LoadingState type="sorteio" count={3} />;
  }

  return (
    <View style={styles.container}>
      {/* Header com Abas */}
      <View style={styles.header}>
        <TouchableOpacity
          style={[
            styles.tab,
            tabAtiva === 'sorteios' && styles.tabActive,
          ]}
          onPress={() => setTabAtiva('sorteios')}
        >
          <Ionicons
            name="trophy"
            size={20}
            color={tabAtiva === 'sorteios' ? Colors.primary : '#94A3B8'}
          />
          <Text
            style={[
              styles.tabText,
              tabAtiva === 'sorteios' && styles.tabTextActive,
            ]}
          >
            Todos os Sorteios
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.tab,
            tabAtiva === 'participacoes' && styles.tabActive,
          ]}
          onPress={() => setTabAtiva('participacoes')}
        >
          <Ionicons
            name="ticket"
            size={20}
            color={tabAtiva === 'participacoes' ? Colors.primary : '#94A3B8'}
          />
          <Text
            style={[
              styles.tabText,
              tabAtiva === 'participacoes' && styles.tabTextActive,
            ]}
          >
            Minhas Participações
          </Text>
        </TouchableOpacity>
      </View>

      {/* Conteúdo */}
      <ScrollView
        style={styles.content}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => carregarDados(true)}
            tintColor={Colors.primary}
          />
        }
      >
        {/* ABA: Todos os Sorteios */}
        {tabAtiva === 'sorteios' && (
          <>
            {sorteios.length === 0 ? (
              <>
                {EmptyStates.SemSorteios()}
              </>
            ) : (
              sorteios.map((sorteio) => (
                <TouchableOpacity
                  key={sorteio.id}
                  style={styles.sorteioCard}
                  onPress={() =>
                    router.push(`/(tabs)/sorteio-detalhes/${sorteio.id}`)
                  }
                >
                  {/* Badge de Status */}
                  <View
                    style={[
                      styles.badge,
                      { backgroundColor: getStatusColor(sorteio.ativo) },
                    ]}
                  >
                    <View style={styles.badgeDot} />
                    <Text style={styles.badgeText}>
                      {getStatusText(sorteio.ativo)}
                    </Text>
                  </View>

                  {/* Conteúdo */}
                  <View style={styles.sorteioIconContainer}>
                    <Ionicons name="gift" size={32} color={Colors.primary} />
                  </View>

                  <Text style={styles.sorteioTitulo}>{sorteio.titulo}</Text>
                  <Text style={styles.sorteioPremio}>{sorteio.premio}</Text>

                  <View style={styles.sorteioInfo}>
                    <View style={styles.infoItem}>
                      <Ionicons
                        name="trophy-outline"
                        size={16}
                        color="#6B7280"
                      />
                      <Text style={styles.infoText}>
                        {sorteio.pontos_custo} pontos
                      </Text>
                    </View>
                    <View style={styles.infoItem}>
                      <Ionicons
                        name="calendar-outline"
                        size={16}
                        color="#6B7280"
                      />
                      <Text style={styles.infoText}>
                        {formatarData(sorteio.data_sorteio)}
                      </Text>
                    </View>
                  </View>

                  {sorteio.ativo && (
                    <TouchableOpacity
                      style={styles.participarButton}
                      onPress={(e) => {
                        e.stopPropagation();
                        handleParticipar(sorteio.id);
                      }}
                    >
                      <Text style={styles.participarText}>Participar</Text>
                      <Ionicons name="arrow-forward" size={16} color="#FFF" />
                    </TouchableOpacity>
                  )}
                </TouchableOpacity>
              ))
            )}
          </>
        )}

        {/* ABA: Minhas Participações */}
        {tabAtiva === 'participacoes' && (
          <>
            {participacoes.length === 0 ? (
              <>
                {EmptyStates.SemParticipacoes(() => setTabAtiva('sorteios'))}
              </>
            ) : (
              participacoes.map((participacao) => (
                <View key={participacao.id} style={styles.participacaoCard}>
                  <View style={styles.numeroSorteContainer}>
                    <Ionicons name="ticket" size={24} color="#D4AF37" />
                    <View>
                      <Text style={styles.numeroLabel}>Número da Sorte</Text>
                      <Text style={styles.numeroSorte}>
                        {participacao.numero_sorte}
                      </Text>
                    </View>
                  </View>

                  <Text style={styles.participacaoTitulo}>
                    {participacao.sorteio.titulo}
                  </Text>
                  <Text style={styles.participacaoData}>
                    Participou em:{' '}
                    {new Date(
                      participacao.data_inscricao
                    ).toLocaleDateString('pt-BR')}
                  </Text>

                  <TouchableOpacity
                    style={styles.verDetalhesButton}
                    onPress={() =>
                      router.push(
                        `/(tabs)/sorteio-detalhes/${participacao.sorteio.id}`
                      )
                    }
                  >
                    <Text style={styles.verDetalhesText}>Ver Detalhes</Text>
                  </TouchableOpacity>
                </View>
              ))
            )}
          </>
        )}

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    gap: 8,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabActive: {
    borderBottomColor: Colors.primary,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#94A3B8',
  },
  tabTextActive: {
    color: Colors.primary,
    fontWeight: '700',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  sorteioCard: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    marginBottom: 16,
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
  sorteioIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: `${Colors.primary}15`,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: 12,
  },
  sorteioTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 4,
  },
  sorteioPremio: {
    fontSize: 14,
    fontWeight: '600',
    color: '#D4AF37',
    textAlign: 'center',
    marginBottom: 16,
  },
  sorteioInfo: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
    marginBottom: 16,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  infoText: {
    fontSize: 13,
    color: '#6B7280',
    fontWeight: '600',
  },
  participarButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
    paddingVertical: 14,
    borderRadius: 12,
    gap: 8,
  },
  participarText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
  participacaoCard: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  numeroSorteContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
    padding: 16,
    backgroundColor: '#FFF9E6',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#F5E6C3',
  },
  numeroLabel: {
    fontSize: 12,
    color: '#92400E',
    fontWeight: '600',
  },
  numeroSorte: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#D4AF37',
  },
  participacaoTitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 8,
  },
  participacaoData: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 16,
  },
  verDetalhesButton: {
    paddingVertical: 12,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.primary,
    borderRadius: 12,
  },
  verDetalhesText: {
    color: Colors.primary,
    fontSize: 14,
    fontWeight: '600',
  },
});