import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import LoadingState from '../../src/components/LoadingState';
import { EmptyState, EmptyStates } from '../../src/components/EmptyState';
import { showToast } from '../../src/components/Toast';
import {
  validateCPF,
  validateEmail,
  validateChaveAcesso,
  getInputColor,
  getInputIcon,
} from '../../src/utils/validators';
import { getFriendlyErrorMessage, getSuccessMessage } from '../../src/utils/errorMessages';
import { Colors } from '../../src/constants/colors';

/**
 * 🧪 TELA DE TESTE - PACOTE 1 UX
 * 
 * Tela temporária para testar todos os componentes do Pacote 1
 * 
 * Para adicionar:
 * 1. Criar arquivo: app/(tabs)/teste-ux.tsx
 * 2. Adicionar no _layout.tsx (com href: null para ocultar)
 * 3. Navegar via código: router.push('/(tabs)/teste-ux')
 */

export default function TesteUXScreen() {
  // Estados
  const [showLoading, setShowLoading] = useState(false);
  const [showEmpty, setShowEmpty] = useState(false);
  const [cpf, setCpf] = useState('');
  const [email, setEmail] = useState('');
  const [chave, setChave] = useState('');
  const [touched, setTouched] = useState({
    cpf: false,
    email: false,
    chave: false,
  });

  // Validações
  const cpfValidation = validateCPF(cpf);
  const emailValidation = validateEmail(email);
  const chaveValidation = validateChaveAcesso(chave);

  // Simuladores de erro
  const simularErro = (tipo: string) => {
    let error: any;
    
    switch (tipo) {
      case '401':
        error = { response: { status: 401, data: {} } };
        break;
      case '404':
        error = { response: { status: 404, data: {} } };
        break;
      case '500':
        error = { response: { status: 500, data: {} } };
        break;
      case 'network':
        error = { message: 'Network Error' };
        break;
      case 'pontos':
        error = { response: { status: 400, data: { code: 'PONTOS_INSUFICIENTES' } } };
        break;
      case 'ja_participou':
        error = { response: { status: 400, data: { code: 'JA_PARTICIPOU' } } };
        break;
    }

    const errorMsg = getFriendlyErrorMessage(error);
    
    Alert.alert(
      errorMsg.title,
      errorMsg.message + '\n\n' + (errorMsg.suggestion || ''),
      [{ text: 'OK' }]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        {/* HEADER */}
        <View style={styles.header}>
          <Ionicons name="flask" size={40} color={Colors.primary} />
          <Text style={styles.title}>Teste de UX - Pacote 1</Text>
          <Text style={styles.subtitle}>
            Todos os componentes essenciais em uma tela
          </Text>
        </View>

        {/* SEÇÃO 1: TOAST NOTIFICATIONS */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>1️⃣ Toast Notifications</Text>
          <Text style={styles.sectionDesc}>
            Clique nos botões para testar as notificações
          </Text>

          <View style={styles.buttonGrid}>
            <TouchableOpacity
              style={[styles.button, styles.successButton]}
              onPress={() => showToast('Operação realizada com sucesso! 🎉', 'success')}
            >
              <Text style={styles.buttonText}>✅ Sucesso</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, styles.errorButton]}
              onPress={() => showToast('Algo deu errado. Tente novamente.', 'error')}
            >
              <Text style={styles.buttonText}>❌ Erro</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, styles.warningButton]}
              onPress={() => showToast('Atenção: verifique os dados!', 'warning')}
            >
              <Text style={styles.buttonText}>⚠️ Aviso</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, styles.infoButton]}
              onPress={() => showToast('Informação importante', 'info')}
            >
              <Text style={styles.buttonText}>ℹ️ Info</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={[styles.button, styles.primaryButton]}
            onPress={() => {
              showToast(getSuccessMessage('NOTA_CADASTRADA'), 'success');
              setTimeout(() => {
                showToast('+250 pontos adicionados! 🏆', 'info', 2000);
              }, 1500);
            }}
          >
            <Text style={styles.buttonText}>🎯 Simular Cadastro de Nota</Text>
          </TouchableOpacity>
        </View>

        {/* SEÇÃO 2: LOADING STATES */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>2️⃣ Loading States (Skeleton)</Text>
          <Text style={styles.sectionDesc}>
            Toque para alternar entre loading e conteúdo
          </Text>

          <TouchableOpacity
            style={[styles.button, styles.primaryButton]}
            onPress={() => setShowLoading(!showLoading)}
          >
            <Text style={styles.buttonText}>
              {showLoading ? '✅ Ocultar Loading' : '⏳ Mostrar Loading'}
            </Text>
          </TouchableOpacity>

          {showLoading && (
            <View style={styles.loadingContainer}>
              <Text style={styles.loadingLabel}>Tipo: Sorteio</Text>
              <LoadingState type="sorteio" count={2} />
              
              <Text style={styles.loadingLabel}>Tipo: Card</Text>
              <LoadingState type="card" count={2} />
              
              <Text style={styles.loadingLabel}>Tipo: Lista</Text>
              <LoadingState type="list" count={3} />
            </View>
          )}
        </View>

        {/* SEÇÃO 3: EMPTY STATES */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>3️⃣ Empty States</Text>
          <Text style={styles.sectionDesc}>
            Estados vazios com ilustração e call-to-action
          </Text>

          <TouchableOpacity
            style={[styles.button, styles.primaryButton]}
            onPress={() => setShowEmpty(!showEmpty)}
          >
            <Text style={styles.buttonText}>
              {showEmpty ? '✅ Ocultar Empty' : '📭 Mostrar Empty'}
            </Text>
          </TouchableOpacity>

          {showEmpty && (
            <View style={styles.emptyContainer}>
              {EmptyStates.SemNotas(() => showToast('Navegaria para cadastro de nota', 'info'))}
            </View>
          )}
        </View>

        {/* SEÇÃO 4: VALIDAÇÃO EM TEMPO REAL */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>4️⃣ Validação em Tempo Real</Text>
          <Text style={styles.sectionDesc}>
            Digite para ver a validação acontecendo
          </Text>

          {/* CPF */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>CPF</Text>
            <View style={styles.inputContainer}>
              <TextInput
                value={cpf}
                onChangeText={setCpf}
                onBlur={() => setTouched({ ...touched, cpf: true })}
                placeholder="000.000.000-00"
                keyboardType="numeric"
                style={[
                  styles.input,
                  {
                    borderColor: getInputColor(cpf, validateCPF, touched.cpf),
                  },
                ]}
              />
              {getInputIcon(cpf, validateCPF, touched.cpf) && (
                <Ionicons
                  name={getInputIcon(cpf, validateCPF, touched.cpf)!}
                  size={20}
                  color={getInputColor(cpf, validateCPF, touched.cpf)}
                  style={styles.inputIcon}
                />
              )}
            </View>
            {touched.cpf && !cpfValidation.valid && (
              <Text style={styles.errorText}>{cpfValidation.message}</Text>
            )}
            {touched.cpf && cpfValidation.valid && (
              <Text style={styles.successText}>✅ CPF válido</Text>
            )}
          </View>

          {/* EMAIL */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Email</Text>
            <View style={styles.inputContainer}>
              <TextInput
                value={email}
                onChangeText={setEmail}
                onBlur={() => setTouched({ ...touched, email: true })}
                placeholder="seu@email.com"
                keyboardType="email-address"
                autoCapitalize="none"
                style={[
                  styles.input,
                  {
                    borderColor: getInputColor(email, validateEmail, touched.email),
                  },
                ]}
              />
              {getInputIcon(email, validateEmail, touched.email) && (
                <Ionicons
                  name={getInputIcon(email, validateEmail, touched.email)!}
                  size={20}
                  color={getInputColor(email, validateEmail, touched.email)}
                  style={styles.inputIcon}
                />
              )}
            </View>
            {touched.email && !emailValidation.valid && (
              <Text style={styles.errorText}>{emailValidation.message}</Text>
            )}
            {touched.email && emailValidation.valid && (
              <Text style={styles.successText}>✅ Email válido</Text>
            )}
          </View>

          {/* CHAVE DE ACESSO */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Chave de Acesso (44 dígitos)</Text>
            <View style={styles.inputContainer}>
              <TextInput
                value={chave}
                onChangeText={setChave}
                onBlur={() => setTouched({ ...touched, chave: true })}
                placeholder="44 dígitos da nota fiscal"
                keyboardType="numeric"
                style={[
                  styles.input,
                  {
                    borderColor: getInputColor(
                      chave,
                      validateChaveAcesso,
                      touched.chave
                    ),
                  },
                ]}
              />
              {getInputIcon(chave, validateChaveAcesso, touched.chave) && (
                <Ionicons
                  name={getInputIcon(chave, validateChaveAcesso, touched.chave)!}
                  size={20}
                  color={getInputColor(chave, validateChaveAcesso, touched.chave)}
                  style={styles.inputIcon}
                />
              )}
            </View>
            {touched.chave && !chaveValidation.valid && (
              <Text style={styles.errorText}>{chaveValidation.message}</Text>
            )}
            {touched.chave && chaveValidation.valid && (
              <Text style={styles.successText}>✅ Chave válida</Text>
            )}
          </View>
        </View>

        {/* SEÇÃO 5: MENSAGENS DE ERRO AMIGÁVEIS */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>5️⃣ Mensagens de Erro Amigáveis</Text>
          <Text style={styles.sectionDesc}>
            Transformando erros técnicos em mensagens úteis
          </Text>

          <TouchableOpacity
            style={[styles.button, styles.errorButton]}
            onPress={() => simularErro('401')}
          >
            <Text style={styles.buttonText}>🔒 Erro 401 (Não autenticado)</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.errorButton]}
            onPress={() => simularErro('404')}
          >
            <Text style={styles.buttonText}>🔍 Erro 404 (Não encontrado)</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.errorButton]}
            onPress={() => simularErro('500')}
          >
            <Text style={styles.buttonText}>⚠️ Erro 500 (Servidor)</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.errorButton]}
            onPress={() => simularErro('network')}
          >
            <Text style={styles.buttonText}>📡 Erro de Rede</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.warningButton]}
            onPress={() => simularErro('pontos')}
          >
            <Text style={styles.buttonText}>🏆 Pontos Insuficientes</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.warningButton]}
            onPress={() => simularErro('ja_participou')}
          >
            <Text style={styles.buttonText}>✋ Já Participou</Text>
          </TouchableOpacity>
        </View>

        {/* FOOTER */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            ✅ Todos os 5 componentes do Pacote 1 testados!
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  content: {
    padding: 16,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginTop: 12,
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
    textAlign: 'center',
  },
  section: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 8,
  },
  sectionDesc: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 16,
  },
  buttonGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },
  button: {
    flex: 1,
    minWidth: '45%',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 8,
  },
  primaryButton: {
    backgroundColor: Colors.primary,
  },
  successButton: {
    backgroundColor: '#10B981',
  },
  errorButton: {
    backgroundColor: '#EF4444',
  },
  warningButton: {
    backgroundColor: '#F59E0B',
  },
  infoButton: {
    backgroundColor: '#3B82F6',
  },
  buttonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  loadingContainer: {
    marginTop: 16,
  },
  loadingLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6B7280',
    marginTop: 12,
    marginBottom: 8,
  },
  emptyContainer: {
    marginTop: 16,
    minHeight: 300,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  inputContainer: {
    position: 'relative',
  },
  input: {
    borderWidth: 2,
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  inputIcon: {
    position: 'absolute',
    right: 12,
    top: 12,
  },
  errorText: {
    color: '#EF4444',
    fontSize: 12,
    marginTop: 4,
  },
  successText: {
    color: '#10B981',
    fontSize: 12,
    marginTop: 4,
  },
  footer: {
    padding: 20,
    backgroundColor: Colors.primary,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 40,
  },
  footerText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});