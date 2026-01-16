import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  ScrollView,
  FlatList,
  RefreshControl,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { uploadNota, listarMinhasNotas, listarLojas } from '../../src/api/notas';
import { useAuthStore } from '../../src/stores/authStore';
import { NotaFiscal, Loja } from '../../src/types';
import { Colors } from '../../src/constants/colors';

export default function NotasScreen() {
  const usuario = useAuthStore((state) => state.usuario);
  
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [notas, setNotas] = useState<NotaFiscal[]>([]);
  const [lojas, setLojas] = useState<Loja[]>([]);
  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    lojaId: '',
    valor: '',
    chaveAcesso: '',
  });

  useEffect(() => {
    carregarDados();
  }, []);

  const carregarDados = async () => {
    try {
      const [notasData, lojasData] = await Promise.all([
        listarMinhasNotas(),
        listarLojas(),
      ]);
      setNotas(notasData);
      setLojas(lojasData);
    } catch (error: any) {
      console.error('Erro ao carregar dados:', error);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await carregarDados();
    setRefreshing(false);
  };

  const handleUpload = async () => {
    if (!formData.lojaId || !formData.valor || !formData.chaveAcesso) {
      Alert.alert('Erro', 'Preencha todos os campos');
      return;
    }

    const valorNumerico = parseFloat(formData.valor.replace(',', '.'));
    if (isNaN(valorNumerico) || valorNumerico <= 0) {
      Alert.alert('Erro', 'Valor inválido');
      return;
    }

    if (formData.chaveAcesso.length < 44) {
      Alert.alert('Erro', 'Chave de acesso inválida (deve ter 44 dígitos)');
      return;
    }

    setLoading(true);
    try {
      const lojaSelecionada = lojas.find((l) => l.id === formData.lojaId);
      if (!lojaSelecionada) {
        throw new Error('Loja não encontrada');
      }

      const resultado = await uploadNota({
        chave_acesso: formData.chaveAcesso,
        cnpj: lojaSelecionada.cnpj,
        valor: valorNumerico,
      });

      Alert.alert(
        'Sucesso!',
        `Nota cadastrada! Você ganhou ${resultado.pontos} pontos! 🎉`,
        [
          {
            text: 'OK',
            onPress: () => {
              setFormData({ lojaId: '', valor: '', chaveAcesso: '' });
              setShowForm(false);
              carregarDados();
            },
          },
        ]
      );
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.erro ||
        error.response?.data?.message ||
        'Erro ao cadastrar nota. Tente novamente.';

      Alert.alert('Erro', errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const formatarData = (dataString: string) => {
    const data = new Date(dataString);
    return data.toLocaleDateString('pt-BR');
  };

  const formatarValor = (valor: number) => {
    return valor.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    });
  };

  const renderNota = ({ item }: { item: NotaFiscal }) => (
    <View style={styles.notaCard}>
      <View style={styles.notaHeader}>
        <View>
          <Text style={styles.notaLoja}>{item.loja?.nome || 'Loja'}</Text>
          <Text style={styles.notaData}>{formatarData(item.data)}</Text>
        </View>
        <View style={styles.notaPontosContainer}>
          <Ionicons name="trophy" size={16} color={Colors.points.text} />
          <Text style={styles.notaPontos}>+{item.pontos}</Text>
        </View>
      </View>
      <View style={styles.notaFooter}>
        <Text style={styles.notaValor}>{formatarValor(item.valor)}</Text>
        <Text style={styles.notaChave} numberOfLines={1}>
          {item.chave_acesso.substring(0, 20)}...
        </Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Notas Fiscais</Text>
        <Text style={styles.headerSubtext}>Cadastre suas compras e ganhe pontos</Text>
      </View>

      {/* Botão adicionar nota */}
      {!showForm && (
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => setShowForm(true)}
        >
          <Ionicons name="add-circle" size={24} color="#fff" />
          <Text style={styles.addButtonText}>Cadastrar Nova Nota</Text>
        </TouchableOpacity>
      )}

      {/* Formulário de cadastro */}
      {showForm && (
        <View style={styles.formCard}>
          <View style={styles.formHeader}>
            <Text style={styles.formTitle}>Nova Nota Fiscal</Text>
            <TouchableOpacity onPress={() => setShowForm(false)}>
              <Ionicons name="close-circle" size={24} color="#666" />
            </TouchableOpacity>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Loja</Text>
            <View style={styles.pickerContainer}>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {lojas.map((loja) => (
                  <TouchableOpacity
                    key={loja.id}
                    style={[
                      styles.lojaChip,
                      formData.lojaId === loja.id && styles.lojaChipSelected,
                    ]}
                    onPress={() => setFormData({ ...formData, lojaId: loja.id })}
                  >
                    <Text
                      style={[
                        styles.lojaChipText,
                        formData.lojaId === loja.id && styles.lojaChipTextSelected,
                      ]}
                    >
                      {loja.nome}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Valor da Compra (R$)</Text>
            <TextInput
              style={styles.input}
              placeholder="0,00"
              value={formData.valor}
              onChangeText={(text) => setFormData({ ...formData, valor: text })}
              keyboardType="decimal-pad"
              editable={!loading}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Chave de Acesso (44 dígitos)</Text>
            <TextInput
              style={styles.input}
              placeholder="Chave de acesso da nota fiscal"
              value={formData.chaveAcesso}
              onChangeText={(text) => setFormData({ ...formData, chaveAcesso: text })}
              keyboardType="numeric"
              maxLength={44}
              editable={!loading}
            />
          </View>

          <TouchableOpacity
            style={[styles.submitButton, loading && styles.submitButtonDisabled]}
            onPress={handleUpload}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <>
                <Ionicons name="checkmark-circle" size={20} color="#fff" />
                <Text style={styles.submitButtonText}>Cadastrar</Text>
              </>
            )}
          </TouchableOpacity>
        </View>
      )}

      {/* Lista de notas */}
      <View style={styles.listContainer}>
        <Text style={styles.listTitle}>Histórico de Notas</Text>
        
        {notas.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons name="receipt-outline" size={64} color="#ccc" />
            <Text style={styles.emptyText}>Nenhuma nota cadastrada ainda</Text>
            <Text style={styles.emptySubtext}>
              Cadastre suas notas e comece a acumular pontos!
            </Text>
          </View>
        ) : (
          <FlatList
            data={notas}
            renderItem={renderNota}
            keyExtractor={(item) => item.id}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
            }
            contentContainerStyle={styles.listContent}
          />
        )}
      </View>
    </View>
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
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.success,
    margin: 20,
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  addButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  formCard: {
    backgroundColor: Colors.white,
    margin: 20,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  formHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  formTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text.primary,
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text.primary,
    marginBottom: 8,
  },
  input: {
    backgroundColor: Colors.background.secondary,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: Colors.text.primary,
  },
  pickerContainer: {
    marginTop: 8,
  },
  lojaChip: {
    backgroundColor: Colors.background.secondary,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  lojaChipSelected: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  lojaChipText: {
    fontSize: 14,
    color: Colors.text.secondary,
    fontWeight: '500',
  },
  lojaChipTextSelected: {
    color: Colors.white,
  },
  submitButton: {
    flexDirection: 'row',
    backgroundColor: Colors.primary,
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  submitButtonDisabled: {
    opacity: 0.6,
  },
  submitButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  listContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  listTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text.primary,
    marginBottom: 16,
  },
  listContent: {
    paddingBottom: 20,
  },
  notaCard: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  notaHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  notaLoja: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text.primary,
  },
  notaData: {
    fontSize: 12,
    color: Colors.text.secondary,
    marginTop: 4,
  },
  notaPontosContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.points.background,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  notaPontos: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.points.text,
    marginLeft: 4,
  },
  notaFooter: {
    borderTopWidth: 1,
    borderTopColor: Colors.gray[200],
    paddingTop: 12,
  },
  notaValor: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: 4,
  },
  notaChave: {
    fontSize: 12,
    color: Colors.text.tertiary,
    fontFamily: 'monospace',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text.secondary,
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    color: Colors.text.tertiary,
    marginTop: 8,
    textAlign: 'center',
    paddingHorizontal: 40,
  },
});