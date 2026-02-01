// Bible TapAIstry Theme Constants
// Design Philosophy: Full-screen, no distracting UI chrome, content bleeds to edges

export const COLORS = {
  // Primary palette - warm, inviting, reverent
  primary: '#1a1a2e',
  primaryLight: '#16213e',
  accent: '#e94560',
  gold: '#d4af37',

  // Text colors
  textPrimary: '#ffffff',
  textSecondary: 'rgba(255, 255, 255, 0.8)',
  textMuted: 'rgba(255, 255, 255, 0.6)',

  // Background gradients
  darkGradientStart: '#0f0f1a',
  darkGradientEnd: '#1a1a2e',

  // Eden section colors
  edenGreen: '#2d5016',
  edenGreenLight: '#4a7c23',
  edenGold: '#c9a227',

  // Special effects
  discoBallGold: '#ffd700',
  discoBallSilver: '#c0c0c0',
  lightBeam: 'rgba(255, 215, 0, 0.3)',

  // UI states
  success: '#4ade80',
  warning: '#fbbf24',
  error: '#f87171',

  // Overlay
  overlay: 'rgba(0, 0, 0, 0.7)',
  overlayLight: 'rgba(0, 0, 0, 0.4)',
};

export const FONTS = {
  // Clean, readable fonts with good sizing
  // Using system fonts for dyslexic-friendly defaults
  regular: {
    fontFamily: 'System',
    fontWeight: '400' as const,
  },
  medium: {
    fontFamily: 'System',
    fontWeight: '500' as const,
  },
  semibold: {
    fontFamily: 'System',
    fontWeight: '600' as const,
  },
  bold: {
    fontFamily: 'System',
    fontWeight: '700' as const,
  },
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const FONT_SIZES = {
  // Good sizing for accessibility (16+ and older users)
  xs: 12,
  sm: 14,
  body: 18,
  lg: 22,
  xl: 28,
  xxl: 36,
  display: 48,
  hero: 64,
};

export const ANIMATION = {
  // Timing for smooth, premium feel
  fast: 200,
  medium: 400,
  slow: 600,
  verySlow: 1000,

  // Easing curves
  easeOut: 'ease-out',
  easeInOut: 'ease-in-out',
  spring: {
    damping: 15,
    stiffness: 150,
  },
};

// Accessibility settings interface
export interface AccessibilitySettings {
  reduceMotion: boolean;
  highContrast: boolean;
  fontSize: 'normal' | 'large' | 'extraLarge';
}

export const DEFAULT_ACCESSIBILITY: AccessibilitySettings = {
  reduceMotion: false,
  highContrast: false,
  fontSize: 'normal',
};
