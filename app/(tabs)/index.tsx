import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  Dimensions,
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Colors } from '../../src/constants/colors';
import { useAuthStore } from '../../src/stores/authStore';
import { PontosCard } from '../../src/components/PontosCard';
import { SorteioDestaque } from '../../src/components/SorteioDestaque';
import { SistemaPontosCard } from '../../src/components/SistemaPontosCard';
import LoadingState from '../../src/components/LoadingState';
import { EmptyStates } from '../../src/components/EmptyState';
import { showToast } from '../../src/components/Toast';
import { listarSorteios, participarSorteio } from '../../src/api/sorteios';
import { listarMinhasNotas } from '../../src/api/notas';
import { getFriendlyErrorMessage, getSuccessMessage } from '../../src/utils/errorMessages';

const { width } = Dimensions.get('window');

/**
 * 🏠 HOME MELHORADA - UX 2.0
 * 
 * Melhorias implementadas:
 * ✅ Sistema de estrelas (Bronze → Diamante)
 * ✅ Progress bar gamificada abaixo dos pontos
 * ✅ 3 stats coloridos (Notas, Pontos, Último)
 * ✅ Carousel de banners auto-scroll
 * ✅ Grid 2x2 de ações rápidas coloridas
 * ✅ Histórico visual com loja e pontuação
 * 
 * Mantém identidade VERDE do app!
 */

// Sistema de Ranqueamento por Estrelas
const NIVEIS = [
  { nome: 'Bronze', estrelas: 2, min: 0, max: 500, cor: '#CD7F32', icon: '⭐⭐' },
  { nome: 'Prata', estrelas: 3, min: 501, max: 1500, cor: '#C0C0C0', icon: '⭐⭐⭐' },
  { nome: 'Ouro', estrelas: 4, min: 1501, max: 3000, cor: '#FFD700', icon: '⭐⭐⭐⭐' },
  { nome: 'Diamante', estrelas: 5, min: 3001, max: Infinity, cor: '#B9F2FF', icon: '⭐⭐⭐⭐⭐' },
];

// Banners promocionais (mock - depois vem do backend)
const BANNERS = [
  {
    id: 1,
    titulo: 'Sorteio de Janeiro',
    subtitulo: 'Concorra a um iPhone 15!',
    cor: '#3B82F6',
    icon: 'phone-portrait',
  },
  {
    id: 2,
    titulo: 'Black Friday',
    subtitulo: 'Ganhe 2x mais pontos!',
    cor: '#EF4444',
    icon: 'pricetag',
  },
  {
    id: 3,
    titulo: 'Cupons Exclusivos',
    subtitulo: 'Descontos de até 50%',
    cor: '#10B981',
    icon: 'ticket',
  },
];

export default function HomeScreen() {
  const router = useRouter();
  const usuario = useAuthStore((state) => state.usuario);
  
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [sorteioDestaque, setSorteioDestaque] = useState<any>(null);
  const [ultimasNotas, setUltimasNotas] = useState<any[]>([]);
  const [bannerAtual, setBannerAtual] = useState(0);
  const [stats, setStats] = useState({
    notasMes: 0,
    pontosGanhosMes: 0,
    ultimoCadastro: null as Date | null,
  });

  // Auto-scroll do carousel de banners
  useEffect(() => {
    const interval = setInterval(() => {
      setBannerAtual((prev) => (prev + 1) % BANNERS.length);
    }, 5000); // Troca a cada 5 segundos
    return () => clearInterval(interval);
  }, []);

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

      // Carregar notas
      const notas = await listarMinhasNotas();
      setUltimasNotas(notas.slice(0, 3));

      // Calcular stats do mês
      const mesAtual = new Date().getMonth();
      const notasMes = notas.filter((nota: any) => {
        const dataNota = new Date(nota.data_registro);
        return dataNota.getMonth() === mesAtual;
      });
      
      const pontosGanhos = notasMes.reduce(
        (acc: number, nota: any) => acc + nota.pontos_gerados,
        0
      );

      const ultimaNota = notas.length > 0 ? new Date(notas[0].data_registro) : null;

      setStats({
        notasMes: notasMes.length,
        pontosGanhosMes: pontosGanhos,
        ultimoCadastro: ultimaNota,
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

  // Funções do sistema de níveis
  const getNivelAtual = () => {
    const pontos = usuario?.pontos || 0;
    return NIVEIS.find((n) => pontos >= n.min && pontos <= n.max) || NIVEIS[0];
  };

  const getProximoNivel = () => {
    const nivelAtual = getNivelAtual();
    const indexAtual = NIVEIS.indexOf(nivelAtual);
    return NIVEIS[indexAtual + 1] || nivelAtual;
  };

  const getProgressoNivel = () => {
    const pontos = usuario?.pontos || 0;
    const nivelAtual = getNivelAtual();
    const proximoNivel = getProximoNivel();

    if (nivelAtual === proximoNivel) return 100; // Nível máximo

    const pontosNivel = pontos - nivelAtual.min;
    const pontosNecessarios = proximoNivel.min - nivelAtual.min;
    return (pontosNivel / pontosNecessarios) * 100;
  };

  const getDiasDesdeUltimoCadastro = () => {
    if (!stats.ultimoCadastro) return null;
    const hoje = new Date();
    const diff = hoje.getTime() - stats.ultimoCadastro.getTime();
    const dias = Math.floor(diff / (1000 * 60 * 60 * 24));
    return dias;
  };

  if (loading) {
    return <LoadingState type="card" count={3} />;
  }

  const nivelAtual = getNivelAtual();
  const proximoNivel = getProximoNivel();
  const progresso = getProgressoNivel();
  const diasDesde = getDiasDesdeUltimoCadastro();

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
        </View>
      </View>

      {/* Card de Pontos (mantém identidade VERDE) */}
      <PontosCard
        pontos={usuario?.pontos || 0}
        nome={usuario?.nome || ''}
      />

      {/* Sistema de Estrelas + Progress Bar */}
      <View style={styles.nivelContainer}>
        <View style={styles.nivelHeader}>
          <View style={styles.nivelInfo}>
            <Text style={styles.nivelEstrelas}>{nivelAtual.icon}</Text>
            <Text style={styles.nivelNome}>Nível {nivelAtual.nome}</Text>
          </View>
          {nivelAtual !== proximoNivel && (
            <Text style={styles.nivelMeta}>
              {proximoNivel.min - (usuario?.pontos || 0)} pts para {proximoNivel.nome}
            </Text>
          )}
        </View>

        {/* Progress Bar Gamificada */}
        <View style={styles.progressBarContainer}>
          <View style={styles.progressBarBg}>
            <View
              style={[
                styles.progressBarFill,
                {
                  width: `${progresso}%`,
                  backgroundColor: nivelAtual.cor,
                },
              ]}
            />
          </View>
          <Text style={styles.progressText}>{Math.round(progresso)}%</Text>
        </View>
      </View>

      {/* Estatísticas - 3 Cards Coloridos */}
      <View style={styles.statsContainer}>
        {/* Notas do Mês */}
        <View style={[styles.statCard, { borderColor: '#3B82F620' }]}>
          <View style={[styles.statIconContainer, { backgroundColor: '#3B82F615' }]}>
            <Ionicons name="receipt-outline" size={24} color="#3B82F6" />
          </View>
          <Text style={styles.statValue}>{stats.notasMes}</Text>
          <Text style={styles.statLabel}>Notas</Text>
        </View>

        {/* Pontos do Mês */}
        <View style={[styles.statCard, { borderColor: '#D4AF3720' }]}>
          <View style={[styles.statIconContainer, { backgroundColor: '#FFF9E6' }]}>
            <Ionicons name="trending-up" size={24} color="#D4AF37" />
          </View>
          <Text style={styles.statValue}>+{stats.pontosGanhosMes}</Text>
          <Text style={styles.statLabel}>Pontos</Text>
        </View>

        {/* Último Cadastro */}
        <View style={[styles.statCard, { borderColor: '#10B98120' }]}>
          <View style={[styles.statIconContainer, { backgroundColor: '#10B98115' }]}>
            <Ionicons name="time-outline" size={24} color="#10B981" />
          </View>
          <Text style={styles.statValue}>
            {diasDesde !== null ? (diasDesde === 0 ? 'Hoje' : `${diasDesde}d`) : '-'}
          </Text>
          <Text style={styles.statLabel}>Último</Text>
        </View>
      </View>

      {/* Carousel de Banners */}
      <View style={styles.section}>
        <View style={styles.bannerCarousel}>
          <TouchableOpacity
            style={[styles.banner, { backgroundColor: BANNERS[bannerAtual].cor }]}
            activeOpacity={0.8}
            onPress={() => router.push('/(tabs)/sorteios')}
          >
            <View style={styles.bannerContent}>
              <View style={styles.bannerIconContainer}>
                <Ionicons
                  name={BANNERS[bannerAtual].icon as any}
                  size={32}
                  color="#FFF"
                />
              </View>
              <View style={styles.bannerTextos}>
                <Text style={styles.bannerTitulo}>{BANNERS[bannerAtual].titulo}</Text>
                <Text style={styles.bannerSubtitulo}>
                  {BANNERS[bannerAtual].subtitulo}
                </Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={24} color="#FFF" />
          </TouchableOpacity>

          {/* Dots de navegação */}
          <View style={styles.dotsContainer}>
            {BANNERS.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.dot,
                  bannerAtual === index && styles.dotActive,
                ]}
              />
            ))}
          </View>
        </View>
      </View>

      {/* Sistema de Pontos (Banner Educativo) */}
      <View style={styles.section}>
        <SistemaPontosCard />
      </View>

      {/* Ações Rápidas - Grid 2x2 Colorido */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Ações Rápidas</Text>
        <View style={styles.actionsGrid}>
          {/* Cadastrar Nota - Azul */}
          <TouchableOpacity
            style={[styles.actionCard, { backgroundColor: '#3B82F6' }]}
            onPress={() => router.push('/(tabs)/notas')}
            activeOpacity={0.8}
          >
            <Ionicons name="receipt" size={32} color="#FFF" />
            <Text style={styles.actionTitle}>Cadastrar{'\n'}Nota</Text>
          </TouchableOpacity>

          {/* Ver Sorteios - Dourado */}
          <TouchableOpacity
            style={[styles.actionCard, { backgroundColor: '#D4AF37' }]}
            onPress={() => router.push('/(tabs)/sorteios')}
            activeOpacity={0.8}
          >
            <Ionicons name="gift" size={32} color="#FFF" />
            <Text style={styles.actionTitle}>Ver{'\n'}Sorteios</Text>
          </TouchableOpacity>

          {/* Meus Cupons - Laranja */}
          <TouchableOpacity
            style={[styles.actionCard, { backgroundColor: '#F59E0B' }]}
            onPress={() => router.push('/(tabs)/beneficios')}
            activeOpacity={0.8}
          >
            <Ionicons name="pricetag" size={32} color="#FFF" />
            <Text style={styles.actionTitle}>Meus{'\n'}Cupons</Text>
          </TouchableOpacity>

          {/* Eventos - Roxo */}
          <TouchableOpacity
            style={[styles.actionCard, { backgroundColor: '#8B5CF6' }]}
            onPress={() => showToast('Em breve!', 'info')}
            activeOpacity={0.8}
          >
            <Ionicons name="calendar" size={32} color="#FFF" />
            <Text style={styles.actionTitle}>Eventos{'\n'}do Mês</Text>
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

      {/* Histórico Recente - Visual */}
      {ultimasNotas.length > 0 && (
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Histórico Recente</Text>
            <TouchableOpacity onPress={() => router.push('/(tabs)/notas')}>
              <Text style={styles.seeAllText}>Ver todas →</Text>
            </TouchableOpacity>
          </View>

          {ultimasNotas.map((nota) => (
            <View key={nota.id} style={styles.notaCard}>
              <View style={styles.notaIconContainer}>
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

      {/* Espaçamento para tab bar */}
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
    backgroundColor: '#F9FAFB',
    padding: 20,
    paddingTop: 30,
    paddingBottom: 16,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },

  // Sistema de Níveis com Estrelas
  nivelContainer: {
    backgroundColor: '#FFF',
    marginHorizontal: 16,
    marginTop: 12,
    padding: 16,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  nivelHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  nivelInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  nivelEstrelas: {
    fontSize: 16,
  },
  nivelNome: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
  },
  nivelMeta: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
  },
  progressBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  progressBarBg: {
    flex: 1,
    height: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6B7280',
    width: 40,
    textAlign: 'right',
  },

  // Stats - 3 Cards Coloridos
  statsContainer: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 16,
    marginTop: 16,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFF',
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
    borderWidth: 1,
  },
  statIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
  },
  statLabel: {
    fontSize: 11,
    color: '#6B7280',
    marginTop: 2,
  },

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

  // Carousel de Banners
  bannerCarousel: {
    marginBottom: 8,
  },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    borderRadius: 16,
    minHeight: 100,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  bannerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 16,
  },
  bannerIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bannerTextos: {
    flex: 1,
  },
  bannerTitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 4,
  },
  bannerSubtitulo: {
    fontSize: 13,
    color: '#FFF',
    opacity: 0.9,
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
    marginTop: 12,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#D1D5DB',
  },
  dotActive: {
    backgroundColor: Colors.primary,
    width: 20,
  },

  // Grid 2x2 de Ações Coloridas
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  actionCard: {
    width: (width - 44) / 2,
    aspectRatio: 1,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
    gap: 12,
  },
  actionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFF',
    textAlign: 'center',
    lineHeight: 18,
  },

  // Histórico de Notas Visual
  notaCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    padding: 14,
    borderRadius: 12,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  notaIconContainer: {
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
    fontSize: 10,
    color: '#6B7280',
  },
});