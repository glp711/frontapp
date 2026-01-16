import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Image,
} from 'react-native';
import { useRouter, Link } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { registrar } from '../../src/api/auth';
import { useAuthStore } from '../../src/stores/authStore';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Colors } from '../../src/constants/colors';

// Função para aplicar máscara de CPF
const maskCPF = (value: string): string => {
  const numbers = value.replace(/\D/g, '');
  if (numbers.length <= 3) return numbers;
  if (numbers.length <= 6) return `${numbers.slice(0, 3)}.${numbers.slice(3)}`;
  if (numbers.length <= 9) return `${numbers.slice(0, 3)}.${numbers.slice(3, 6)}.${numbers.slice(6)}`;
  return `${numbers.slice(0, 3)}.${numbers.slice(3, 6)}.${numbers.slice(6, 9)}-${numbers.slice(9, 11)}`;
};

// Função para aplicar máscara de telefone
const maskTelefone = (value: string): string => {
  const numbers = value.replace(/\D/g, '');
  if (numbers.length <= 2) return numbers;
  if (numbers.length <= 7) return `(${numbers.slice(0, 2)}) ${numbers.slice(2)}`;
  return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 7)}-${numbers.slice(7, 11)}`;
};

// Função para remover máscara
const unmask = (value: string): string => {
  return value.replace(/\D/g, '');
};

// Validação básica de email
const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export default function RegistroScreen() {
  const router = useRouter();
  const { setAuth } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false); // Controla se mostra formulário ou seleção de método

  const [formData, setFormData] = useState({
    nome: '',
    cpf: '',
    email: '',
    telefone: '',
    senha: '',
    confirmarSenha: '',
  });

  const handleChange = (field: string, value: string) => {
    let maskedValue = value;

    if (field === 'cpf') {
      maskedValue = maskCPF(value);
    } else if (field === 'telefone') {
      maskedValue = maskTelefone(value);
    }

    setFormData((prev) => ({ ...prev, [field]: maskedValue }));
  };

  const validateForm = (): boolean => {
    if (!formData.nome.trim()) {
      Alert.alert('Erro', 'Preencha seu nome completo');
      return false;
    }

    const cpfSemMascara = unmask(formData.cpf);
    if (cpfSemMascara.length !== 11) {
      Alert.alert('Erro', 'CPF inválido. Digite 11 dígitos.');
      return false;
    }

    if (!formData.email.trim() || !isValidEmail(formData.email)) {
      Alert.alert('Erro', 'Digite um email válido');
      return false;
    }

    const telefoneSemMascara = unmask(formData.telefone);
    if (telefoneSemMascara.length < 10) {
      Alert.alert('Erro', 'Digite um telefone válido com DDD');
      return false;
    }

    if (formData.senha.length < 6) {
      Alert.alert('Erro', 'A senha deve ter no mínimo 6 caracteres');
      return false;
    }

    if (formData.senha !== formData.confirmarSenha) {
      Alert.alert('Erro', 'As senhas não coincidem');
      return false;
    }

    return true;
  };

  const handleRegistro = async () => {
    if (!validateForm()) return;

    setLoading(true);
    try {
      const response = await registrar({
        nome: formData.nome.trim(),
        cpf: unmask(formData.cpf),
        email: formData.email.trim().toLowerCase(),
        telefone: unmask(formData.telefone),
        senha: formData.senha,
      });

      // Valida se a resposta contém os dados necessários
      if (!response) {
        throw new Error('Resposta inválida do servidor');
      }

      if (!response.token) {
        console.error('Resposta sem token:', response);
        throw new Error('Token não encontrado na resposta');
      }

      if (!response.usuario) {
        console.error('Resposta sem usuario:', response);
        throw new Error('Dados do usuário não encontrados na resposta');
      }

      if (!response.usuario.id) {
        console.error('Resposta sem id do usuario:', response);
        throw new Error('ID do usuário não encontrado na resposta');
      }

      // Mantém id como string (conforme tipo Usuario)
      const usuario = response.usuario;

      // Salva token no AsyncStorage
      await AsyncStorage.setItem('@shopping:token', response.token);

      setAuth(response.token, usuario);
      
      Alert.alert(
        'Sucesso!',
        'Cadastro realizado com sucesso!',
        [{ text: 'OK', onPress: () => router.replace('/(tabs)') }]
      );
    } catch (error: any) {
      console.error('Erro no registro:', error);
      
      const errorMessage =
        error.response?.data?.erro ||
        error.response?.data?.message ||
        error.message ||
        'Erro ao realizar cadastro. Tente novamente.';

      Alert.alert('Erro', errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Tela de seleção de método de registro
  const renderMethodSelection = () => (
    <View style={styles.container}>
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Botão Voltar */}
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={24} color={Colors.primary} />
        </TouchableOpacity>

        {/* Logo */}
        <View style={styles.logoContainer}>
          <Image 
            source={require('../../assets/logo-metropole.png')} 
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Criar Conta</Text>
          <Text style={styles.subtitle}>
            Escolha como deseja criar sua conta no Shopping Metrópole
          </Text>
        </View>

        {/* Card de Seleção */}
        <View style={styles.methodCard}>
          {/* Botão Email */}
          <TouchableOpacity
            style={[styles.methodButton, styles.emailButton]}
            onPress={() => setShowForm(true)}
            activeOpacity={0.8}
          >
            <Ionicons name="mail-outline" size={24} color={Colors.white} />
            <Text style={styles.methodButtonText}>Criar conta com seu email</Text>
          </TouchableOpacity>

          {/* Botão Gmail */}
          <TouchableOpacity
            style={[styles.methodButton, styles.googleButton]}
            onPress={handleGoogleSignIn}
            activeOpacity={0.8}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color={Colors.white} />
            ) : (
              <>
                <Ionicons name="logo-google" size={24} color={Colors.white} />
                <Text style={styles.methodButtonText}>Criar conta com Gmail</Text>
              </>
            )}
          </TouchableOpacity>

          {/* Botão Apple - Apenas iOS */}
          {Platform.OS === 'ios' && (
            <TouchableOpacity
              style={[styles.methodButton, styles.appleButton]}
              onPress={handleAppleSignIn}
              activeOpacity={0.8}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color={Colors.white} />
              ) : (
                <>
                  <Ionicons name="logo-apple" size={24} color={Colors.white} />
                  <Text style={styles.methodButtonText}>Criar conta com Apple</Text>
                </>
              )}
            </TouchableOpacity>
          )}

          {/* Link de Login */}
          <View style={styles.loginLink}>
            <Text style={styles.loginText}>Já tem uma conta? </Text>
            <Link href="/(auth)/login" asChild>
              <TouchableOpacity>
                <Text style={styles.loginLinkText}>Faça login</Text>
              </TouchableOpacity>
            </Link>
          </View>
        </View>
      </ScrollView>
    </View>
  );

  // Handlers para login social (placeholder por enquanto)
  const handleGoogleSignIn = () => {
    Alert.alert(
      'Em breve',
      'Login com Gmail estará disponível em breve!',
      [{ text: 'OK' }]
    );
  };

  const handleAppleSignIn = () => {
    Alert.alert(
      'Em breve',
      'Login com Apple estará disponível em breve!',
      [{ text: 'OK' }]
    );
  };

  // Tela de formulário de registro
  const renderForm = () => (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Botão Voltar */}
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => setShowForm(false)}
        >
          <Ionicons name="arrow-back" size={24} color={Colors.primary} />
        </TouchableOpacity>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Criar Conta</Text>
          <Text style={styles.subtitle}>
            Preencha seus dados para começar a participar do Shopping Metrópole
          </Text>
        </View>

        {/* Card do Formulário */}
        <View style={styles.formCard}>
          <View style={styles.form}>
            {/* Nome Completo */}
            <View style={styles.inputGroup}>
              <View style={styles.labelContainer}>
                <Ionicons name="person-outline" size={18} color={Colors.text.secondary} style={{ marginRight: 8 }} />
                <Text style={styles.label}>Nome Completo</Text>
              </View>
              <TextInput
                style={styles.input}
                placeholder="Seu nome completo"
                placeholderTextColor={Colors.gray[400]}
                value={formData.nome}
                onChangeText={(text) => handleChange('nome', text)}
                autoCapitalize="words"
                editable={!loading}
              />
            </View>

            {/* CPF */}
            <View style={styles.inputGroup}>
              <View style={styles.labelContainer}>
                <Ionicons name="card-outline" size={18} color={Colors.text.secondary} style={{ marginRight: 8 }} />
                <Text style={styles.label}>CPF</Text>
              </View>
              <TextInput
                style={styles.input}
                placeholder="000.000.000-00"
                placeholderTextColor={Colors.gray[400]}
                value={formData.cpf}
                onChangeText={(text) => handleChange('cpf', text)}
                keyboardType="numeric"
                maxLength={14}
                editable={!loading}
              />
            </View>

            {/* Email */}
            <View style={styles.inputGroup}>
              <View style={styles.labelContainer}>
                <Ionicons name="mail-outline" size={18} color={Colors.text.secondary} style={{ marginRight: 8 }} />
                <Text style={styles.label}>Email</Text>
              </View>
              <TextInput
                style={styles.input}
                placeholder="seu@email.com"
                placeholderTextColor={Colors.gray[400]}
                value={formData.email}
                onChangeText={(text) => handleChange('email', text)}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                editable={!loading}
              />
            </View>

            {/* Telefone */}
            <View style={styles.inputGroup}>
              <View style={styles.labelContainer}>
                <Ionicons name="call-outline" size={18} color={Colors.text.secondary} style={{ marginRight: 8 }} />
                <Text style={styles.label}>Telefone</Text>
              </View>
              <TextInput
                style={styles.input}
                placeholder="(00) 00000-0000"
                placeholderTextColor={Colors.gray[400]}
                value={formData.telefone}
                onChangeText={(text) => handleChange('telefone', text)}
                keyboardType="phone-pad"
                maxLength={15}
                editable={!loading}
              />
            </View>

            {/* Senha */}
            <View style={styles.inputGroup}>
              <View style={styles.labelContainer}>
                <Ionicons name="lock-closed-outline" size={18} color={Colors.text.secondary} style={{ marginRight: 8 }} />
                <Text style={styles.label}>Senha</Text>
              </View>
              <TextInput
                style={styles.input}
                placeholder="Mínimo 6 caracteres"
                placeholderTextColor={Colors.gray[400]}
                value={formData.senha}
                onChangeText={(text) => handleChange('senha', text)}
                secureTextEntry
                autoCapitalize="none"
                editable={!loading}
              />
            </View>

            {/* Confirmar Senha */}
            <View style={styles.inputGroup}>
              <View style={styles.labelContainer}>
                <Ionicons name="lock-closed-outline" size={18} color={Colors.text.secondary} style={{ marginRight: 8 }} />
                <Text style={styles.label}>Confirmar Senha</Text>
              </View>
              <TextInput
                style={styles.input}
                placeholder="Digite a senha novamente"
                placeholderTextColor={Colors.gray[400]}
                value={formData.confirmarSenha}
                onChangeText={(text) => handleChange('confirmarSenha', text)}
                secureTextEntry
                autoCapitalize="none"
                editable={!loading}
              />
            </View>

            {/* Botão Cadastrar */}
            <TouchableOpacity
              style={[styles.button, loading && styles.buttonDisabled]}
              onPress={handleRegistro}
              disabled={loading}
              activeOpacity={0.8}
            >
              {loading ? (
                <ActivityIndicator color={Colors.white} />
              ) : (
                <>
                  <Ionicons name="person-add-outline" size={20} color={Colors.white} style={{ marginRight: 8 }} />
                  <Text style={styles.buttonText}>Cadastrar</Text>
                </>
              )}
            </TouchableOpacity>
          </View>
        </View>

        {/* Link de Login */}
        <View style={styles.loginLink}>
          <Text style={styles.loginText}>Já tem uma conta? </Text>
          <Link href="/(auth)/login" asChild>
            <TouchableOpacity>
              <Text style={styles.loginLinkText}>Faça login</Text>
            </TouchableOpacity>
          </Link>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );

  // Renderiza seleção de método ou formulário
  return showForm ? renderForm() : renderMethodSelection();
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.secondary,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: 40,
  },
  backButton: {
    alignSelf: 'flex-start',
    marginBottom: 20,
    padding: 8,
  },
  header: {
    marginBottom: 32,
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: Colors.text.secondary,
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 20,
  },
  formCard: {
    backgroundColor: Colors.primarySuperLight,
    borderRadius: 20,
    padding: 28,
    width: '100%',
    marginBottom: 24,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  form: {
    width: '100%',
  },
  inputGroup: {
    marginBottom: 20,
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text.primary,
  },
  input: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.gray[300],
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: Colors.text.primary,
    minHeight: 52,
  },
  button: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    minHeight: 54,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  loginLink: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },
  loginText: {
    color: Colors.text.secondary,
    fontSize: 15,
  },
  loginLinkText: {
    color: Colors.primary,
    fontSize: 15,
    fontWeight: 'bold',
  },
  // Estilos para seleção de método
  logoContainer: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 32,
    minHeight: 100,
    justifyContent: 'center',
  },
  logo: {
    width: 180,
    height: 80,
  },
  methodCard: {
    backgroundColor: Colors.primarySuperLight,
    borderRadius: 20,
    padding: 28,
    width: '100%',
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  methodButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: 54,
    borderRadius: 12,
    marginBottom: 14,
    paddingHorizontal: 20,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  emailButton: {
    backgroundColor: Colors.primary,
  },
  googleButton: {
    backgroundColor: '#DB4437', // Cor do Google
  },
  appleButton: {
    backgroundColor: Colors.black,
  },
  methodButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 12,
  },
});