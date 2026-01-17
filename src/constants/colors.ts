/**
 * 🎨 SISTEMA DE CORES - Shopping Metrópole
 * Paleta Premium: Verde Escuro Emerald + Dourado Sofisticado
 */

export const Colors = {
  // 🟢 Verde Escuro Emerald (Principal) - ATUALIZADO
  primary: '#2D5A46',           // Verde escuro emerald
  primaryDark: '#1F3D30',       // Verde mais escuro
  primaryLight: '#3A7056',      // Verde claro (hover/active)
  primarySuperLight: '#E8F3ED', // Verde super claro (backgrounds)

  // 🏆 Dourado Premium (Pontos/Prêmios)
  points: {
    text: '#D4AF37',            // Dourado claro
    gold: '#C5A028',            // Dourado principal
    background: '#FFF9E6',      // Fundo amarelo claro
    border: '#F5E6C3',          // Borda dourada
  },

  // ✅ Cores de Estado
  success: '#10B981',
  error: '#EF4444',
  warning: '#F59E0B',
  info: '#3B82F6',

  // 🎁 Status de Sorteios
  sorteio: {
    aberto: '#10B981',
    encerrado: '#F59E0B',
    realizado: '#6B7280',
  },

  // 🌈 Gamificação (Níveis)
  gamification: {
    bronze: '#CD7F32',
    silver: '#C0C0C0',
    gold: '#FFD700',
    diamond: '#B9F2FF',
  },

  // 📝 Escala de Cinzas
  gray: {
    50: '#F9FAFB',
    100: '#F3F4F6',
    200: '#E5E7EB',
    300: '#D1D5DB',
    400: '#9CA3AF',
    500: '#6B7280',
    600: '#4B5563',
    700: '#374151',
    800: '#1F2937',
    900: '#111827',
  },

  // 📱 Textos
  text: {
    primary: '#111827',
    secondary: '#6B7280',
    tertiary: '#9CA3AF',
    white: '#FFFFFF',
    inverse: '#FFFFFF',        // Texto em fundos escuros
    disabled: '#D1D5DB',
  },

  // 🎨 Backgrounds
  background: {
    primary: '#FFFFFF',
    secondary: '#F9FAFB',
    tertiary: '#F3F4F6',
  },

  // 🎯 Cores de Ação (Grid/Botões)
  action: {
    blue: '#3B82F6',
    gold: '#D4AF37',
    orange: '#F59E0B',
    purple: '#8B5CF6',
    emerald: '#2D5A46',
    red: '#EF4444',
    green: '#10B981',
    pink: '#EC4899',
  },

  // 🔲 Básicas
  white: '#FFFFFF',
  black: '#000000',
  
  // 🌟 Opacidades do Primary (para backgrounds sutis)
  primaryAlpha: {
    10: 'rgba(45, 90, 70, 0.1)',
    20: 'rgba(45, 90, 70, 0.2)',
    30: 'rgba(45, 90, 70, 0.3)',
    50: 'rgba(45, 90, 70, 0.5)',
  },

  // ⭐ Opacidades do Dourado
  goldAlpha: {
    10: 'rgba(197, 160, 40, 0.1)',
    20: 'rgba(197, 160, 40, 0.2)',
    30: 'rgba(197, 160, 40, 0.3)',
  },
};

/**
 * 🎭 SISTEMA DE SOMBRAS PREMIUM
 */
export const Shadows = {
  none: {
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  xs: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  xl: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 12,
  },
};

/**
 * 📏 ESPAÇAMENTOS CONSISTENTES
 */
export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

/**
 * 🔤 TAMANHOS DE FONTE
 */
export const FontSizes = {
  xs: 10,
  sm: 12,
  base: 14,
  md: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  display: 40,
  hero: 48,
};

/**
 * 📐 BORDER RADIUS
 */
export const BorderRadius = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  full: 9999,
};

export default Colors;