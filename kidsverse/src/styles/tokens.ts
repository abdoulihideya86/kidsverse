// ──────────────────────────────────────────────
// KidsVerse — Design Tokens
// ──────────────────────────────────────────────

export const colors = {
  primary: {
    red: '#FF6B6B',
    orange: '#FFA94D',
    yellow: '#FFD93D',
    green: '#6BCB77',
    blue: '#4D96FF',
    purple: '#9B59B6',
    pink: '#FF69B4',
    cyan: '#00CED1',
    teal: '#2DD4BF',
  },
  semantic: {
    success: '#6BCB77',
    warning: '#FFA94D',
    error: '#FF6B6B',
    info: '#4D96FF',
  },
  neutral: {
    white: '#FFFFFF',
    cream: '#FFF8F0',
    gray50: '#F9FAFB',
    gray100: '#F3F4F6',
    gray200: '#E5E7EB',
    gray300: '#D1D5DB',
    gray400: '#9CA3AF',
    gray500: '#6B7280',
    gray600: '#4B5563',
    gray700: '#374151',
    gray800: '#1F2937',
    gray900: '#111827',
  },
} as const;

export const fontFamily = {
  sans: "'Nunito', system-ui, sans-serif",
  display: "'Fredoka One', 'Nunito', system-ui, sans-serif",
  mono: "'JetBrains Mono', monospace",
} as const;

export const fontSize = {
  xs: '0.75rem',
  sm: '0.875rem',
  base: '1rem',
  lg: '1.125rem',
  xl: '1.25rem',
  '2xl': '1.5rem',
  '3xl': '1.875rem',
  '4xl': '2.25rem',
  '5xl': '3rem',
  '6xl': '3.75rem',
  'hero': '4.5rem',
} as const;

export const spacing = {
  xs: '0.25rem',
  sm: '0.5rem',
  md: '1rem',
  lg: '1.5rem',
  xl: '2rem',
  '2xl': '3rem',
  '3xl': '4rem',
} as const;

export const borderRadius = {
  sm: '0.5rem',
  md: '0.75rem',
  lg: '1rem',
  xl: '1.25rem',
  '2xl': '1.5rem',
  '3xl': '2rem',
  '4xl': '2.5rem',
  pill: '9999px',
} as const;

export const shadows = {
  card: '0 4px 16px rgba(0, 0, 0, 0.08)',
  cardHover: '0 8px 24px rgba(0, 0, 0, 0.12)',
  button: '0 4px 12px rgba(0, 0, 0, 0.1)',
  buttonHover: '0 6px 20px rgba(0, 0, 0, 0.15)',
  modal: '0 20px 60px rgba(0, 0, 0, 0.15)',
} as const;

export const motion = {
  fast: { duration: 0.15, ease: 'easeOut' as const },
  normal: { duration: 0.3, ease: 'easeInOut' as const },
  slow: { duration: 0.5, ease: 'easeInOut' as const },
  spring: { type: 'spring' as const, stiffness: 300, damping: 30 },
  bounce: { type: 'spring' as const, stiffness: 400, damping: 15 },
} as const;

export const zIndex = {
  base: 0,
  dropdown: 10,
  sticky: 20,
  fixed: 30,
  modalOverlay: 40,
  modal: 50,
  toast: 60,
  tooltip: 70,
} as const;

// Age segment color palettes (max 3 colors per screen for toddlers)
export const segmentPalettes = {
  toddler: [colors.primary.blue, colors.primary.yellow, colors.primary.green] as const,
  'early-learner': [
    colors.primary.blue,
    colors.primary.orange,
    colors.primary.green,
    colors.primary.purple,
  ] as const,
  kid: [
    colors.primary.blue,
    colors.primary.purple,
    colors.primary.cyan,
    colors.primary.orange,
    colors.primary.pink,
  ] as const,
} as const;

// Tap target sizes (px) per age segment
export const tapTargetSize = {
  toddler: 80,
  'early-learner': 60,
  kid: 48,
} as const;
