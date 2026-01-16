import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';

/**
 * 📭 EMPTY STATE - Telas Vazias
 * 
 * Componente para mostrar estados vazios com ilustração,
 * mensagem motivacional e call-to-action
 */

interface EmptyStateProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  type?: 'default' | 'success' | 'warning' | 'info';
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  actionLabel,
  onAction,
  type = 'default',
}) => {
  const getColor = () => {
    switch (type) {
      case 'success':
        return Colors.success || '#10B981';
      case 'warning':
        return Colors.warning || '#F59E0B';
      case 'info':
        return Colors.info || '#3B82F6';
      default:
        return Colors.primary || '#5B8A72';
    }
  };

  const color = getColor();

  return (
    <View style={styles.container}>
      {/* Ícone grande */}
      <View style={[styles.iconContainer, { backgroundColor: `${color}15` }]}>
        <Ionicons name={icon} size={64} color={color} />
      </View>

      {/* Título */}
      <Text style={styles.title}>{title}</Text>

      {/* Descrição */}
      <Text style={styles.description}>{description}</Text>

      {/* Botão de ação (opcional) */}
      {actionLabel && onAction && (
        <TouchableOpacity
          style={[styles.button, { backgroundColor: color }]}
          onPress={onAction}
        >
          <Text style={styles.buttonText}>{actionLabel}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

// Empty States pré-configurados
export const EmptyStates = {
  // Sem notas fiscais
  SemNotas: (onAction?: () => void) => (
    <EmptyState
      icon="receipt-outline"
      title="Nenhuma nota cadastrada"
      description="Cadastre suas notas fiscais e comece a acumular pontos!"
      actionLabel="Cadastrar Primeira Nota"
      onAction={onAction}
    />
  ),

  // Sem participações
  SemParticipacoes: (onAction?: () => void) => (
    <EmptyState
      icon="ticket-outline"
      title="Você ainda não participou"
      description="Participe dos sorteios e concorra a prêmios incríveis!"
      actionLabel="Ver Sorteios Disponíveis"
      onAction={onAction}
    />
  ),

  // Sem sorteios ativos
  SemSorteios: () => (
    <EmptyState
      icon="gift-outline"
      title="Nenhum sorteio ativo"
      description="No momento não há sorteios disponíveis. Volte em breve!"
      type="info"
    />
  ),

  // Sem pontos
  SemPontos: (onAction?: () => void) => (
    <EmptyState
      icon="trophy-outline"
      title="Você ainda não tem pontos"
      description="Cadastre suas notas fiscais para começar a acumular pontos!"
      actionLabel="Cadastrar Nota Fiscal"
      onAction={onAction}
      type="warning"
    />
  ),

  // Sem resultados de busca
  SemResultados: () => (
    <EmptyState
      icon="search-outline"
      title="Nenhum resultado encontrado"
      description="Tente usar outros termos de busca ou verifique os filtros aplicados."
      type="info"
    />
  ),

  // Erro de conexão
  ErroConexao: (onRetry?: () => void) => (
    <EmptyState
      icon="cloud-offline-outline"
      title="Sem conexão"
      description="Não foi possível conectar ao servidor. Verifique sua internet e tente novamente."
      actionLabel="Tentar Novamente"
      onAction={onRetry}
      type="warning"
    />
  ),

  // Erro genérico
  ErroGenerico: (onRetry?: () => void) => (
    <EmptyState
      icon="alert-circle-outline"
      title="Algo deu errado"
      description="Ocorreu um erro inesperado. Tente novamente em alguns instantes."
      actionLabel="Tentar Novamente"
      onAction={onRetry}
      type="warning"
    />
  ),

  // Primeira visita / Onboarding
  BoasVindas: (onAction?: () => void) => (
    <EmptyState
      icon="hand-right-outline"
      title="Bem-vindo ao Shopping Metrópole!"
      description="Cadastre suas notas fiscais, acumule pontos e participe de sorteios incríveis!"
      actionLabel="Começar Agora"
      onAction={onAction}
      type="success"
    />
  ),
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 8,
    textAlign: 'center',
  },
  description: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
    maxWidth: 300,
  },
  button: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default EmptyState;