import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Colors } from '../../src/constants/colors';
import { useAuthStore } from '../../src/stores/authStore';

/**
 * 👤 PERFIL COM MENU DE CONFIGURAÇÕES
 * 
 * Tela de perfil do usuário com:
 * - Dados pessoais
 * - Menu de Configurações
 * - Logout
 */

export default function PerfilScreen() {
  const router = useRouter();
  const { usuario, clearAuth } = useAuthStore();

  const handleLogout = () => {
    Alert.alert(
      'Sair da conta',
      'Tem certeza que deseja sair?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Sair',
          style: 'destructive',
          onPress: () => {
            clearAuth();
            router.replace('/(auth)/login');
          },
        },
      ]
    );
  };

  const formatarCPF = (cpf: string) => {
    return cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
  };

  const formatarTelefone = (tel: string) => {
    if (tel.length === 11) {
      return tel.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
    }
    return tel.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header com Avatar */}
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={48} color={Colors.primary} />
          </View>
        </View>
        <Text style={styles.nome}>{usuario?.nome || 'Usuário'}</Text>
        <Text style={styles.cpf}>{formatarCPF(usuario?.cpf || '')}</Text>
      </View>

      {/* Card de Pontos */}
      <View style={styles.pontosCard}>
        <View style={styles.pontosIconContainer}>
          <Ionicons name="trophy" size={32} color="#D4AF37" />
        </View>
        <View style={styles.pontosInfo}>
          <Text style={styles.pontosLabel}>Seus Pontos</Text>
          <Text style={styles.pontosValue}>{usuario?.pontos || 0}</Text>
        </View>
        <Ionicons name="chevron-forward" size={24} color="#94A3B8" />
      </View>

      {/* Informações Pessoais */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Informações Pessoais</Text>

        <View style={styles.infoCard}>
          <Ionicons name="person-outline" size={20} color={Colors.primary} />
          <View style={styles.infoContent}>
            <Text style={styles.infoLabel}>Nome Completo</Text>
            <Text style={styles.infoValue}>{usuario?.nome || '-'}</Text>
          </View>
        </View>

        <View style={styles.infoCard}>
          <Ionicons name="card-outline" size={20} color={Colors.primary} />
          <View style={styles.infoContent}>
            <Text style={styles.infoLabel}>CPF</Text>
            <Text style={styles.infoValue}>
              {formatarCPF(usuario?.cpf || '')}
            </Text>
          </View>
        </View>

        <View style={styles.infoCard}>
          <Ionicons name="mail-outline" size={20} color={Colors.primary} />
          <View style={styles.infoContent}>
            <Text style={styles.infoLabel}>E-mail</Text>
            <Text style={styles.infoValue}>{usuario?.email || '-'}</Text>
          </View>
        </View>

        <View style={styles.infoCard}>
          <Ionicons name="call-outline" size={20} color={Colors.primary} />
          <View style={styles.infoContent}>
            <Text style={styles.infoLabel}>Telefone</Text>
            <Text style={styles.infoValue}>
              {usuario?.telefone ? formatarTelefone(usuario.telefone) : '-'}
            </Text>
          </View>
        </View>
      </View>

      {/* Menu */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Menu</Text>

        {/* Configurações */}
        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => router.push('/(tabs)/configuracoes')}
        >
          <View style={styles.menuIcon}>
            <Ionicons name="settings-outline" size={24} color={Colors.primary} />
          </View>
          <View style={styles.menuContent}>
            <Text style={styles.menuTitle}>Configurações</Text>
            <Text style={styles.menuSubtitle}>Preferências do aplicativo</Text>
          </View>
          <Ionicons name="chevron-forward" size={24} color="#94A3B8" />
        </TouchableOpacity>

        {/* Notificações */}
        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => Alert.alert('Em breve', 'Funcionalidade em desenvolvimento')}
        >
          <View style={styles.menuIcon}>
            <Ionicons name="notifications-outline" size={24} color={Colors.primary} />
          </View>
          <View style={styles.menuContent}>
            <Text style={styles.menuTitle}>Notificações</Text>
            <Text style={styles.menuSubtitle}>Gerencie suas notificações</Text>
          </View>
          <Ionicons name="chevron-forward" size={24} color="#94A3B8" />
        </TouchableOpacity>

        {/* Ajuda */}
        <TouchableOpacity
          style={styles.menuItem}
          onPress={() =>
            Alert.alert(
              'Ajuda e Suporte',
              'Entre em contato:\nEmail: suporte@shoppingmetropole.com.br\nTelefone: (61) 3000-0000'
            )
          }
        >
          <View style={styles.menuIcon}>
            <Ionicons name="help-circle-outline" size={24} color={Colors.primary} />
          </View>
          <View style={styles.menuContent}>
            <Text style={styles.menuTitle}>Ajuda e Suporte</Text>
            <Text style={styles.menuSubtitle}>Tire suas dúvidas</Text>
          </View>
          <Ionicons name="chevron-forward" size={24} color="#94A3B8" />
        </TouchableOpacity>

        {/* Termos de Uso */}
        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => Alert.alert('Em breve', 'Funcionalidade em desenvolvimento')}
        >
          <View style={styles.menuIcon}>
            <Ionicons name="document-text-outline" size={24} color={Colors.primary} />
          </View>
          <View style={styles.menuContent}>
            <Text style={styles.menuTitle}>Termos de Uso</Text>
            <Text style={styles.menuSubtitle}>Leia os termos</Text>
          </View>
          <Ionicons name="chevron-forward" size={24} color="#94A3B8" />
        </TouchableOpacity>

        {/* Política de Privacidade */}
        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => Alert.alert('Em breve', 'Funcionalidade em desenvolvimento')}
        >
          <View style={styles.menuIcon}>
            <Ionicons name="shield-checkmark-outline" size={24} color={Colors.primary} />
          </View>
          <View style={styles.menuContent}>
            <Text style={styles.menuTitle}>Política de Privacidade</Text>
            <Text style={styles.menuSubtitle}>Como usamos seus dados</Text>
          </View>
          <Ionicons name="chevron-forward" size={24} color="#94A3B8" />
        </TouchableOpacity>
      </View>

      {/* Botão de Logout */}
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Ionicons name="log-out-outline" size={24} color="#EF4444" />
        <Text style={styles.logoutText}>Sair da Conta</Text>
      </TouchableOpacity>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>Shopping Metrópole</Text>
        <Text style={styles.footerVersion}>Versão 1.0.0</Text>
      </View>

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
    alignItems: 'center',
    paddingVertical: 32,
    backgroundColor: Colors.primary,
  },
  avatarContainer: {
    marginBottom: 16,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  nome: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 4,
  },
  cpf: {
    fontSize: 14,
    color: '#FFF',
    opacity: 0.9,
  },

  // Card de Pontos
  pontosCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    marginHorizontal: 16,
    marginTop: -24,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  pontosIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#FFF9E6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  pontosInfo: {
    flex: 1,
  },
  pontosLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 4,
  },
  pontosValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#D4AF37',
  },

  // Seções
  section: {
    marginTop: 24,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 12,
  },

  // Info Cards
  infoCard: {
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
  infoContent: {
    flex: 1,
    marginLeft: 12,
  },
  infoLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
  },

  // Menu Items
  menuItem: {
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
  menuIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: `${Colors.primary}15`,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  menuContent: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 2,
  },
  menuSubtitle: {
    fontSize: 13,
    color: '#6B7280',
  },

  // Logout
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FEF2F2',
    marginHorizontal: 16,
    marginTop: 24,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#FEE2E2',
    gap: 8,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#EF4444',
  },

  // Footer
  footer: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  footerText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
    marginBottom: 4,
  },
  footerVersion: {
    fontSize: 12,
    color: '#9CA3AF',
  },
});