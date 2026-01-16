import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { buscarSorteio, participarSorteio, listarParticipacoes } from '../../../src/api/sorteios';
import { useAuthStore } from '../../../src/stores/authStore';
import { Sorteio, Participacao } from '../../../src/types';
import { Colors } from '../../../src/constants/colors';

export default function SorteioDetalhesScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const usuario = useAuthStore((state) => state.usuario);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [participando, setParticipando] = useState(false);
  const [sorteio, setSorteio] = useState<Sorteio | null>(null);
  const [participacoes, setParticipacoes] = useState<Participacao[]>([]);
  const [minhaParticipacao, setMinhaParticipacao] = useState<Participacao | null>(null);

  useEffect(() => {
    carregarDados();
  }, [id]);

  const carregarDados = async () => {
    try {
      const [sorteioData, participacoesData] = await Promise.all([
        buscarSorteio(id),
        listarParticipacoes(id),
      ]);

      setSorteio(sorteioData);
      setParticipacoes(participacoesData);

      // Verificar se usuário já participou
      const minha = participacoesData.find(
        (p) => p.usuario_id === usuario?.id.toString()
      );
      setMinhaParticipacao(minha || null);
    } catch (error: any) {
      console.error('Erro ao carregar sorteio:', error);
      Alert.alert('Erro', 'Não foi possível carregar os detalhes do sorteio');
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await carregarDados();
    setRefreshing(false);
  };

  const handleParticipar = async () => {
    if (!sorteio || !usuario) return;

    // Verificar pontos
    if ((usuario.pontos || 0) < sorteio.pontos_necessarios) {
      Alert.alert(
        'Pontos Insuficientes',
        `Você precisa de ${sorteio.pontos_necessarios} pontos para participar. Você tem ${usuario.pontos || 0} pontos.`
      );
      return;
    }

    Alert.alert(
      'Confirmar Participação',
      `Deseja participar do sorteio "${sorteio.titulo}"?\n\nSerão deduzidos ${sorteio.pontos_necessarios} pontos.`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Confirmar',
          onPress: async () => {
            setParticipando(true);
            try {
              const resultado = await participarSorteio(id);

              Alert.alert(
                'Sucesso! 🎉',
                `Você está participando!\n\nSeu número da sorte: ${resultado.numero_sorte}`,
                [{ text: 'OK', onPress: () => carregarDados() }]
              );
            } catch (error: any) {
              const errorMessage =
                error.response?.data?.erro ||
                error.response?.data?.message ||
                'Erro ao participar. Tente novamente.';

              Alert.alert('Erro', errorMessage);
            } finally {
              setParticipando(false);
            }
          },
        },
      ]
    );
  };

  const formatarData = (dataString: string) => {
    const data = new Date(dataString);
    return data.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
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
        return 'Aberto';
      case 'encerrado':
        return 'Encerrado';
      case 'realizado':
        return 'Realizado';
      default:
        return status;
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.primary} />
        <Text style={styles.loadingText}>Carregando detalhes...</Text>
      </View>
    );
  }

  if (!sorteio) {
    return (
      <View style={styles.errorContainer}>
        <Ionicons name="alert-circle-outline" size={64} color={Colors.error} />
        <Text style={styles.errorText}>Sorteio não encontrado</Text>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backButtonText}>Voltar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />}
    >
      {/* Header com botão voltar */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backIcon} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={Colors.white} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Detalhes do Sorteio</Text>
      </View>

      {/* Status Badge */}
      <View style={[styles.statusBadge, { backgroundColor: getStatusColor(sorteio.status) }]}>
        <Text style={styles.statusText}>{getStatusText(sorteio.status)}</Text>
      </View>

      {/* Card Principal */}
      <View style={styles.mainCard}>
        <Text style={styles.titulo}>{sorteio.titulo}</Text>

        {/* Prêmio */}
        <View style={styles.premioContainer}>
          <Ionicons name="gift" size={32} color="#FF9500" />
          <View style={styles.premioTexts}>
            <Text style={styles.premioLabel}>Prêmio</Text>
            <Text style={styles.premioValue}>{sorteio.premio}</Text>
          </View>
        </View>

        {/* Descrição */}
        {sorteio.descricao && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Sobre o Sorteio</Text>
            <Text style={styles.descricao}>{sorteio.descricao}</Text>
          </View>
        )}

        {/* Informações */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Informações</Text>

          <View style={styles.infoRow}>
            <Ionicons name="trophy-outline" size={20} color={Colors.text.secondary} />
            <Text style={styles.infoLabel}>Pontos necessários:</Text>
            <Text style={styles.infoValue}>{sorteio.pontos_necessarios}</Text>
          </View>

          <View style={styles.infoRow}>
            <Ionicons name="calendar-outline" size={20} color={Colors.text.secondary} />
            <Text style={styles.infoLabel}>Data do sorteio:</Text>
            <Text style={styles.infoValue}>{formatarData(sorteio.data_sorteio)}</Text>
          </View>

          <View style={styles.infoRow}>
            <Ionicons name="people-outline" size={20} color={Colors.text.secondary} />
            <Text style={styles.infoLabel}>Participantes:</Text>
            <Text style={styles.infoValue}>{participacoes.length}</Text>
          </View>
        </View>

        {/* Minha Participação */}
        {minhaParticipacao && (
          <View style={styles.minhaPartCard}>
            <View style={styles.minhaPartHeader}>
              <Ionicons name="checkmark-circle" size={24} color={Colors.sorteio.aberto} />
              <Text style={styles.minhaPartTitle}>Você está participando!</Text>
            </View>
            <View style={styles.numeroSorteContainer}>
              <Text style={styles.numeroSorteLabel}>Seu número da sorte:</Text>
              <Text style={styles.numeroSorteValue}>{minhaParticipacao.numero_sorte}</Text>
            </View>
            <Text style={styles.minhaPartData}>
              Participando desde {formatarData(minhaParticipacao.data_participacao)}
            </Text>
          </View>
        )}

        {/* Botão de Participação */}
        {sorteio.status === 'aberto' && !minhaParticipacao && (
          <TouchableOpacity
            style={[styles.participarButton, participando && styles.buttonDisabled]}
            onPress={handleParticipar}
            disabled={participando}
          >
            {participando ? (
              <ActivityIndicator color={Colors.white} />
            ) : (
              <>
                <Ionicons name="ticket" size={20} color={Colors.white} />
                <Text style={styles.participarButtonText}>Participar do Sorteio</Text>
              </>
            )}
          </TouchableOpacity>
        )}

        {sorteio.status === 'encerrado' && (
          <View style={styles.encerradoContainer}>
            <Ionicons name="time-outline" size={20} color="#FF9500" />
            <Text style={styles.encerradoText}>Sorteio encerrado para novas participações</Text>
          </View>
        )}

        {sorteio.status === 'realizado' && (
          <View style={styles.realizadoContainer}>
            <Ionicons name="checkmark-circle-outline" size={20} color="#8E8E93" />
            <Text style={styles.realizadoText}>Sorteio já foi realizado</Text>
          </View>
        )}
      </View>

      {/* Lista de Participantes */}
      <View style={styles.participantesCard}>
        <Text style={styles.participantesTitle}>
          Participantes ({participacoes.length})
        </Text>

        {participacoes.length === 0 ? (
          <View style={styles.emptyParticipantes}>
            <Ionicons name="people-outline" size={48} color="#ccc" />
            <Text style={styles.emptyText}>Nenhum participante ainda</Text>
            <Text style={styles.emptySubtext}>Seja o primeiro a participar!</Text>
          </View>
        ) : (
          <View style={styles.participantesList}>
            {participacoes.slice(0, 10).map((participacao, index) => (
              <View key={participacao.id} style={styles.participanteItem}>
                <View style={styles.participanteInfo}>
                  <View style={styles.participanteAvatar}>
                    <Text style={styles.participanteAvatarText}>{index + 1}</Text>
                  </View>
                  <View style={styles.participanteTexts}>
                    <Text style={styles.participanteNumero}>
                      Nº {participacao.numero_sorte}
                    </Text>
                    <Text style={styles.participanteData}>
                      {new Date(participacao.data_participacao).toLocaleDateString('pt-BR')}
                    </Text>
                  </View>
                </View>
                {participacao.usuario_id === usuario?.id.toString() && (
                  <View style={styles.vouBadge}>
                    <Text style={styles.vouText}>Você</Text>
                  </View>
                )}
              </View>
            ))}

            {participacoes.length > 10 && (
              <Text style={styles.maisParticipantes}>
                + {participacoes.length - 10} participantes
              </Text>
            )}
          </View>
        )}
      </View>
    </ScrollView>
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
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background.secondary,
    padding: 40,
  },
  errorText: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text.secondary,
    marginTop: 16,
    marginBottom: 24,
  },
  backButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  backButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  header: {
    backgroundColor: Colors.primary,
    padding: 20,
    paddingTop: 60,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backIcon: {
    marginRight: 16,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.white,
  },
  statusBadge: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    alignSelf: 'flex-start',
    marginLeft: 20,
    marginTop: 20,
    borderRadius: 12,
  },
  statusText: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  mainCard: {
    backgroundColor: Colors.white,
    margin: 20,
    marginTop: 12,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.text.primary,
    marginBottom: 20,
  },
  premioContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF9E6',
    padding: 16,
    borderRadius: 12,
    marginBottom: 24,
  },
  premioTexts: {
    marginLeft: 12,
    flex: 1,
  },
  premioLabel: {
    fontSize: 12,
    color: Colors.text.secondary,
    marginBottom: 4,
  },
  premioValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FF9500',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.text.primary,
    marginBottom: 12,
  },
  descricao: {
    fontSize: 14,
    color: Colors.text.secondary,
    lineHeight: 22,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  infoLabel: {
    fontSize: 14,
    color: Colors.text.secondary,
    marginLeft: 8,
    flex: 1,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text.primary,
  },
  minhaPartCard: {
    backgroundColor: '#E8F5E9',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: Colors.sorteio.aberto,
  },
  minhaPartHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  minhaPartTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.sorteio.aberto,
    marginLeft: 8,
  },
  numeroSorteContainer: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  numeroSorteLabel: {
    fontSize: 12,
    color: Colors.text.secondary,
    marginBottom: 4,
  },
  numeroSorteValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: Colors.sorteio.aberto,
  },
  minhaPartData: {
    fontSize: 12,
    color: Colors.text.secondary,
    textAlign: 'center',
  },
  participarButton: {
    flexDirection: 'row',
    backgroundColor: Colors.primary,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  participarButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  encerradoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    backgroundColor: '#FFF4E6',
    borderRadius: 12,
  },
  encerradoText: {
    color: '#FF9500',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 8,
  },
  realizadoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
  },
  realizadoText: {
    color: '#8E8E93',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 8,
  },
  participantesCard: {
    backgroundColor: Colors.white,
    margin: 20,
    marginTop: 0,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    marginBottom: 40,
  },
  participantesTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text.primary,
    marginBottom: 16,
  },
  emptyParticipantes: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text.secondary,
    marginTop: 12,
  },
  emptySubtext: {
    fontSize: 14,
    color: Colors.text.tertiary,
    marginTop: 4,
  },
  participantesList: {
    gap: 12,
  },
  participanteItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
  },
  participanteInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  participanteAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  participanteAvatarText: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: 'bold',
  },
  participanteTexts: {
    flex: 1,
  },
  participanteNumero: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text.primary,
  },
  participanteData: {
    fontSize: 12,
    color: Colors.text.secondary,
    marginTop: 2,
  },
  vouBadge: {
    backgroundColor: Colors.sorteio.aberto,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  vouText: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: '600',
  },
  maisParticipantes: {
    fontSize: 14,
    color: Colors.primary,
    textAlign: 'center',
    marginTop: 8,
  },
});