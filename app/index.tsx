import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Colors } from '../src/constants/colors';
import { useAuthStore } from '../src/stores/authStore';
import { PontosCard } from '../src/components/PontosCard';
import { SorteioDestaque } from '../src/components/SorteioDestaque';
import LoadingState from '../src/components/LoadingState';
import { EmptyStates } from '../src/components/EmptyState';
import { showToast } from '../src/components/Toast';
import { listarSorteios, participarSorteio } from '../src/api/sorteios';
import { listarMinhasNotas } from '../src/api/notas';
import { getFriendlyErrorMessage, getSuccessMessage } from '../src/utils/errorMessages';

/**
 * 🏠 HOME - Versão Melhorada
 * 
 * Tela inicial com:
 * - Card de pontos destacado
 * - Sorteio em destaque
 * - Ações rápidas com gradientes
 * - Últimas notas cadastradas
 * - Estatísticas
 */

export default function HomeScreen() {
  const router = useRouter();
  const usuario = useAuthStore((state) => state.usuario);
  
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [sorteioDestaque, setSorteioDestaque] = useState<any>(null);
  const [ultimasNotas, setUltimasNotas] = useState<any[]>([]);
  const [stats, setStats] = useState({
    notasMes: 0,
    pontosGanhosMes: 0,
  });

  useEffect(() => {
    carregarDados();
  }, []);

  const carregarDados = async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);

    try {
      // Carregar sorteios
      const sorteios = await listarSorteios();
      const ativos = sorteios.filter((s: any) => s.ativo);
      if (ativos.length > 0) {
        setSorteioDestaque(ativos[0]);
      }

      // Carregar últimas notas
      const notas = await listarMinhasNotas();
      setUltimasNotas(notas.slice(0, 3));

      // Calcular estatísticas do mês
      const mesAtual = new Date().getMonth();
      const notasMes = notas.filter((nota: any) => {
        const dataNota = new Date(nota.data_registro);
        return dataNota.getMonth() === mesAtual;
      });
      
      const pontosGanhos = notasMes.reduce(
        (acc: number, nota: any) => acc + nota.pontos_gerados,
        0
      );

      setStats({
        notasMes: notasMes.length,
        pontosGanhosMes: pontosGanhos,
      });
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleParticipar = async () => {
    if (!sorteioDestaque) return;

    try {
      const response = await participarSorteio(sorteioDestaque.id);
      showToast(getSuccessMessage('PARTICIPACAO'), 'success');
      
      setTimeout(() => {
        showToast(`Seu número da sorte: ${response.numero_sorte}`, 'info', 4000);
      }, 1500);

      router.push(`/(tabs)/sorteio-detalhes/${sorteioDestaque.id}`);
    } catch (error) {
      const errorMsg = getFriendlyErrorMessage(error);
      showToast(errorMsg.message, 'error');
    }
  };

  if (loading) {
    return <LoadingState type="card" count={3} />;
  }

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={() => carregarDados(true)}
          tintColor={Colors.primary}
        />
      }
    >
      {/* Header com saudação */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Olá, {usuario?.nome || 'Visitante'}! 👋</Text>
          <Text style={styles.subgreeting}></Text>
        </View>
      </View>

      {/* Card de Pontos */}
      <PontosCard
        pontos={usuario?.pontos || 0}
        nome={usuario?.nome || ''}
      />

      {/* Estatísticas Rápidas */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Ionicons name="receipt-outline" size={24} color={Colors.primary} />
          <Text style={styles.statValue}>{stats.notasMes}</Text>
          <Text style={styles.statLabel}>Notas este mês</Text>
        </View>
        <View style={styles.statCard}>
          <Ionicons name="trending-up-outline" size={24} color="#D4AF37" />
          <Text style={styles.statValue}>+{stats.pontosGanhosMes}</Text>
          <Text style={styles.statLabel}>Pontos este mês</Text>
        </View>
      </View>

      {/* Ações Rápidas */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Ações Rápidas</Text>
        <View style={styles.actionsGrid}>
          <TouchableOpacity
            style={[styles.actionCard, styles.actionPrimary]}
            onPress={() => router.push('/(tabs)/notas')}
          >
            <View style={styles.actionIcon}>
              <Ionicons name="receipt" size={28} color={Colors.primary} />
            </View>
            <Text style={styles.actionTitle}>Cadastrar Nota</Text>
            <Text style={styles.actionSubtitle}>Ganhe pontos com suas compras</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionCard, styles.actionSecondary]}
            onPress={() => router.push('/(tabs)/sorteios')}
          >
            <View style={styles.actionIcon}>
              <Ionicons name="gift" size={28} color="#D4AF37" />
            </View>
            <Text style={styles.actionTitle}>Ver Sorteios</Text>
            <Text style={styles.actionSubtitle}>Participe e concorra a prêmios</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Sorteio em Destaque */}
      {sorteioDestaque ? (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Sorteio em Destaque 🔥</Text>
          <SorteioDestaque
            sorteio={sorteioDestaque}
            onParticipar={handleParticipar}
          />
        </View>
      ) : (
        <View style={styles.section}>
          <EmptyStates.SemSorteios />
        </View>
      )}

      {/* Últimas Notas */}
      {ultimasNotas.length > 0 && (
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Suas Últimas Notas</Text>
            <TouchableOpacity onPress={() => router.push('/(tabs)/notas')}>
              <Text style={styles.seeAllText}>Ver todas →</Text>
            </TouchableOpacity>
          </View>

          {ultimasNotas.map((nota) => (
            <View key={nota.id} style={styles.notaCard}>
              <View style={styles.notaIcon}>
                <Ionicons name="receipt" size={20} color={Colors.primary} />
              </View>
              <View style={styles.notaInfo}>
                <Text style={styles.notaLoja}>{nota.loja?.nome || 'Loja'}</Text>
                <Text style={styles.notaData}>
                  {new Date(nota.data_registro).toLocaleDateString('pt-BR')}
                </Text>
              </View>
              <View style={styles.notaPontos}>
                <Text style={styles.notaPontosValue}>+{nota.pontos_gerados}</Text>
                <Text style={styles.notaPontosLabel}>pontos</Text>
              </View>
            </View>
          ))}
        </View>
      )}

      {/* Dica */}
      <View style={styles.tipCard}>
        <Ionicons name="bulb" size={24} color="#F59E0B" />
        <View style={styles.tipContent}>
          <Text style={styles.tipTitle}>💡 Dica</Text>
          <Text style={styles.tipText}>
            Cada R$ 1,00 em compras = 10 pontos! Quanto mais você compra, mais chances de ganhar.
          </Text>
        </View>
      </View>

      {/* Espaçamento para a tab bar */}
      <View style={{ height: 100 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    backgroundColor: Colors.primary,
    padding: 20,
    paddingTop: 50,
    paddingBottom: 24,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 4,
  },
  subgreeting: {
    fontSize: 14,
    color: '#FFF',
    opacity: 0.9,
  },

  // Estatísticas
  statsContainer: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
    textAlign: 'center',
  },

  // Seções
  section: {
    marginTop: 24,
    paddingHorizontal: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 12,
  },
  seeAllText: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '600',
  },

  // Ações Rápidas
  actionsGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  actionCard: {
    flex: 1,
    backgroundColor: '#FFF',
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  actionPrimary: {
    borderWidth: 2,
    borderColor: `${Colors.primary}20`,
  },
  actionSecondary: {
    borderWidth: 2,
    borderColor: '#D4AF3720',
  },
  actionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#F9FAFB',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  actionSubtitle: {
    fontSize: 12,
    color: '#6B7280',
    lineHeight: 16,
  },

  // Últimas Notas
  notaCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  notaIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: `${Colors.primary}15`,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  notaInfo: {
    flex: 1,
  },
  notaLoja: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 2,
  },
  notaData: {
    fontSize: 12,
    color: '#6B7280',
  },
  notaPontos: {
    alignItems: 'flex-end',
  },
  notaPontosValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#D4AF37',
  },
  notaPontosLabel: {
    fontSize: 11,
    color: '#6B7280',
  },

  // Dica
  tipCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFBEB',
    padding: 16,
    borderRadius: 12,
    marginHorizontal: 16,
    marginTop: 24,
    borderWidth: 1,
    borderColor: '#FEF3C7',
    gap: 12,
  },
  tipContent: {
    flex: 1,
  },
  tipTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#92400E',
    marginBottom: 4,
  },
  tipText: {
    fontSize: 13,
    color: '#78350F',
    lineHeight: 18,
  },
});