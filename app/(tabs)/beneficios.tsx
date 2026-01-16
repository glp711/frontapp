import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  RefreshControl,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../src/constants/colors';
import { showToast } from '../../src/components/Toast';

/**
 * 🎁 TELA DE BENEFÍCIOS
 * 
 * Lista de cupons e ofertas das lojas do shopping
 */

// Dados mockados (depois vem do backend)
const BENEFICIOS_MOCK = [
  {
    id: 1,
    loja: 'Coco Bambu',
    icone: '🍔',
    titulo: 'Ganhe 1 caldinho de peixe',
    descricao: 'Na compra de 1 caldinho de camarão',
    validade: '2026-09-27',
    categoria: 'alimentacao',
    destaque: true,
  },
  {
    id: 2,
    loja: 'Pizza Hut',
    icone: '🍕',
    titulo: '20% de desconto',
    descricao: 'Em todas as pizzas tamanho família',
    validade: '2026-02-15',
    categoria: 'alimentacao',
  },
  {
    id: 3,
    loja: 'Renner',
    icone: '👕',
    titulo: 'Frete grátis',
    descricao: 'Em compras online acima de R$ 199',
    validade: '2026-01-31',
    categoria: 'moda',
  },
  {
    id: 4,
    loja: 'Centauro',
    icone: '👟',
    titulo: '2º produto com 50% off',
    descricao: 'Na compra de tênis selecionados',
    validade: '2026-02-28',
    categoria: 'esporte',
  },
  {
    id: 5,
    loja: 'Livraria Cultura',
    icone: '📚',
    titulo: '15% de desconto',
    descricao: 'Em todos os livros e e-books',
    validade: '2026-03-15',
    categoria: 'cultura',
  },
  {
    id: 6,
    loja: 'Cinemark',
    icone: '🎬',
    titulo: 'Combo pipoca + refri',
    descricao: 'Por apenas R$ 25,00',
    validade: '2026-01-20',
    categoria: 'entretenimento',
  },
];

const CATEGORIAS = [
  { id: 'todos', nome: 'Todos', icone: 'apps' },
  { id: 'alimentacao', nome: 'Alimentação', icone: 'fast-food' },
  { id: 'moda', nome: 'Moda', icone: 'shirt' },
  { id: 'esporte', nome: 'Esporte', icone: 'fitness' },
  { id: 'cultura', nome: 'Cultura', icone: 'book' },
  { id: 'entretenimento', nome: 'Cinema', icone: 'film' },
];

export default function BeneficiosScreen() {
  const [categoriaAtiva, setCategoriaAtiva] = useState('todos');
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      showToast('Benefícios atualizados!', 'success');
      setRefreshing(false);
    }, 1000);
  };

  const handleAproveitar = (beneficio: any) => {
    showToast(`Cupom "${beneficio.titulo}" copiado!`, 'success');
    // TODO: Implementar lógica de usar cupom
  };

  const beneficiosFiltrados =
    categoriaAtiva === 'todos'
      ? BENEFICIOS_MOCK
      : BENEFICIOS_MOCK.filter((b) => b.categoria === categoriaAtiva);

  const formatarData = (data: string) => {
    const date = new Date(data);
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
  };

  const calcularDiasRestantes = (data: string) => {
    const hoje = new Date();
    const validade = new Date(data);
    const diff = validade.getTime() - hoje.getTime();
    const dias = Math.ceil(diff / (1000 * 60 * 60 * 24));
    return dias;
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Benefícios</Text>
          <Text style={styles.headerSubtitle}>
            {beneficiosFiltrados.length} ofertas disponíveis
          </Text>
        </View>
        <TouchableOpacity style={styles.searchButton}>
          <Ionicons name="search" size={24} color={Colors.primary} />
        </TouchableOpacity>
      </View>

      {/* Filtros de Categoria */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoriesContainer}
        contentContainerStyle={styles.categoriesContent}
      >
        {CATEGORIAS.map((cat) => (
          <TouchableOpacity
            key={cat.id}
            style={[
              styles.categoryChip,
              categoriaAtiva === cat.id && styles.categoryChipActive,
            ]}
            onPress={() => setCategoriaAtiva(cat.id)}
          >
            <Ionicons
              name={cat.icone as any}
              size={18}
              color={
                categoriaAtiva === cat.id ? '#FFF' : Colors.primary
              }
            />
            <Text
              style={[
                styles.categoryText,
                categoriaAtiva === cat.id && styles.categoryTextActive,
              ]}
            >
              {cat.nome}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Lista de Benefícios */}
      <ScrollView
        style={styles.content}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={Colors.primary}
          />
        }
      >
        {beneficiosFiltrados.map((beneficio) => {
          const diasRestantes = calcularDiasRestantes(beneficio.validade);
          const urgente = diasRestantes <= 7;

          return (
            <View
              key={beneficio.id}
              style={[
                styles.beneficioCard,
                beneficio.destaque && styles.beneficioDestaque,
              ]}
            >
              {/* Badge de destaque */}
              {beneficio.destaque && (
                <View style={styles.destaqueBadge}>
                  <Ionicons name="star" size={12} color="#FFF" />
                  <Text style={styles.destaqueText}>DESTAQUE</Text>
                </View>
              )}

              {/* Conteúdo */}
              <View style={styles.beneficioHeader}>
                <View style={styles.beneficioIconContainer}>
                  <Text style={styles.beneficioIcone}>{beneficio.icone}</Text>
                </View>
                <View style={styles.beneficioInfo}>
                  <Text style={styles.beneficioLoja}>{beneficio.loja}</Text>
                  <Text style={styles.beneficioTitulo}>
                    {beneficio.titulo}
                  </Text>
                  <Text style={styles.beneficioDescricao}>
                    {beneficio.descricao}
                  </Text>
                </View>
              </View>

              {/* Footer */}
              <View style={styles.beneficioFooter}>
                <View style={styles.validadeContainer}>
                  <Ionicons
                    name={urgente ? 'alert-circle' : 'calendar-outline'}
                    size={16}
                    color={urgente ? '#F59E0B' : '#6B7280'}
                  />
                  <Text
                    style={[
                      styles.validadeText,
                      urgente && styles.validadeUrgente,
                    ]}
                  >
                    {urgente
                      ? `${diasRestantes}d restantes`
                      : `Até ${formatarData(beneficio.validade)}`}
                  </Text>
                </View>

                <TouchableOpacity
                  style={styles.aproveitarButton}
                  onPress={() => handleAproveitar(beneficio)}
                >
                  <Text style={styles.aproveitarText}>Aproveitar</Text>
                  <Ionicons name="arrow-forward" size={16} color="#FFF" />
                </TouchableOpacity>
              </View>
            </View>
          );
        })}

        {/* Espaçamento final */}
        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#111827',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
  },
  searchButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: `${Colors.primary}15`,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoriesContainer: {
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  categoriesContent: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 8,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: `${Colors.primary}15`,
    gap: 6,
  },
  categoryChipActive: {
    backgroundColor: Colors.primary,
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.primary,
  },
  categoryTextActive: {
    color: '#FFF',
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  beneficioCard: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    position: 'relative',
  },
  beneficioDestaque: {
    borderWidth: 2,
    borderColor: '#D4AF37',
  },
  destaqueBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#D4AF37',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    gap: 4,
  },
  destaqueText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  beneficioHeader: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  beneficioIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#F9FAFB',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  beneficioIcone: {
    fontSize: 32,
  },
  beneficioInfo: {
    flex: 1,
  },
  beneficioLoja: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.primary,
    marginBottom: 4,
  },
  beneficioTitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  beneficioDescricao: {
    fontSize: 13,
    color: '#6B7280',
    lineHeight: 18,
  },
  beneficioFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  validadeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  validadeText: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '600',
  },
  validadeUrgente: {
    color: '#F59E0B',
  },
  aproveitarButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    gap: 6,
  },
  aproveitarText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '600',
  },
});