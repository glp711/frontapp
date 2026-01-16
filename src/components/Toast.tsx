import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';

/**
 * 🎉 TOAST - Notificações
 * 
 * Sistema de notificações toast para feedback visual
 * 
 * Uso:
 * import { showToast } from '@/components/Toast';
 * 
 * showToast('Nota cadastrada com sucesso!', 'success');
 * showToast('Erro ao processar', 'error');
 * showToast('Atenção: verifique os dados', 'warning');
 * showToast('Informação importante', 'info');
 */

type ToastType = 'success' | 'error' | 'warning' | 'info';

interface ToastProps {
  message: string;
  type: ToastType;
  duration?: number;
  onHide?: () => void;
}

const { width } = Dimensions.get('window');

export const Toast: React.FC<ToastProps> = ({
  message,
  type,
  duration = 3000,
  onHide,
}) => {
  const translateY = useRef(new Animated.Value(-100)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Animação de entrada
    Animated.parallel([
      Animated.timing(translateY, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();

    // Auto-hide após duração
    const timer = setTimeout(() => {
      hide();
    }, duration);

    return () => clearTimeout(timer);
  }, []);

  const hide = () => {
    Animated.parallel([
      Animated.timing(translateY, {
        toValue: -100,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start(() => {
      onHide?.();
    });
  };

  const getConfig = () => {
    switch (type) {
      case 'success':
        return {
          icon: 'checkmark-circle',
          color: Colors.success || '#10B981',
          bg: '#F0FDF4',
        };
      case 'error':
        return {
          icon: 'close-circle',
          color: Colors.error || '#EF4444',
          bg: '#FEF2F2',
        };
      case 'warning':
        return {
          icon: 'alert-circle',
          color: Colors.warning || '#F59E0B',
          bg: '#FFFBEB',
        };
      case 'info':
        return {
          icon: 'information-circle',
          color: Colors.info || '#3B82F6',
          bg: '#EFF6FF',
        };
    }
  };

  const config = getConfig();

  return (
    <Animated.View
      style={[
        styles.container,
        {
          backgroundColor: config.bg,
          transform: [{ translateY }],
          opacity,
        },
      ]}
    >
      <View style={styles.content}>
        <Ionicons name={config.icon as any} size={24} color={config.color} />
        <Text style={[styles.message, { color: config.color }]}>
          {message}
        </Text>
        <TouchableOpacity onPress={hide} style={styles.closeButton}>
          <Ionicons name="close" size={20} color={config.color} />
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
};

// Sistema global de toast
let toastInstance: React.ComponentType<any> | null = null;
let toastCallback: ((props: ToastProps) => void) | null = null;

export const ToastContainer: React.FC = () => {
  const [toasts, setToasts] = React.useState<ToastProps[]>([]);

  React.useEffect(() => {
    toastCallback = (props: ToastProps) => {
      setToasts((prev) => [...prev, { ...props, key: Date.now() } as any]);
    };

    return () => {
      toastCallback = null;
    };
  }, []);

  const removeToast = (index: number) => {
    setToasts((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <View style={styles.toastContainer} pointerEvents="box-none">
      {toasts.map((toast, index) => (
        <Toast
          key={(toast as any).key}
          {...toast}
          onHide={() => removeToast(index)}
        />
      ))}
    </View>
  );
};

// Helper para mostrar toast de qualquer lugar
export const showToast = (
  message: string,
  type: ToastType = 'info',
  duration?: number
) => {
  if (toastCallback) {
    toastCallback({ message, type, duration });
  }
};

const styles = StyleSheet.create({
  toastContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 9999,
  },
  container: {
    marginHorizontal: 16,
    marginTop: 60,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 12,
  },
  message: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 20,
  },
  closeButton: {
    padding: 4,
  },
});

export default Toast;