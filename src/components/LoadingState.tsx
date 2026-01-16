import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { Colors } from '../constants/colors';

/**
 * 🎨 LOADING STATE - Skeleton Screens
 * 
 * Componente para mostrar estados de carregamento
 * com animação shimmer
 */

interface LoadingStateProps {
  type?: 'list' | 'card' | 'profile' | 'sorteio';
  count?: number;
}

export const LoadingState: React.FC<LoadingStateProps> = ({ 
  type = 'card', 
  count = 3 
}) => {
  const animatedValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(animatedValue, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(animatedValue, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const opacity = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 0.7],
  });

  const renderSkeleton = () => {
    switch (type) {
      case 'list':
        return <ListSkeleton opacity={opacity} />;
      case 'card':
        return <CardSkeleton opacity={opacity} />;
      case 'profile':
        return <ProfileSkeleton opacity={opacity} />;
      case 'sorteio':
        return <SorteioSkeleton opacity={opacity} />;
      default:
        return <CardSkeleton opacity={opacity} />;
    }
  };

  return (
    <View style={styles.container}>
      {Array.from({ length: count }).map((_, index) => (
        <View key={index} style={styles.item}>
          {renderSkeleton()}
        </View>
      ))}
    </View>
  );
};

// SKELETON: Lista simples
const ListSkeleton: React.FC<{ opacity: Animated.AnimatedInterpolation<number> }> = ({ opacity }) => (
  <View style={styles.listItem}>
    <Animated.View style={[styles.listIcon, { opacity }]} />
    <View style={styles.listContent}>
      <Animated.View style={[styles.listTitle, { opacity }]} />
      <Animated.View style={[styles.listSubtitle, { opacity }]} />
    </View>
  </View>
);

// SKELETON: Card
const CardSkeleton: React.FC<{ opacity: Animated.AnimatedInterpolation<number> }> = ({ opacity }) => (
  <View style={styles.card}>
    <Animated.View style={[styles.cardImage, { opacity }]} />
    <View style={styles.cardContent}>
      <Animated.View style={[styles.cardTitle, { opacity }]} />
      <Animated.View style={[styles.cardSubtitle, { opacity }]} />
      <Animated.View style={[styles.cardButton, { opacity }]} />
    </View>
  </View>
);

// SKELETON: Perfil
const ProfileSkeleton: React.FC<{ opacity: Animated.AnimatedInterpolation<number> }> = ({ opacity }) => (
  <View style={styles.profile}>
    <Animated.View style={[styles.profileAvatar, { opacity }]} />
    <View style={styles.profileInfo}>
      <Animated.View style={[styles.profileName, { opacity }]} />
      <Animated.View style={[styles.profileEmail, { opacity }]} />
    </View>
  </View>
);

// SKELETON: Sorteio
const SorteioSkeleton: React.FC<{ opacity: Animated.AnimatedInterpolation<number> }> = ({ opacity }) => (
  <View style={styles.sorteio}>
    <Animated.View style={[styles.sorteioBadge, { opacity }]} />
    <Animated.View style={[styles.sorteioTitle, { opacity }]} />
    <Animated.View style={[styles.sorteioDescription, { opacity }]} />
    <View style={styles.sorteioInfo}>
      <Animated.View style={[styles.sorteioInfoItem, { opacity }]} />
      <Animated.View style={[styles.sorteioInfoItem, { opacity }]} />
    </View>
    <Animated.View style={[styles.sorteioButton, { opacity }]} />
  </View>
);

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  item: {
    marginBottom: 16,
  },

  // LIST SKELETON
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
  },
  listIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E5E7EB',
    marginRight: 12,
  },
  listContent: {
    flex: 1,
  },
  listTitle: {
    height: 16,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    marginBottom: 8,
    width: '60%',
  },
  listSubtitle: {
    height: 12,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    width: '40%',
  },

  // CARD SKELETON
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    overflow: 'hidden',
  },
  cardImage: {
    height: 120,
    backgroundColor: '#E5E7EB',
  },
  cardContent: {
    padding: 16,
  },
  cardTitle: {
    height: 20,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    marginBottom: 8,
    width: '70%',
  },
  cardSubtitle: {
    height: 14,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    marginBottom: 16,
    width: '50%',
  },
  cardButton: {
    height: 44,
    backgroundColor: '#E5E7EB',
    borderRadius: 12,
  },

  // PROFILE SKELETON
  profile: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 16,
  },
  profileAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#E5E7EB',
    marginRight: 16,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    height: 20,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    marginBottom: 8,
    width: '60%',
  },
  profileEmail: {
    height: 14,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    width: '40%',
  },

  // SORTEIO SKELETON
  sorteio: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 16,
  },
  sorteioBadge: {
    height: 24,
    width: 80,
    backgroundColor: '#E5E7EB',
    borderRadius: 8,
    marginBottom: 12,
  },
  sorteioTitle: {
    height: 24,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    marginBottom: 8,
    width: '80%',
  },
  sorteioDescription: {
    height: 16,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    marginBottom: 16,
    width: '100%',
  },
  sorteioInfo: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  sorteioInfoItem: {
    height: 16,
    width: 100,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
  },
  sorteioButton: {
    height: 48,
    backgroundColor: '#E5E7EB',
    borderRadius: 12,
  },
});

export default LoadingState;