import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  Pressable,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';
import { useRouter } from 'expo-router';

/**
 * 📄 MODAL DE CADASTRO DE NOTA
 * 
 * Escolher entre:
 * - Escanear QR Code
 * - Cadastrar Manualmente
 */

interface ModalCadastroNotaProps {
  visible: boolean;
  onClose: () => void;
}

export const ModalCadastroNota: React.FC<ModalCadastroNotaProps> = ({
  visible,
  onClose,
}) => {
  const router = useRouter();

  const handleEscanear = () => {
    onClose();
    // TODO: Implementar scanner de QR Code
    alert('Scanner de QR Code em desenvolvimento!');
    // router.push('/(tabs)/scanner');
  };

  const handleManual = () => {
    onClose();
    router.push('/(tabs)/notas');
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      {/* Backdrop */}
      <Pressable style={styles.backdrop} onPress={onClose}>
        {/* Modal Content */}
        <Pressable style={styles.modalContainer}>
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.handle} />
            <Text style={styles.title}>Cadastrar Nota Fiscal</Text>
            <Text style={styles.subtitle}>
              Escolha como deseja cadastrar sua nota
            </Text>
          </View>

          {/* Opções */}
          <View style={styles.optionsContainer}>
            {/* Escanear QR Code */}
            <TouchableOpacity
              style={styles.optionCard}
              onPress={handleEscanear}
              activeOpacity={0.8}
            >
              <View style={[styles.optionIcon, styles.scanIcon]}>
                <Ionicons name="qr-code" size={32} color={Colors.primary} />
              </View>
              <View style={styles.optionContent}>
                <Text style={styles.optionTitle}>Escanear QR Code</Text>
                <Text style={styles.optionDescription}>
                  Use a câmera para ler o QR Code da nota
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={24} color="#94A3B8" />
            </TouchableOpacity>

            {/* Cadastrar Manual */}
            <TouchableOpacity
              style={styles.optionCard}
              onPress={handleManual}
              activeOpacity={0.8}
            >
              <View style={[styles.optionIcon, styles.manualIcon]}>
                <Ionicons name="create" size={32} color="#D4AF37" />
              </View>
              <View style={styles.optionContent}>
                <Text style={styles.optionTitle}>Cadastrar Manualmente</Text>
                <Text style={styles.optionDescription}>
                  Digite os dados da nota fiscal
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={24} color="#94A3B8" />
            </TouchableOpacity>
          </View>

          {/* Botão Cancelar */}
          <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
            <Text style={styles.cancelText}>Cancelar</Text>
          </TouchableOpacity>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    backgroundColor: '#FFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 8,
    paddingHorizontal: 20,
    paddingBottom: 40,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 10,
  },
  handle: {
    width: 40,
    height: 4,
    backgroundColor: '#CBD5E1',
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 20,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },
  optionsContainer: {
    gap: 12,
    marginBottom: 20,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    padding: 16,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#E5E7EB',
  },
  optionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  scanIcon: {
    backgroundColor: `${Colors.primary}15`,
  },
  manualIcon: {
    backgroundColor: '#D4AF3715',
  },
  optionContent: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  optionDescription: {
    fontSize: 13,
    color: '#6B7280',
    lineHeight: 18,
  },
  cancelButton: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  cancelText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6B7280',
  },
});

export default ModalCadastroNota;