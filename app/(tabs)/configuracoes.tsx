import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Switch,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAuthStore } from '../../src/stores/authStore';
import { Colors } from '../../src/constants/colors';

export default function ConfiguracoesScreen() {
  const router = useRouter();
  const usuario = useAuthStore((state) => state.usuario);
  const logout = useAuthStore((state) => state.logout);

  // Estados para as configurações
  const [notificacoesPush, setNotificacoesPush] = useState(true);
  const [notificacoesSorteios, setNotificacoesSorteios] = useState(true);
  const [notificacoesPontos, setNotificacoesPontos] = useState(true);

  const formatarCPF = (cpf: string) => {
    return cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
  };

  const formatarTelefone = (telefone: string) => {
    if (!telefone) return '';
    return telefone.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
  };

  const handleEditarPerfil = () => {
    Alert.alert(
      'Em Desenvolvimento',
      'A edição de perfil estará disponível em breve!',
      [{ text: 'OK' }]
    );
  };

  const handleAlterarSenha = () => {
    Alert.alert(
      'Em Desenvolvimento',
      'A alteração de senha estará disponível em breve!',
      [{ text: 'OK' }]
    );
  };

  const handleExcluirConta = () => {
    Alert.alert(
      'Excluir Conta',
      'Tem certeza que deseja excluir sua conta? Esta ação não pode ser desfeita.',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: () => {
            Alert.alert(
              'Funcionalidade em Desenvolvimento',
              'A exclusão de conta estará disponível em breve.'
            );
          },
        },
      ]
    );
  };

  const handleLogout = () => {
    Alert.alert('Sair', 'Tem certeza que deseja sair?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Sair',
        style: 'destructive',
        onPress: () => {
          logout();
          router.replace('/(auth)/login');
        },
      },
    ]);
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Configurações</Text>
        <Text style={styles.headerSubtext}>Personalize sua experiência</Text>
      </View>

      {/* Seção: Conta */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>CONTA</Text>

        {/* Card de Informações da Conta */}
        <View style={styles.accountCard}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={40} color={Colors.primary} />
          </View>
          <View style={styles.accountInfo}>
            <Text style={styles.accountName}>{usuario?.nome}</Text>
            <Text style={styles.accountDetail}>{formatarCPF(usuario?.cpf || '')}</Text>
            <Text style={styles.accountDetail}>{usuario?.email}</Text>
            <Text style={styles.accountDetail}>{formatarTelefone(usuario?.telefone || '')}</Text>
          </View>
        </View>

        {/* Editar Perfil */}
        <TouchableOpacity style={styles.menuItem} onPress={handleEditarPerfil}>
          <View style={styles.menuLeft}>
            <Ionicons name="create-outline" size={24} color={Colors.primary} />
            <Text style={styles.menuText}>Editar Perfil</Text>
          </View>
          <Ionicons name="chevron-forward" size={24} color={Colors.gray[300]} />
        </TouchableOpacity>

        {/* Alterar Senha */}
        <TouchableOpacity style={styles.menuItem} onPress={handleAlterarSenha}>
          <View style={styles.menuLeft}>
            <Ionicons name="lock-closed-outline" size={24} color={Colors.primary} />
            <Text style={styles.menuText}>Alterar Senha</Text>
          </View>
          <Ionicons name="chevron-forward" size={24} color={Colors.gray[300]} />
        </TouchableOpacity>
      </View>

      {/* Seção: Notificações */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>NOTIFICAÇÕES</Text>

        {/* Notificações Push */}
        <View style={styles.menuItem}>
          <View style={styles.menuLeft}>
            <Ionicons name="notifications-outline" size={24} color={Colors.primary} />
            <View style={styles.menuTextContainer}>
              <Text style={styles.menuText}>Notificações Push</Text>
              <Text style={styles.menuSubtext}>Receba alertas no dispositivo</Text>
            </View>
          </View>
          <Switch
            value={notificacoesPush}
            onValueChange={setNotificacoesPush}
            trackColor={{ false: Colors.gray[300], true: Colors.primary }}
            thumbColor="#fff"
          />
        </View>

        {/* Novos Sorteios */}
        <View style={styles.menuItem}>
          <View style={styles.menuLeft}>
            <Ionicons name="gift-outline" size={24} color={Colors.primary} />
            <View style={styles.menuTextContainer}>
              <Text style={styles.menuText}>Novos Sorteios</Text>
              <Text style={styles.menuSubtext}>Avisar sobre sorteios disponíveis</Text>
            </View>
          </View>
          <Switch
            value={notificacoesSorteios}
            onValueChange={setNotificacoesSorteios}
            trackColor={{ false: Colors.gray[300], true: Colors.primary }}
            thumbColor="#fff"
            disabled={!notificacoesPush}
          />
        </View>

        {/* Pontos Adicionados */}
        <View style={styles.menuItem}>
          <View style={styles.menuLeft}>
            <Ionicons name="trophy-outline" size={24} color={Colors.primary} />
            <View style={styles.menuTextContainer}>
              <Text style={styles.menuText}>Pontos Adicionados</Text>
              <Text style={styles.menuSubtext}>Avisar quando ganhar pontos</Text>
            </View>
          </View>
          <Switch
            value={notificacoesPontos}
            onValueChange={setNotificacoesPontos}
            trackColor={{ false: Colors.gray[300], true: Colors.primary }}
            thumbColor="#fff"
            disabled={!notificacoesPush}
          />
        </View>
      </View>

      {/* Seção: Sobre */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>SOBRE</Text>

        {/* Termos de Uso */}
        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => Alert.alert('Termos de Uso', 'Em breve!')}
        >
          <View style={styles.menuLeft}>
            <Ionicons name="document-text-outline" size={24} color={Colors.primary} />
            <Text style={styles.menuText}>Termos de Uso</Text>
          </View>
          <Ionicons name="chevron-forward" size={24} color={Colors.gray[300]} />
        </TouchableOpacity>

        {/* Política de Privacidade */}
        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => Alert.alert('Política de Privacidade', 'Em breve!')}
        >
          <View style={styles.menuLeft}>
            <Ionicons name="shield-checkmark-outline" size={24} color={Colors.primary} />
            <Text style={styles.menuText}>Política de Privacidade</Text>
          </View>
          <Ionicons name="chevron-forward" size={24} color={Colors.gray[300]} />
        </TouchableOpacity>

        {/* Ajuda e Suporte */}
        <TouchableOpacity
          style={styles.menuItem}
          onPress={() =>
            Alert.alert(
              'Ajuda e Suporte',
              'Entre em contato conosco:\n\nEmail: suporte@shoppingmetropole.com.br\nTelefone: (11) 3333-3333'
            )
          }
        >
          <View style={styles.menuLeft}>
            <Ionicons name="help-circle-outline" size={24} color={Colors.primary} />
            <Text style={styles.menuText}>Ajuda e Suporte</Text>
          </View>
          <Ionicons name="chevron-forward" size={24} color={Colors.gray[300]} />
        </TouchableOpacity>

        {/* Versão */}
        <View style={styles.menuItem}>
          <View style={styles.menuLeft}>
            <Ionicons name="information-circle-outline" size={24} color={Colors.primary} />
            <Text style={styles.menuText}>Versão do App</Text>
          </View>
          <Text style={styles.versionText}>0.1.0 Alpha</Text>
        </View>
      </View>

      {/* Seção: Zona Perigosa */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>ZONA PERIGOSA</Text>

        {/* Excluir Conta */}
        <TouchableOpacity style={styles.dangerItem} onPress={handleExcluirConta}>
          <View style={styles.menuLeft}>
            <Ionicons name="trash-outline" size={24} color={Colors.error} />
            <View style={styles.menuTextContainer}>
              <Text style={styles.dangerText}>Excluir Conta</Text>
              <Text style={styles.menuSubtext}>Esta ação não pode ser desfeita</Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={24} color={Colors.gray[300]} />
        </TouchableOpacity>
      </View>

      {/* Botão Sair */}
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Ionicons name="log-out-outline" size={24} color={Colors.error} />
        <Text style={styles.logoutText}>Sair da Conta</Text>
      </TouchableOpacity>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>Shopping Metrópole</Text>
        <Text style={styles.footerSubtext}>© 2026 Todos os direitos reservados</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.secondary,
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
  section: {
    marginTop: 24,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.gray[500],
    marginBottom: 12,
    letterSpacing: 0.5,
  },
  accountCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    padding: 20,
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#E3F2FD',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  accountInfo: {
    flex: 1,
  },
  accountName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text.primary,
    marginBottom: 4,
  },
  accountDetail: {
    fontSize: 14,
    color: Colors.text.secondary,
    marginTop: 2,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.white,
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuTextContainer: {
    marginLeft: 12,
    flex: 1,
  },
  menuText: {
    fontSize: 16,
    color: Colors.text.primary,
    marginLeft: 12,
  },
  menuSubtext: {
    fontSize: 12,
    color: Colors.gray[500],
    marginTop: 2,
  },
  versionText: {
    fontSize: 14,
    color: Colors.gray[500],
  },
  dangerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.white,
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#FFE5E5',
  },
  dangerText: {
    fontSize: 16,
    color: Colors.error,
    marginLeft: 12,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.white,
    marginHorizontal: 20,
    marginTop: 32,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#FFE5E5',
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.error,
    marginLeft: 8,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 40,
    paddingBottom: 60,
  },
  footerText: {
    fontSize: 14,
    color: Colors.gray[500],
    marginBottom: 4,
  },
  footerSubtext: {
    fontSize: 12,
    color: Colors.gray[300],
  },
});