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
import { Colors, Shadows, Spacing } from '../src/constants/colors';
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
 * 🏠 HOME PREMIUM - Verde Escuro Emerald
 * 
 * Tela inicial com visual premium:
 * ✅ Header com gradiente verde escuro
 * ✅ PontosCard premium
 * ✅ Stats coloridos
 * ✅ Ações rápidas melhoradas
 * ✅ Sorteio em destaque
 * ✅ Últimas notas com visual elegante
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
      {/* Header Premium com Verde Escuro */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Olá, {usuario?.nome || 'Visitante'}! 👋</Text>
          <Text style={styles.subgreeting}>Bem-vindo ao Metrópole Club</Text>
        </View>
      </View>

      {/* Card de Pontos Premium */}
      <PontosCard
        pontos={usuario?.pontos || 0}
        nome={usuario?.nome || ''}
      />

      {/* Estatísticas Coloridas */}
      <View style={styles.statsContainer}>
        {/* Notas do Mês - Verde */}
        <View style={[styles.statCard, { borderColor: Colors.primaryAlpha[20] }]}>
          <View style={[styles.statIconContainer, { backgroundColor: Colors.primaryAlpha[10] }]}>
            <Ionicons name="receipt-outline" size={24} color={Colors.primary} />
          </View>
          <Text style={styles.statValue}>{stats.notasMes}</Text>
          <Text style={styles.statLabel}>Notas este mês</Text>
        </View>

        {/* Pontos do Mês - Dourado */}
        <View style={[styles.statCard, { borderColor: Colors.goldAlpha[20] }]}>
          <View style={[styles.statIconContainer, { backgroundColor: Colors.goldAlpha[10] }]}>
            <Ionicons name="trending-up-outline" size={24} color={Colors.points.gold} />
          </View>
          <Text style={[styles.statValue, { color: Colors.points.gold }]}>+{stats.pontosGanhosMes}</Text>
          <Text style={styles.statLabel}>Pontos este mês</Text>
        </View>
      </View>

      {/* Ações Rápidas Premium */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Ações Rápidas</Text>
        <View style={styles.actionsGrid}>
          {/* Cadastrar Nota - Verde Escuro */}
          <TouchableOpacity
            style={[styles.actionCard, styles.actionPrimary]}
            onPress={() => router.push('/(tabs)/notas')}
            activeOpacity={0.8}
          >
            <View style={[styles.actionIcon, { backgroundColor: Colors.primaryAlpha[10] }]}>
              <Ionicons name="receipt" size={28} color={Colors.primary} />
            </View>
            <Text style={styles.actionTitle}>Cadastrar Nota</Text>
            <Text style={styles.actionSubtitle}>Ganhe pontos com suas compras</Text>
          </TouchableOpacity>

          {/* Ver Sorteios - Dourado */}
          <TouchableOpacity
            style={[styles.actionCard, styles.actionSecondary]}
            onPress={() => router.push('/(tabs)/sorteios')}
            activeOpacity={0.8}
          >
            <View style={[styles.actionIcon, { backgroundColor: Colors.goldAlpha[10] }]}>
              <Ionicons name="gift" size={28} color={Colors.points.gold} />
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

      {/* Últimas Notas Premium */}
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
                <Ionicons name="storefront" size={20} color={Colors.primary} />
              </View>
              <View style={styles.notaInfo}>
                <Text style={styles.notaLoja}>{nota.loja?.nome || 'Loja'}</Text>
                <Text style={styles.notaData}>
                  {new Date(nota.data_registro).toLocaleDateString('pt-BR', {
                    day: '2-digit',
                    month: 'short',
                  })}
                </Text>
              </View>
              <View style={styles.notaPontos}>
                <Text style={styles.notaPontosValue}>+{nota.pontos_gerados}</Text>
                <Text style={styles.notaPontosLabel}>pts</Text>
              </View>
            </View>
          ))}
        </View>
      )}

      {/* Dica Premium */}
      <View style={styles.tipCard}>
        <View style={styles.tipIconContainer}>
          <Ionicons name="bulb" size={24} color={Colors.warning} />
        </View>
        <View style={styles.tipContent}>
          <Text style={styles.tipTitle}>💡 Dica do Dia</Text>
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
    backgroundColor: Colors.gray[50],
  },
  
  // Header Premium com Verde Escuro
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
    fontWeight: '500',
  },

  // Estatísticas Premium
  statsContainer: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 16,
    marginTop: 16,
    marginBottom: 8,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    ...Shadows.sm,
    borderWidth: 1,
  },
  statIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.text.primary,
    marginTop: 4,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.text.secondary,
    marginTop: 4,
    textAlign: 'center',
    fontWeight: '500',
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
    color: Colors.text.primary,
    marginBottom: 12,
  },
  seeAllText: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '600',
  },

  // Ações Rápidas Premium
  actionsGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  actionCard: {
    flex: 1,
    backgroundColor: '#FFF',
    padding: 20,
    borderRadius: 16,
    ...Shadows.md,
  },
  actionPrimary: {
    borderWidth: 2,
    borderColor: Colors.primaryAlpha[20],
  },
  actionSecondary: {
    borderWidth: 2,
    borderColor: Colors.goldAlpha[20],
  },
  actionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.text.primary,
    marginBottom: 4,
  },
  actionSubtitle: {
    fontSize: 12,
    color: Colors.text.secondary,
    lineHeight: 16,
  },

  // Últimas Notas Premium
  notaCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    ...Shadows.xs,
  },
  notaIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primaryAlpha[10],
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
    color: Colors.text.primary,
    marginBottom: 2,
  },
  notaData: {
    fontSize: 12,
    color: Colors.text.secondary,
  },
  notaPontos: {
    alignItems: 'flex-end',
  },
  notaPontosValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.points.gold,
  },
  notaPontosLabel: {
    fontSize: 11,
    color: Colors.text.secondary,
  },

  // Dica Premium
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
    ...Shadows.xs,
  },
  tipIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FEF3C7',
    justifyContent: 'center',
    alignItems: 'center',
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