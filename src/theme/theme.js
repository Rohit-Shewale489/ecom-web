// Theme configuration for the eCommerce app

export const COLORS = {
  // Primary palette
  primary: '#6C5CE7',
  primaryLight: '#A29BFE',
  primaryDark: '#5A4BD1',
  
  // Accent
  accent: '#FF6B6B',
  accentLight: '#FF8E8E',
  
  // Status colors
  success: '#00B894',
  warning: '#FDCB6E',
  error: '#E17055',
  info: '#74B9FF',
  
  // Neutrals
  white: '#FFFFFF',
  background: '#F8F9FE',
  surface: '#FFFFFF',
  card: '#FFFFFF',
  
  // Text
  textPrimary: '#2D3436',
  textSecondary: '#636E72',
  textLight: '#B2BEC3',
  textWhite: '#FFFFFF',
  
  // Borders
  border: '#E8ECF4',
  borderLight: '#F1F3F8',
  
  // Misc
  overlay: 'rgba(0,0,0,0.5)',
  shadow: 'rgba(108, 92, 231, 0.15)',
  star: '#FFC107',
  discount: '#E74C3C',
  
  // Dark mode
  darkBg: '#1A1A2E',
  darkSurface: '#16213E',
  darkCard: '#0F3460',
};

export const SIZES = {
  // Spacing
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,

  // Border radius
  radiusSm: 8,
  radiusMd: 12,
  radiusLg: 16,
  radiusXl: 24,
  radiusFull: 9999,

  // Font sizes
  fontXs: 10,
  fontSm: 12,
  fontMd: 14,
  fontLg: 16,
  fontXl: 18,
  fontXxl: 22,
  fontHero: 28,
  fontDisplay: 34,
};

export const FONTS = {
  regular: { fontWeight: '400' },
  medium: { fontWeight: '500' },
  semiBold: { fontWeight: '600' },
  bold: { fontWeight: '700' },
  extraBold: { fontWeight: '800' },
};

export const SHADOWS = {
  small: {
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  medium: {
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },
  large: {
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
  },
};
